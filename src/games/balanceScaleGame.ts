import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { cleanMeaningText, escapeHtml, maskAnswerInClue } from '../utils/visualRenderer';

export function mountBalanceScaleGame(container: HTMLElement, pack: LessonPack): () => void {
  const items: LessonItem[] = [...pack.items];
  let roundIdx = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let completedAll = false;

  let candidateWeights: string[] = [];
  let selectedWeight: string | null = null;
  let scaleState: 'tilted_left' | 'balanced' | 'tilted_wrong' = 'tilted_left';

  let bannerHtml = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">⚖️</span>
      <div class="pedagogy-banner__text">
        <strong>Cân Đòn Cân Bằng:</strong> Đĩa cân bên trái đang đặt quả cân <em>Ý nghĩa / Bản chất</em>. Hãy chọn <b>Quả cân Khái niệm / Công thức</b> tương ứng đặt lên đĩa phải để cán cân thăng bằng!
      </div>
    </div>
  `;

  function getCurrentItem(): LessonItem {
    return items[roundIdx % items.length];
  }

  function setupRound() {
    const item = getCurrentItem();
    const opts = [item.primary_label, ...item.pop_distractors.slice(0, 3)];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    candidateWeights = opts;
    selectedWeight = null;
    scaleState = 'tilted_left';
  }

  function placeWeightOnRightPan(weightLabel: string) {
    if (scaleState === 'balanced' || completedAll) return;
    const item = getCurrentItem();
    selectedWeight = weightLabel;

    if (weightLabel === item.primary_label) {
      scaleState = 'balanced';
      soundEngine.playCouplerLock();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(item.primary_label, 'en-US');
      }

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 135 + streak * 25;

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">⚖️✨</span>
          <div class="pedagogy-banner__text">
            <strong>Cán cân thăng bằng hoàn hảo! [${escapeHtml(item.primary_label)}] = [${escapeHtml(
        item.secondary_label
      )}]</strong>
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
          setupRound();
          render();
        }
      }, 950);
    } else {
      // Wrong weight -> tilt wrong & spring bounce
      streak = 0;
      scaleState = 'tilted_wrong';
      soundEngine.playSpringBounce();

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">⚠️</span>
          <div class="pedagogy-banner__text">
            <strong>Lệch cán cân rồi! "${escapeHtml(weightLabel)}" không cân bằng với vế trái.</strong>
            <div>💡 Gợi ý: ${escapeHtml(maskAnswerInClue(item.detail_hint, item.primary_label))}</div>
          </div>
        </div>
      `;
      render();
      window.setTimeout(() => {
        if (scaleState === 'tilted_wrong') {
          scaleState = 'tilted_left';
          selectedWeight = null;
          render();
        }
      }, 750);
    }
  }

  function render() {
    const item = getCurrentItem();
    const beamClass =
      scaleState === 'balanced'
        ? 'is-balanced'
        : scaleState === 'tilted_wrong'
        ? 'is-tilted-right is-bouncing'
        : 'is-tilted-left';

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">⚖️ Lượt cân: <strong>${Math.min(roundIdx + 1, items.length)}/${items.length}</strong></div>
          </div>
          <div class="hud-Controls">
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-scale-restart">🔄 Đặt lại cân</button>
          </div>
        </div>

        ${bannerHtml}

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">⚖️🏆✨</div>
            <h3>Tuyệt đỉnh! Bạn đã cân bằng thành công toàn bộ ${items.length} phép thử!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi cân bằng chuẩn: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-scale-play-again">🚀 Chơi lại</button>
          </div>
        `
            : `
          <!-- 2D Tactile Cartoon Balance Scale Arena -->
          <div class="balance-scale-stage">
            <div class="scale-status-pill ${scaleState === 'balanced' ? 'is-ok' : ''}">
              ${
                scaleState === 'balanced'
                  ? '✅ CÁN CÂN ĐÃ THĂNG BẰNG (A = B)'
                  : '⏳ Đang nghiêng trái — Hãy chọn quả cân đặt lên đĩa phải!'
              }
            </div>

            <div class="cartoon-scale-rig">
              <div class="cartoon-scale-beam ${beamClass}">
                <!-- Left Pan (Given Clue Weight) -->
                <div class="scale-pan scale-pan--left">
                  <div class="scale-weight-block scale-weight-block--clue">
                    <span class="scale-weight-block__tag">${escapeHtml(
                      item.visual.fallback_emoji_or_badge
                    )} ${escapeHtml(item.jar_bucket)}</span>
                    <div class="scale-weight-block__text">${escapeHtml(cleanMeaningText(item.secondary_label, item.primary_label))}</div>
                  </div>
                  <div class="scale-pan-plate">ĐĨA TRÁI (ĐỀ BÀI)</div>
                </div>

                <!-- Center Fulcrum Dial -->
                <div class="scale-center-dial">${scaleState === 'balanced' ? '⭐' : '⚖️'}</div>

                <!-- Right Pan (Target Slot) -->
                <div class="scale-pan scale-pan--right">
                  ${
                    selectedWeight
                      ? `
                    <div class="scale-weight-block ${
                      scaleState === 'balanced' ? 'scale-weight-block--correct' : 'scale-weight-block--wrong'
                    }">
                      <span class="scale-weight-block__tag">QUẢ CÂN ĐÃ CHỌN</span>
                      <div class="scale-weight-block__text">${escapeHtml(selectedWeight)}</div>
                    </div>
                  `
                      : `
                    <div class="scale-weight-placeholder">❓ Chọn quả cân bên dưới</div>
                  `
                  }
                  <div class="scale-pan-plate">ĐĨA PHẢI (ĐÁP ÁN)</div>
                </div>
              </div>

              <div class="cartoon-scale-pillar"></div>
              <div class="cartoon-scale-base">PHÒNG THÍ NGHIỆM CÂN ĐÒN</div>
            </div>

            <!-- Weight Blocks Rack -->
            <div class="weights-rack">
              ${candidateWeights
                .map(
                  (w) => `
                <button
                  type="button"
                  class="candidate-weight-btn"
                  data-weight="${escapeHtml(w)}"
                >
                  <span class="candidate-weight-btn__handle">⚱️</span>
                  <span class="candidate-weight-btn__label">${escapeHtml(w)}</span>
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

    container.querySelectorAll<HTMLButtonElement>('[data-weight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = btn.dataset.weight;
        if (w) placeWeightOnRightPan(w);
      });
    });

    const restartFn = () => {
      soundEngine.playPop();
      roundIdx = 0;
      score = 0;
      streak = 0;
      completedAll = false;
      setupRound();
      render();
    };
    container.querySelector('#btn-scale-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-scale-play-again')?.addEventListener('click', restartFn);
  }

  setupRound();
  render();

  return () => {};
}
