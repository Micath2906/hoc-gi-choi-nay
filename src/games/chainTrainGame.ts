import { LessonPack, TrainTrack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { synthesizeTrainTracksFromItems } from '../utils/validator';
import { escapeHtml } from '../utils/visualRenderer';

export function mountChainTrainGame(container: HTMLElement, pack: LessonPack): () => void {
  const tracks: TrainTrack[] =
    pack.train_tracks && pack.train_tracks.length > 0
      ? pack.train_tracks
      : synthesizeTrainTracksFromItems(pack.items, pack.meta.unit_or_topic);

  let currentTrackIdx = 0;
  let coupledCarriageCount = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let trainLaunched = false;
  let wrongOptionBounce: string | null = null;

  let stationFeedback = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">🚂</span>
      <div class="pedagogy-banner__text">
        <strong>Đoàn Tàu Nối Chuỗi:</strong> Quan sát Đầu Tàu và chọn lần lượt từng Toa Tàu theo đúng thứ tự logic. Lắp đúng hết các toa, Đoàn Tàu sẽ kéo còi xuất phát!
      </div>
    </div>
  `;

  function getActiveTrack(): TrainTrack {
    return tracks[currentTrackIdx % tracks.length];
  }

  function handleOptionSelect(chosenOption: string) {
    if (trainLaunched) return;
    const track = getActiveTrack();
    const activeCarriage = track.carriages[coupledCarriageCount];
    if (!activeCarriage) return;

    if (chosenOption === activeCarriage.correct) {
      soundEngine.playCouplerLock();
      coupledCarriageCount++;
      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 150 + streak * 30;
      wrongOptionBounce = null;

      if (coupledCarriageCount >= track.carriages.length) {
        // Complete train track! Launch train!
        trainLaunched = true;
        soundEngine.playTrainWhistle();
        if (pack.meta.subject === 'english') {
          const fullSentence = `${track.locomotive.value} ${track.carriages.map((c) => c.correct).join(' ')}`;
          window.setTimeout(() => soundEngine.speak(fullSentence, 'en-US'), 700);
        }

        stationFeedback = `
          <div class="pedagogy-banner pedagogy-banner--success">
            <span class="pedagogy-banner__icon">🎉🚂</span>
            <div class="pedagogy-banner__text">
              <strong>TU TU XÌNH XỊCH! Đoàn tàu đã lắp ráp hoàn chỉnh và lăn bánh!</strong>
              <div>Chuỗi hoàn chỉnh: <b>${escapeHtml(track.locomotive.value)} ${track.carriages
          .map((c) => escapeHtml(c.correct))
          .join(' ')}</b></div>
            </div>
          </div>
        `;
      } else {
        stationFeedback = `
          <div class="pedagogy-banner pedagogy-banner--success">
            <span class="pedagogy-banner__icon">🔗</span>
            <div class="pedagogy-banner__text">
              <strong>Khớp nối Toa #${activeCarriage.order} (${escapeHtml(activeCarriage.slot)}) thành công!</strong>
              <div>Hãy chọn tiếp Toa #${coupledCarriageCount + 1} (${escapeHtml(
          track.carriages[coupledCarriageCount].slot
        )}) bên dưới.</div>
            </div>
          </div>
        `;
      }
      render();
    } else {
      // Wrong option -> Safe failure bounce + wrong_feedback
      streak = 0;
      wrongOptionBounce = chosenOption;
      soundEngine.playSpringBounce();

      stationFeedback = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">⚡</span>
          <div class="pedagogy-banner__text">
            <strong>Chưa khớp móc nối Toa #${activeCarriage.order} (${escapeHtml(activeCarriage.slot)})!</strong>
            <div>💡 ${escapeHtml(activeCarriage.wrong_feedback)}</div>
          </div>
        </div>
      `;
      render();
      window.setTimeout(() => {
        wrongOptionBounce = null;
        render();
      }, 650);
    }
  }

  function switchTrack(index: number) {
    currentTrackIdx = index;
    coupledCarriageCount = 0;
    trainLaunched = false;
    wrongOptionBounce = null;
    soundEngine.playCardFlip();
    render();
  }

  function render() {
    if (tracks.length === 0) {
      container.innerHTML = `<div class="empty-state-box">Chưa có dữ liệu đường ray cho bài học này.</div>`;
      return;
    }

    const track = getActiveTrack();
    const activeCarriage = track.carriages[coupledCarriageCount] || null;

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">🛤️ Đường ray: <strong>${currentTrackIdx + 1}/${tracks.length}</strong></div>
          </div>
          <div class="hud-Controls">
            <div class="track-tabs">
              ${tracks
                .map(
                  (t, idx) => `
                  <button
                    type="button"
                    class="tactile-btn ${idx === currentTrackIdx ? 'tactile-btn--amber' : 'tactile-btn--cream'}"
                    data-track-idx="${idx}"
                  >
                    Tàu #${idx + 1}
                  </button>
                `
                )
                .join('')}
            </div>
            <button type="button" class="tactile-btn tactile-btn--cream" id="btn-train-reset">🔄 Lắp lại tàu này</button>
          </div>
        </div>

        <!-- Station Goal Signboard -->
        <div class="station-goal-board">
          <div class="station-goal-board__badge">🚉 NHIỆM VỤ ĐƯỜNG RAY #${currentTrackIdx + 1}</div>
          <div class="station-goal-board__title">${escapeHtml(track.goal_hint)}</div>
        </div>

        ${stationFeedback}

        <!-- Railway Track Viewport -->
        <div class="railway-viewport">
          <div class="railway-sky-decor">
            <span>☁️</span><span>🌲</span><span>☁️</span><span>🏡</span><span>🌲</span>
          </div>

          <div class="cartoon-train-assembly ${trainLaunched ? 'is-launching' : ''}">
            <!-- Steam Locomotive -->
            <div class="cartoon-locomotive">
              <div class="cartoon-locomotive__chimney">
                <span class="steam-puff steam-puff--1">💨</span>
                <span class="steam-puff steam-puff--2">💨</span>
              </div>
              <div class="cartoon-locomotive__cabin">ĐẦU TÀU</div>
              <div class="cartoon-locomotive__body">
                <div class="cartoon-locomotive__slot">${escapeHtml(track.locomotive.slot)}</div>
                <div class="cartoon-locomotive__value">${escapeHtml(track.locomotive.value)}</div>
              </div>
              <div class="train-wheels">
                <span class="train-wheel">⚙️</span>
                <span class="train-wheel">⚙️</span>
              </div>
            </div>

            <!-- Carriages along the track -->
            ${track.carriages
              .map((car, idx) => {
                const isCoupled = idx < coupledCarriageCount;
                const isCurrentSlot = idx === coupledCarriageCount && !trainLaunched;

                return `
                  <div class="train-coupler-link ${isCoupled ? 'is-locked' : ''}">🔗</div>
                  <div class="cartoon-carriage ${isCoupled ? 'is-coupled' : ''} ${
                  isCurrentSlot ? 'is-active-slot' : ''
                }">
                    <div class="cartoon-carriage__roof">TOA #${car.order}: ${escapeHtml(car.slot)}</div>
                    <div class="cartoon-carriage__body">
                      ${
                        isCoupled
                          ? `<div class="cartoon-carriage__correct-val">✅ ${escapeHtml(car.correct)}</div>`
                          : isCurrentSlot
                          ? `<div class="cartoon-carriage__placeholder">❓ Chọn toa lắp vào đây</div>`
                          : `<div class="cartoon-carriage__locked">🔒 Chờ toa trước</div>`
                      }
                    </div>
                    <div class="train-wheels">
                      <span class="train-wheel">⚙️</span>
                      <span class="train-wheel">⚙️</span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="railway-sleepers"></div>
        </div>

        <!-- Candidate Carriages Yard / Next Track Controls -->
        ${
          trainLaunched
            ? `
          <div class="train-launch-celebration">
            <h3>🚂💨 Đoàn tàu #${currentTrackIdx + 1} đã xuất bến thành công!</h3>
            <div class="train-launch-celebration__actions">
              <button type="button" class="tactile-btn tactile-btn--amber" id="btn-train-whistle">📯 Kéo còi tàu lần nữa</button>
              ${
                tracks.length > 1
                  ? `<button type="button" class="tactile-btn tactile-btn--green" id="btn-train-next">⏭️ Sang Đoàn Tàu tiếp theo</button>`
                  : `<button type="button" class="tactile-btn tactile-btn--green" id="btn-train-replay">🔄 Lắp lại Đoàn Tàu</button>`
              }
            </div>
          </div>
        `
            : activeCarriage
            ? `
          <div class="carriage-yard-panel">
            <div class="carriage-yard-panel__title">
              🏗️ <strong>Xưởng Lắp Ráp Toa Tàu:</strong> Chọn mảnh ghép đúng cho <em>Toa #${
                activeCarriage.order
              } — ${escapeHtml(activeCarriage.slot)}</em>
            </div>
            <div class="carriage-options-grid">
              ${activeCarriage.options
                .map((opt) => {
                  const isBouncing = wrongOptionBounce === opt;
                  return `
                    <button
                      type="button"
                      class="carriage-option-card ${isBouncing ? 'is-bouncing' : ''}"
                      data-option="${escapeHtml(opt)}"
                    >
                      <span class="carriage-option-card__hook">🔗</span>
                      <span class="carriage-option-card__text">${escapeHtml(opt)}</span>
                      <span class="carriage-option-card__wheels">🛞 🛞</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;

    // Bind events
    container.querySelectorAll<HTMLButtonElement>('.carriage-option-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const opt = btn.dataset.option;
        if (opt) handleOptionSelect(opt);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-track-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.trackIdx);
        switchTrack(idx);
      });
    });

    container.querySelector('#btn-train-reset')?.addEventListener('click', () => {
      switchTrack(currentTrackIdx);
    });
    container.querySelector('#btn-train-replay')?.addEventListener('click', () => {
      switchTrack(currentTrackIdx);
    });
    container.querySelector('#btn-train-whistle')?.addEventListener('click', () => {
      soundEngine.playTrainWhistle();
    });
    container.querySelector('#btn-train-next')?.addEventListener('click', () => {
      switchTrack((currentTrackIdx + 1) % tracks.length);
    });
  }

  render();

  return () => {};
}
