import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { cleanMeaningText, escapeHtml, maskAnswerInClue, renderItemVisualHTML } from '../utils/visualRenderer';

interface FloatingBubble {
  id: string;
  label: string;
  isCorrect: boolean;
  xPercent: number;
  yPercent: number;
  speed: number;
  wobblePhase: number;
  wobbleAmp: number;
  colorClass: string;
  bouncing: boolean;
  popped: boolean;
}

const BUBBLE_COLORS = [
  'bubble-theme--gold',
  'bubble-theme--aqua',
  'bubble-theme--coral',
  'bubble-theme--mint',
  'bubble-theme--terracotta'
];

export function mountConceptPopGame(container: HTMLElement, pack: LessonPack): () => void {
  let currentRoundIndex = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let paused = false;
  let speedMultiplier = 1; // 0.7 = Chậm, 1 = Vừa, 1.4 = Nhanh
  let bubbles: FloatingBubble[] = [];
  let rafId: number | null = null;
  let lastFrameTime = performance.now();
  let completedAll = false;

  const roundOrder: LessonItem[] = [...pack.items];
  let diagnosticBanner = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">🫧</span>
      <div class="pedagogy-banner__text">
        <strong>Bong Bóng Khái Niệm:</strong> Quan sát thẻ gợi ý ở trung tâm và chạm để <b>Chọc vỡ (Pop!)</b> bong bóng chứa khái niệm/công thức khớp chính xác trước khi nó bay lên đỉnh!
      </div>
    </div>
  `;

  function getCurrentItem(): LessonItem {
    return roundOrder[currentRoundIndex % roundOrder.length];
  }

  function spawnWaveForCurrentItem() {
    const item = getCurrentItem();
    const candidates: { label: string; isCorrect: boolean }[] = [
      { label: item.primary_label, isCorrect: true },
      ...item.pop_distractors.slice(0, 3).map((d) => ({ label: d, isCorrect: false }))
    ];

    // Add 1 extra distractor from another item if available
    const extraOther = pack.items.find((it) => it.id !== item.id && !candidates.some((c) => c.label === it.primary_label));
    if (extraOther) {
      candidates.push({ label: extraOther.primary_label, isCorrect: false });
    }

    // Shuffle candidates
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }

    const slotWidth = 78 / candidates.length;
    bubbles = candidates.map((cand, idx) => ({
      id: `bub_${Date.now()}_${idx}`,
      label: cand.label,
      isCorrect: cand.isCorrect,
      xPercent: 10 + idx * slotWidth + (Math.random() * 5 - 2.5),
      yPercent: 86 + (idx % 2) * 10 + Math.random() * 6,
      speed: 9 + Math.random() * 4.5, // percent per second
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleAmp: 2.2 + Math.random() * 1.5,
      colorClass: BUBBLE_COLORS[idx % BUBBLE_COLORS.length],
      bouncing: false,
      popped: false
    }));
  }

  function handleBubbleClick(bubbleId: string) {
    if (paused || completedAll) return;
    const bub = bubbles.find((b) => b.id === bubbleId);
    if (!bub || bub.popped) return;
    const item = getCurrentItem();

    if (bub.isCorrect) {
      bub.popped = true;
      soundEngine.playPop();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(item.primary_label, 'en-US');
      }

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 120 + streak * 30;

      diagnosticBanner = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">💥</span>
          <div class="pedagogy-banner__text">
            <strong>Pop chuẩn xác! "${escapeHtml(item.primary_label)}" — ${escapeHtml(item.secondary_label)}</strong>
            <div>${escapeHtml(item.detail_hint)}</div>
          </div>
        </div>
      `;

      updateDOMPositions();
      window.setTimeout(() => {
        if (currentRoundIndex + 1 >= roundOrder.length) {
          completedAll = true;
          renderShell();
        } else {
          currentRoundIndex++;
          spawnWaveForCurrentItem();
          renderShell();
        }
      }, 650);
    } else {
      // Safe Failure: Bounce back the wrong bubble + show pedagogical hint
      streak = 0;
      bub.bouncing = true;
      bub.yPercent = Math.min(92, bub.yPercent + 14);
      soundEngine.playSpringBounce();

      diagnosticBanner = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">🛟</span>
          <div class="pedagogy-banner__text">
            <strong>Ối! "${escapeHtml(bub.label)}" là bong bóng gây nhiễu!</strong>
            <div>Gợi ý: ${escapeHtml(maskAnswerInClue(item.detail_hint, item.primary_label))}</div>
          </div>
        </div>
      `;

      const bannerContainer = container.querySelector('#pop-banner-slot');
      if (bannerContainer) bannerContainer.innerHTML = diagnosticBanner;
      const hudSlot = container.querySelector('#pop-streak-val');
      if (hudSlot) hudSlot.textContent = `${streak} (Kỷ lục: ${bestStreak})`;

      const bubEl = container.querySelector<HTMLElement>(`[data-bubble-id="${bub.id}"]`);
      if (bubEl) {
        bubEl.classList.add('is-bouncing');
        window.setTimeout(() => {
          bub.bouncing = false;
          bubEl.classList.remove('is-bouncing');
        }, 550);
      }
    }
  }

  function updateDOMPositions() {
    bubbles.forEach((b) => {
      const el = container.querySelector<HTMLElement>(`[data-bubble-id="${b.id}"]`);
      if (!el) return;
      const wobbleOffset = Math.sin(b.wobblePhase) * b.wobbleAmp;
      el.style.left = `${Math.max(4, Math.min(84, b.xPercent + wobbleOffset))}%`;
      el.style.top = `${b.yPercent}%`;
      if (b.popped) {
        el.classList.add('is-popped');
      }
    });
  }

  function tick(now: number) {
    const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (!paused && !completedAll) {
      bubbles.forEach((b) => {
        if (b.popped) return;
        b.yPercent -= b.speed * speedMultiplier * dt;
        b.wobblePhase += dt * 2.4;

        // If bubble floats off the top, wrap it smoothly back to the bottom so learner never gets stuck
        if (b.yPercent < -14) {
          b.yPercent = 96;
        }
      });
      updateDOMPositions();
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function renderShell() {
    const item = getCurrentItem();

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong id="pop-score-val">${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong id="pop-streak-val">${streak} (Kỷ lục: ${bestStreak})</strong></div>
            <div class="hud-pill">🫧 Câu: <strong>${Math.min(currentRoundIndex + 1, roundOrder.length)}/${roundOrder.length}</strong></div>
          </div>
          <div class="hud-Controls">
            <label class="tactile-select-label">
              Tốc độ bay:
              <select id="pop-speed-select" class="tactile-select">
                <option value="0.65" ${speedMultiplier === 0.65 ? 'selected' : ''}>🐢 Chậm rãi</option>
                <option value="1" ${speedMultiplier === 1 ? 'selected' : ''}>🎈 Vừa phải</option>
                <option value="1.45" ${speedMultiplier === 1.45 ? 'selected' : ''}>🚀 Nhanh</option>
              </select>
            </label>
            <button type="button" class="tactile-btn tactile-btn--amber" id="btn-pop-pause">
              ${paused ? '▶️ Tiếp tục' : '⏸️ Tạm dừng'}
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream" id="btn-pop-restart">🔄 Chơi lại từ đầu</button>
          </div>
        </div>

        <div id="pop-banner-slot">${diagnosticBanner}</div>

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">🫧🏆✨</div>
            <h3>Tuyệt đỉnh! Bạn đã chọc vỡ toàn bộ ${roundOrder.length} Bong Bóng Khái Niệm!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi Pop liên tiếp cao nhất: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-pop-play-again">🎈 Chơi lại ngay</button>
          </div>
        `
            : `
          <div class="concept-pop-arena">
            <!-- Target Prompt Card Dock -->
            <div class="concept-pop-target-dock">
              <div class="concept-pop-target-card">
                <div class="concept-pop-target-card__header">
                  <span class="tactile-tag">${escapeHtml(item.jar_bucket)}</span>
                  <button type="button" class="tile-speak-btn" id="btn-pop-speak" title="Nghe gợi ý">🔊</button>
                </div>
                <div class="concept-pop-target-card__visual">
                  <div class="concept-pop-target-card__art">${renderItemVisualHTML(item, true, pack.meta.subject)}</div>
                </div>
                <div class="concept-pop-target-card__prompt-label">Tìm bong bóng khớp với:</div>
                <div class="concept-pop-target-card__meaning">${escapeHtml(cleanMeaningText(item.secondary_label, item.primary_label))}</div>
                <div class="concept-pop-target-card__subhint">💡 Nhấn vào bong bóng chứa từ/công thức đúng đang bay bên phải!</div>
              </div>
            </div>

            <!-- Bubble Sky Tank -->
            <div class="concept-pop-sky" id="concept-pop-sky">
              <div class="concept-pop-sky__clouds">☁️ ✨ ☁️</div>
              ${bubbles
                .map(
                  (b) => `
                <button
                  type="button"
                  class="cartoon-bubble ${b.colorClass}"
                  data-bubble-id="${escapeHtml(b.id)}"
                  style="left: ${b.xPercent}%; top: ${b.yPercent}%;"
                >
                  <span class="cartoon-bubble__shine"></span>
                  <span class="cartoon-bubble__text">${escapeHtml(b.label)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `
        }
      </div>
    `;

    // Bind bubble clicks
    container.querySelectorAll<HTMLButtonElement>('.cartoon-bubble').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.bubbleId;
        if (bid) handleBubbleClick(bid);
      });
    });

    container.querySelector('#btn-pop-speak')?.addEventListener('click', () => {
      soundEngine.speak(
        pack.meta.subject === 'english' ? item.primary_label : item.secondary_label,
        pack.meta.subject === 'english' ? 'en-US' : 'vi-VN'
      );
    });

    const speedSel = container.querySelector<HTMLSelectElement>('#pop-speed-select');
    speedSel?.addEventListener('change', () => {
      speedMultiplier = Number(speedSel.value) || 1;
    });

    container.querySelector('#btn-pop-pause')?.addEventListener('click', () => {
      paused = !paused;
      renderShell();
    });

    const restartHandler = () => {
      soundEngine.playPop();
      currentRoundIndex = 0;
      score = 0;
      streak = 0;
      completedAll = false;
      paused = false;
      spawnWaveForCurrentItem();
      renderShell();
    };
    container.querySelector('#btn-pop-restart')?.addEventListener('click', restartHandler);
    container.querySelector('#btn-pop-play-again')?.addEventListener('click', restartHandler);
  }

  spawnWaveForCurrentItem();
  renderShell();
  lastFrameTime = performance.now();
  rafId = window.requestAnimationFrame(tick);

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
  };
}
