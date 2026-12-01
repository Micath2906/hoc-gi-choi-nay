import { LessonPack, PictureSentencePrompt } from '../types/schema';
import { getPictureSentencesForPack } from '../data/grammarCatalog';
import { soundEngine } from '../utils/soundEngine';
import { escapeHtml } from '../utils/visualRenderer';
import { renderBespokeCartoonSceneSVG } from '../utils/cartoonArtEngine';

interface SentenceWordTile {
  id: string;
  word: string;
  used: boolean;
}

function normalizeSentence(str: string): string {
  return str
    .trim()
    .replace(/[.,!?;:'"’‘]/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function mountPictureSentenceGame(container: HTMLElement, pack: LessonPack): () => void {
  const challenges: PictureSentencePrompt[] = getPictureSentencesForPack(pack);
  let currentIdx = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let completedAll = false;
  let isBouncing = false;

  let targetWords: string[] = [];
  let selectedTileIds: string[] = [];
  let wordPool: SentenceWordTile[] = [];
  let directTypedSentence = '';
  let bannerHtml = '';

  function getCurrentChallenge(): PictureSentencePrompt {
    return challenges[currentIdx % challenges.length];
  }

  function setupRound() {
    const ch = getCurrentChallenge();
    targetWords = ch.target_sentence.trim().split(/\s+/).filter(Boolean);
    selectedTileIds = [];
    directTypedSentence = '';
    isBouncing = false;
    bannerHtml = '';

    const allWords = [...targetWords, ...ch.distractor_words.slice(0, 3)];
    const rawPool: SentenceWordTile[] = allWords.map((w, idx) => ({
      id: `sw_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      word: w,
      used: false
    }));

    for (let i = rawPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawPool[i], rawPool[j]] = [rawPool[j], rawPool[i]];
    }
    wordPool = rawPool;
  }

  function getBuiltSentence(): string {
    if (directTypedSentence.trim().length > 0) {
      return directTypedSentence.trim();
    }
    return selectedTileIds
      .map((id) => wordPool.find((t) => t.id === id)?.word || '')
      .filter(Boolean)
      .join(' ');
  }

  function handleWordTileClick(tileId: string) {
    const tile = wordPool.find((t) => t.id === tileId);
    if (!tile || tile.used) return;

    soundEngine.playCardFlip();
    tile.used = true;
    selectedTileIds.push(tile.id);
    directTypedSentence = '';

    if (selectedTileIds.length === targetWords.length) {
      render();
      window.setTimeout(() => verifySentence(), 200);
    } else {
      render();
    }
  }

  function handleRemovePlacedWord(posIdx: number) {
    const tileId = selectedTileIds[posIdx];
    if (!tileId) return;
    soundEngine.playCardFlip();
    const tile = wordPool.find((t) => t.id === tileId);
    if (tile) tile.used = false;
    selectedTileIds.splice(posIdx, 1);
    render();
  }

  function giveNextWordHint() {
    let matchLen = 0;
    while (matchLen < selectedTileIds.length && matchLen < targetWords.length) {
      const placedTile = wordPool.find((t) => t.id === selectedTileIds[matchLen]);
      if (
        placedTile &&
        normalizeSentence(placedTile.word) === normalizeSentence(targetWords[matchLen])
      ) {
        matchLen++;
      } else {
        break;
      }
    }

    while (selectedTileIds.length > matchLen) {
      const removedId = selectedTileIds.pop()!;
      const t = wordPool.find((x) => x.id === removedId);
      if (t) t.used = false;
    }

    if (matchLen >= targetWords.length) return;
    const neededWord = targetWords[matchLen];
    const candidateTile = wordPool.find(
      (t) => !t.used && normalizeSentence(t.word) === normalizeSentence(neededWord)
    );
    if (candidateTile) {
      candidateTile.used = true;
      selectedTileIds.push(candidateTile.id);
      directTypedSentence = '';
      soundEngine.playPop();
      if (selectedTileIds.length === targetWords.length) {
        render();
        window.setTimeout(() => verifySentence(), 220);
      } else {
        render();
      }
    }
  }

  function verifySentence() {
    const ch = getCurrentChallenge();
    const userSentence = getBuiltSentence();
    if (!userSentence) return;

    if (normalizeSentence(userSentence) === normalizeSentence(ch.target_sentence)) {
      soundEngine.playPop();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(ch.target_sentence, 'en-US');
      }

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 160 + streak * 35;

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">🎉</span>
          <div class="pedagogy-banner__text">
            <strong>Đặt câu chuẩn ngữ pháp SGK! "${escapeHtml(ch.target_sentence)}"</strong>
            <div>${escapeHtml(ch.explanation_vi)}</div>
          </div>
        </div>
      `;
      render();

      window.setTimeout(() => {
        if (currentIdx + 1 >= challenges.length) {
          completedAll = true;
          render();
        } else {
          currentIdx++;
          setupRound();
          render();
        }
      }, 1050);
    } else {
      streak = 0;
      isBouncing = true;
      soundEngine.playSpringBounce();

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">💡</span>
          <div class="pedagogy-banner__text">
            <strong>Trật tự từ hoặc ngữ pháp chưa khớp! Bạn vừa xếp: "${escapeHtml(userSentence)}"</strong>
            <div>📌 Cấu trúc gợi ý: <b>${escapeHtml(ch.grammar_tag)}</b> (Câu đúng gồm ${
        targetWords.length
      } từ — Bấm <b>💡 Gợi ý 1 từ</b> nếu cần trợ giúp!)</div>
          </div>
        </div>
      `;
      render();
      window.setTimeout(() => {
        isBouncing = false;
        render();
      }, 600);
    }
  }

  function render() {
    const ch = getCurrentChallenge();
    const visualMode =
      pack.meta.subject === 'chemistry'
        ? 'formula_card'
        : pack.meta.subject === 'math'
        ? 'math_visual'
        : 'ai_cartoon';

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">🖼️ Câu: <strong>${Math.min(currentIdx + 1, challenges.length)}/${
      challenges.length
    }</strong></div>
          </div>
          <div class="hud-Controls">
            <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-ps-hint">
              💡 Gợi ý 1 từ tiếp theo
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-ps-clear">
              🧹 Xếp lại câu này
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-ps-restart">
              🔄 Chơi lại từ đầu
            </button>
          </div>
        </div>

        ${bannerHtml}

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">🖼️✍️🏆</div>
            <h3>Tuyệt vời! Bạn đã hoàn thành Đặt Câu Theo Hình cho toàn bộ ${challenges.length} mẫu câu!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi đặt câu đúng liên tiếp: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-ps-play-again">🚀 Chơi lại lần nữa</button>
          </div>
        `
            : `
          <!-- CENTERED VERTICAL STACK: Hình gợi ý & Câu hỏi ở giữa phía trên, Đáp án ở dưới -->
          <div class="centered-game-stack">
            <!-- PHẦN GIỮA (TRÊN): Hình minh họa gợi ý & Câu hỏi / Cấu trúc ngữ pháp -->
            <div class="centered-question-stage">
              <div class="centered-question-stage__badges">
                <span class="tactile-tag">📐 Mẫu câu SGK</span>
                <span class="hud-pill">Ghép câu gồm ${targetWords.length} từ</span>
              </div>

              <div class="centered-question-stage__visual">
                ${renderBespokeCartoonSceneSVG(ch.target_sentence, ch.scene_prompt_vi, escapeHtml(ch.badge), visualMode)}
              </div>

              <div class="centered-question-stage__prompt">
                🎯 ${escapeHtml(ch.scene_prompt_vi)}
              </div>

              <div class="centered-question-stage__grammar">
                📐 <strong>Cấu trúc ngữ pháp:</strong> <code>${escapeHtml(ch.grammar_tag)}</code>
              </div>
            </div>

            <!-- PHẦN DƯỚI: Khung ghép đáp án + Các thẻ từ lựa chọn + Ô nhập nhanh -->
            <div class="centered-answer-stage">
              <div class="centered-answer-stage__label">
                ✍️ <strong>Câu trả lời của bạn (${selectedTileIds.length}/${targetWords.length} từ)</strong> — Bấm vào từ đã đặt để bỏ ra:
              </div>

              <div class="sentence-builder-slots sentence-builder-slots--centered ${
                isBouncing ? 'is-bouncing' : ''
              }">
                ${
                  selectedTileIds.length === 0
                    ? `<div class="sentence-builder-placeholder">Chạm vào các thẻ từ ở dưới để xếp thành câu hoàn chỉnh...</div>`
                    : selectedTileIds
                        .map((tid, idx) => {
                          const tile = wordPool.find((t) => t.id === tid);
                          return `
                            <button
                              type="button"
                              class="sentence-word-chip is-placed"
                              data-placed-idx="${idx}"
                            >
                              ${escapeHtml(tile?.word || '')} ✖
                            </button>
                          `;
                        })
                        .join('')
                }
              </div>

              <div class="centered-answer-stage__label">
                🧩 <strong>Chọn các thẻ từ dưới đây (Chọn đúng ${targetWords.length} từ):</strong>
              </div>

              <div class="word-typer-tiles-tray">
                ${wordPool
                  .map(
                    (tile) => `
                  <button
                    type="button"
                    class="sentence-word-chip ${tile.used ? 'is-used' : ''}"
                    data-word-tile-id="${escapeHtml(tile.id)}"
                    ${tile.used ? 'disabled' : ''}
                  >
                    ${escapeHtml(tile.word)}
                  </button>
                `
                  )
                  .join('')}
              </div>

              <form id="form-direct-sentence" class="word-typer-direct-form">
                <input
                  type="text"
                  id="input-direct-sentence"
                  class="tactile-input"
                  placeholder="Hoặc tự gõ cả câu hoàn chỉnh tại đây rồi nhấn Enter..."
                  value="${escapeHtml(directTypedSentence)}"
                  autocomplete="off"
                />
                <button type="submit" class="tactile-btn tactile-btn--green">
                  ✅ Kiểm tra câu
                </button>
              </form>
            </div>
          </div>
        `
        }
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-word-tile-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.wordTileId;
        if (id) handleWordTileClick(id);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-placed-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.placedIdx);
        handleRemovePlacedWord(idx);
      });
    });

    const inputEl = container.querySelector<HTMLInputElement>('#input-direct-sentence');
    inputEl?.addEventListener('input', () => {
      directTypedSentence = inputEl.value;
    });

    container.querySelector<HTMLFormElement>('#form-direct-sentence')?.addEventListener('submit', (e) => {
      e.preventDefault();
      verifySentence();
    });

    container.querySelector('#btn-ps-hint')?.addEventListener('click', () => giveNextWordHint());
    container.querySelector('#btn-ps-clear')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      setupRound();
      render();
    });

    const restartFn = () => {
      soundEngine.playPop();
      currentIdx = 0;
      score = 0;
      streak = 0;
      completedAll = false;
      setupRound();
      render();
    };
    container.querySelector('#btn-ps-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-ps-play-again')?.addEventListener('click', restartFn);
  }

  setupRound();
  render();

  return () => {};
}
