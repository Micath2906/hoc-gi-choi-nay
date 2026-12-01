import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { cleanMeaningText, escapeHtml, renderItemVisualHTML } from '../utils/visualRenderer';

interface FlipCard {
  uid: string;
  itemId: string;
  kind: 'primary' | 'secondary';
  item: LessonItem;
  flipped: boolean;
  matched: boolean;
  mismatchShake: boolean;
}

export function mountFlipMatchGame(container: HTMLElement, pack: LessonPack): () => void {
  let maxPairs = Math.min(pack.items.length, 6);
  let cards: FlipCard[] = [];
  let selectedUids: string[] = [];
  let lockBoard = false;
  let moves = 0;
  let streak = 0;
  let bestStreak = 0;
  let score = 0;
  let matchedCount = 0;
  let feedbackHtml = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">🃏</span>
      <div class="pedagogy-banner__text">
        <strong>Luật chơi Lật Thẻ Ghép Cặp:</strong> Lật 1 thẻ <em>Khái niệm / Từ vựng</em> và ghép với thẻ <em>Ý nghĩa / Minh họa</em> tương ứng. Nếu lệch cặp, thẻ sẽ nảy lò xo kèm gợi ý!
      </div>
    </div>
  `;
  let timers: number[] = [];

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function buildDeck() {
    clearTimers();
    const pool = [...pack.items].slice(0, maxPairs);
    const rawCards: FlipCard[] = [];

    pool.forEach((item) => {
      rawCards.push({
        uid: `${item.id}_primary`,
        itemId: item.id,
        kind: 'primary',
        item,
        flipped: false,
        matched: false,
        mismatchShake: false
      });
      rawCards.push({
        uid: `${item.id}_secondary`,
        itemId: item.id,
        kind: 'secondary',
        item,
        flipped: false,
        matched: false,
        mismatchShake: false
      });
    });

    // Fisher-Yates shuffle
    for (let i = rawCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawCards[i], rawCards[j]] = [rawCards[j], rawCards[i]];
    }

    cards = rawCards;
    selectedUids = [];
    lockBoard = false;
    moves = 0;
    streak = 0;
    score = 0;
    matchedCount = 0;
  }

  function peekAllCards() {
    if (lockBoard) return;
    lockBoard = true;
    soundEngine.playCardFlip();
    cards.forEach((c) => {
      if (!c.matched) c.flipped = true;
    });
    render();
    const tid = window.setTimeout(() => {
      cards.forEach((c) => {
        if (!c.matched) c.flipped = false;
      });
      selectedUids = [];
      lockBoard = false;
      render();
    }, 2200);
    timers.push(tid);
  }

  function onCardClick(uid: string) {
    if (lockBoard) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    soundEngine.playCardFlip();
    card.flipped = true;
    selectedUids.push(uid);

    if (card.kind === 'primary' && pack.meta.subject === 'english') {
      soundEngine.speak(card.item.primary_label, 'en-US');
    }

    if (selectedUids.length === 2) {
      moves++;
      lockBoard = true;
      const [firstUid, secondUid] = selectedUids;
      const firstCard = cards.find((c) => c.uid === firstUid)!;
      const secondCard = cards.find((c) => c.uid === secondUid)!;

      if (firstCard.itemId === secondCard.itemId) {
        // Match!
        firstCard.matched = true;
        secondCard.matched = true;
        matchedCount++;
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        score += 100 + streak * 25;
        selectedUids = [];
        lockBoard = false;
        soundEngine.playBubbleChime();

        feedbackHtml = `
          <div class="pedagogy-banner pedagogy-banner--success">
            <span class="pedagogy-banner__icon">🎉</span>
            <div class="pedagogy-banner__text">
              <strong>Ghép chuẩn xác! (${escapeHtml(firstCard.item.primary_label)} = ${escapeHtml(firstCard.item.secondary_label)})</strong>
              <div>${escapeHtml(firstCard.item.detail_hint)}</div>
            </div>
          </div>
        `;
        render();
      } else {
        // Safe Failure: Bounce back with diagnostic hint
        streak = 0;
        firstCard.mismatchShake = true;
        secondCard.mismatchShake = true;
        soundEngine.playSpringBounce();

        feedbackHtml = `
          <div class="pedagogy-banner pedagogy-banner--hint">
            <span class="pedagogy-banner__icon">💡</span>
            <div class="pedagogy-banner__text">
              <strong>Chưa khớp cặp rồi! Thử lại nhé:</strong>
              <div>• <b>${escapeHtml(firstCard.item.primary_label)}</b>: ${escapeHtml(firstCard.item.detail_hint)}</div>
            </div>
          </div>
        `;
        render();

        const tid = window.setTimeout(() => {
          firstCard.flipped = false;
          secondCard.flipped = false;
          firstCard.mismatchShake = false;
          secondCard.mismatchShake = false;
          selectedUids = [];
          lockBoard = false;
          render();
        }, 1250);
        timers.push(tid);
      }
    } else {
      render();
    }
  }

  function render() {
    const totalPairs = Math.min(pack.items.length, maxPairs);
    const allCleared = matchedCount === totalPairs && totalPairs > 0;

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">🎯 Cặp đã ghép: <strong>${matchedCount}/${totalPairs}</strong></div>
            <div class="hud-pill">👆 Lượt lật: <strong>${moves}</strong></div>
          </div>
          <div class="hud-Controls">
            <label class="tactile-select-label">
              Số cặp thẻ:
              <select id="flip-pair-count" class="tactile-select">
                ${[3, 4, 6, 8, pack.items.length]
                  .filter((v, i, a) => v <= pack.items.length && v >= 2 && a.indexOf(v) === i)
                  .map(
                    (cnt) =>
                      `<option value="${cnt}" ${cnt === maxPairs ? 'selected' : ''}>${cnt} cặp (${cnt * 2} thẻ)</option>`
                  )
                  .join('')}
              </select>
            </label>
            <button type="button" class="tactile-btn tactile-btn--amber" id="btn-flip-peek">👀 Xem nhanh 2s</button>
            <button type="button" class="tactile-btn tactile-btn--cream" id="btn-flip-restart">🔄 Tráo thẻ mới</button>
          </div>
        </div>

        ${feedbackHtml}

        ${
          allCleared
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">🏆✨</div>
            <h3>Xuất sắc! Bạn đã lật mở toàn bộ ${totalPairs} cặp kiến thức!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Số lượt lật: <strong>${moves}</strong> • Chuỗi cao nhất: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-flip-play-again">🚀 Chơi ván mới</button>
          </div>
        `
            : ''
        }

        <div class="flip-card-grid">
          ${cards
            .map((card, index) => {
              const stateClasses = [
                'cartoon-flip-tile',
                card.flipped || card.matched ? 'is-flipped' : '',
                card.matched ? 'is-matched' : '',
                card.mismatchShake ? 'is-bouncing' : ''
              ]
                .filter(Boolean)
                .join(' ');

              return `
                <div class="${stateClasses}" data-uid="${escapeHtml(card.uid)}" role="button" tabindex="0" aria-label="Thẻ số ${index + 1}">
                  <div class="cartoon-flip-tile__inner">
                    <div class="cartoon-flip-tile__back">
                      <div class="cartoon-flip-tile__back-pattern">
                        <span class="cartoon-flip-tile__number">#${index + 1}</span>
                        <span class="cartoon-flip-tile__question">?</span>
                      </div>
                    </div>
                    <div class="cartoon-flip-tile__front ${
                      card.kind === 'primary' ? 'cartoon-flip-tile__front--primary' : 'cartoon-flip-tile__front--secondary'
                    }">
                      <div class="cartoon-flip-tile__badge-row">
                        <span class="cartoon-flip-tile__chip">${
                          card.kind === 'primary' ? 'KHÁI NIỆM' : escapeHtml(card.item.jar_bucket)
                        }</span>
                        <button type="button" class="tile-speak-btn" data-speak="${escapeHtml(
                          card.item.primary_label
                        )}" title="Nghe phát âm">🔊</button>
                      </div>
                      ${
                        card.kind === 'primary'
                          ? `
                            <div class="cartoon-flip-tile__symbol">${escapeHtml(
                              card.item.visual.fallback_emoji_or_badge
                            )}</div>
                            <div class="cartoon-flip-tile__main-text">${escapeHtml(card.item.primary_label)}</div>
                          `
                          : `
                            <div class="cartoon-flip-tile__visual-wrap">
                              ${renderItemVisualHTML(card.item, true, pack.meta.subject)}
                            </div>
                            <div class="cartoon-flip-tile__meaning-text">${escapeHtml(cleanMeaningText(card.item.secondary_label, card.item.primary_label))}</div>
                          `
                      }
                    </div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    // Bind events
    container.querySelectorAll<HTMLElement>('.cartoon-flip-tile').forEach((el) => {
      el.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('.tile-speak-btn')) return;
        const uid = el.dataset.uid;
        if (uid) onCardClick(uid);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('.tile-speak-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const word = btn.dataset.speak || '';
        soundEngine.speak(word, pack.meta.subject === 'english' ? 'en-US' : 'vi-VN');
      });
    });

    const selectEl = container.querySelector<HTMLSelectElement>('#flip-pair-count');
    selectEl?.addEventListener('change', () => {
      maxPairs = Number(selectEl.value) || 4;
      buildDeck();
      render();
    });

    container.querySelector('#btn-flip-peek')?.addEventListener('click', () => peekAllCards());
    container.querySelector('#btn-flip-restart')?.addEventListener('click', () => {
      soundEngine.playPop();
      buildDeck();
      render();
    });
    container.querySelector('#btn-flip-play-again')?.addEventListener('click', () => {
      soundEngine.playPop();
      buildDeck();
      render();
    });
  }

  buildDeck();
  render();

  return () => {
    clearTimers();
  };
}
