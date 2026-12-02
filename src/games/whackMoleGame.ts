import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { cleanMeaningText, escapeHtml, maskAnswerInClue, renderItemVisualHTML } from '../utils/visualRenderer';

interface MoleBurrow {
  holeIndex: number;
  label: string;
  isCorrect: boolean;
  up: boolean;
  whacked: boolean;
  bouncing: boolean;
}

export function mountWhackMoleGame(container: HTMLElement, pack: LessonPack): () => void {
  const items: LessonItem[] = [...pack.items];
  let roundIdx = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let completedAll = false;
  let cycleIntervalMs = 2200;
  let timerId: number | null = null;
  let burrows: MoleBurrow[] = [];

  let bannerHtml = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">🔨</span>
      <div class="pedagogy-banner__text">
        <strong>Đập Chuột Khái Niệm:</strong> Xem bảng gợi ý mục tiêu và nhanh tay <b>gõ búa vào chú chuột</b> đang giơ biển chứa khái niệm/công thức đúng!
      </div>
    </div>
  `;

  function getCurrentItem(): LessonItem {
    return items[roundIdx % items.length];
  }

  function populateBurrows() {
    const item = getCurrentItem();
    const pool: { label: string; isCorrect: boolean }[] = [
      { label: item.primary_label, isCorrect: true },
      ...item.pop_distractors.slice(0, 3).map((d) => ({ label: d, isCorrect: false }))
    ];

    // Fill up to 6 burrows
    const extraItems = items.filter((x) => x.id !== item.id);
    let eIdx = 0;
    while (pool.length < 6) {
      const extra = extraItems[eIdx % Math.max(1, extraItems.length)];
      pool.push({
        label: extra ? extra.primary_label : `Nhiễu #${pool.length}`,
        isCorrect: false
      });
      eIdx++;
    }

    // Shuffle 6 burrows
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Pick 4 burrows to pop up at a time (always including the correct one)
    const correctIdx = pool.findIndex((p) => p.isCorrect);
    burrows = pool.map((p, idx) => ({
      holeIndex: idx,
      label: p.label,
      isCorrect: p.isCorrect,
      up: idx === correctIdx || idx % 2 === 0,
      whacked: false,
      bouncing: false
    }));
  }

  function startMoleCycle() {
    stopMoleCycle();
    timerId = window.setInterval(() => {
      if (completedAll) return;
      populateBurrows();
      render();
    }, cycleIntervalMs);
  }

  function stopMoleCycle() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function onWhackBurrow(holeIdx: number) {
    if (completedAll) return;
    const mole = burrows[holeIdx];
    if (!mole || !mole.up || mole.whacked) return;
    const item = getCurrentItem();

    if (mole.isCorrect) {
      stopMoleCycle();
      mole.whacked = true;
      soundEngine.playPop();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(item.primary_label, 'en-US');
      }

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 130 + streak * 25;

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">🎯</span>
          <div class="pedagogy-banner__text">
            <strong>Búa gõ chuẩn xác! "${escapeHtml(item.primary_label)}" = ${escapeHtml(item.secondary_label)}</strong>
            <div>${escapeHtml(item.detail_hint)}</div>
          </div>
        </div>
      `;
      render();

      window.setTimeout(() => {
        if (roundIdx + 1 >= items.length) {
          completedAll = true;
          render();
        } else {
          roundIdx++;
          populateBurrows();
          render();
          startMoleCycle();
        }
      }, 800);
    } else {
      // Safe Failure bounce
      streak = 0;
      mole.bouncing = true;
      soundEngine.playSpringBounce();

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">⛑️</span>
          <div class="pedagogy-banner__text">
            <strong>Boing! Chuột cầm bảng "${escapeHtml(mole.label)}" đội mũ bảo hiểm nảy lại rồi!</strong>
            <div>💡 Gợi ý: ${escapeHtml(maskAnswerInClue(item.detail_hint, item.primary_label))}</div>
          </div>
        </div>
      `;
      render();
    }
  }

  function render() {
    const item = getCurrentItem();

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">🔨 Mục tiêu: <strong>${Math.min(roundIdx + 1, items.length)}/${items.length}</strong></div>
          </div>
          <div class="hud-Controls">
            <label class="tactile-select-label">
              Nhịp chui lên:
              <select id="mole-speed-select" class="tactile-select">
                <option value="3200" ${cycleIntervalMs === 3200 ? 'selected' : ''}>🐢 Chậm (3.2s)</option>
                <option value="2200" ${cycleIntervalMs === 2200 ? 'selected' : ''}>🔨 Vừa (2.2s)</option>
                <option value="1500" ${cycleIntervalMs === 1500 ? 'selected' : ''}>⚡ Nhanh (1.5s)</option>
              </select>
            </label>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-mole-restart">🔄 Chơi lại</button>
          </div>
        </div>

        ${bannerHtml}

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">🔨🐹🏆</div>
            <h3>Tuyệt vời! Bạn đã hoàn thành thử thách Đập Chuột Khái Niệm!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi Búa chuẩn cao nhất: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-mole-play-again">🚀 Chơi lại</button>
          </div>
        `
            : `
          <!-- Target Signboard -->
          <div class="mole-target-sign">
            <div class="mole-target-sign__art">${renderItemVisualHTML(item, true, pack.meta.subject)}</div>
            <span class="mole-target-sign__badge">${escapeHtml(item.jar_bucket)}</span>
            <div class="mole-target-sign__clue">
              🔨 Hãy gõ chú chuột cầm biển khớp với: <strong>"${escapeHtml(cleanMeaningText(item.secondary_label, item.primary_label))}"</strong>
            </div>
          </div>

          <!-- 6 Garden Mole Burrows -->
          <div class="mole-garden-grid">
            ${burrows
              .map(
                (b) => `
              <div class="mole-burrow-cell">
                <button
                  type="button"
                  class="cartoon-mole ${b.up ? 'is-up' : 'is-down'} ${b.whacked ? 'is-whacked' : ''} ${
                  b.bouncing ? 'is-bouncing' : ''
                }"
                  data-hole-idx="${b.holeIndex}"
                  ${!b.up ? 'disabled' : ''}
                >
                  <div class="cartoon-mole__placard">${escapeHtml(b.label)}</div>
                  <div class="cartoon-mole__critter">
                    <span class="cartoon-mole__hat">⛑️</span>
                    <span class="cartoon-mole__face">${b.whacked ? '🤩' : '🐹'}</span>
                  </div>
                </button>
                <div class="mole-dirt-mound">🌱 🪨 🌱</div>
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-hole-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.holeIdx);
        onWhackBurrow(idx);
      });
    });

    const speedSel = container.querySelector<HTMLSelectElement>('#mole-speed-select');
    speedSel?.addEventListener('change', () => {
      cycleIntervalMs = Number(speedSel.value) || 2200;
      startMoleCycle();
    });

    const restartFn = () => {
      soundEngine.playPop();
      roundIdx = 0;
      score = 0;
      streak = 0;
      completedAll = false;
      populateBurrows();
      render();
      startMoleCycle();
    };
    container.querySelector('#btn-mole-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-mole-play-again')?.addEventListener('click', restartFn);
  }

  populateBurrows();
  render();
  startMoleCycle();

  return () => {
    stopMoleCycle();
  };
}
