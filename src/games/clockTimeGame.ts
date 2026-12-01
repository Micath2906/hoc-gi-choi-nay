import { ClockTimeChallenge, LessonPack } from '../types/schema';
import { getClockChallengesForPack } from '../data/grammarCatalog';
import { soundEngine } from '../utils/soundEngine';
import { escapeHtml } from '../utils/visualRenderer';

export function mountClockTimeGame(container: HTMLElement, pack: LessonPack): () => void {
  const challenges: ClockTimeChallenge[] = getClockChallengesForPack(pack);
  let currentIdx = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let completedAll = false;
  let isBouncing = false;

  // Player's current clock dial state
  let dialHour = 12; // 1..12
  let dialMinute = 0; // 0..55 (step 5)
  let activeHandMode: 'hour' | 'minute' = 'hour';
  let isDraggingDial = false;

  let bannerHtml = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">⏰</span>
      <div class="pedagogy-banner__text">
        <strong>Xoay Kim Đồng Hồ Đúng Chữ:</strong> Đọc câu chỉ giờ bằng chữ ở bên trái, sau đó <b>kéo xoay kim đồng hồ</b> (hoặc chạm vào số trên mặt đồng hồ / nút chỉnh Kim Giờ & Kim Phút) rồi bấm <b>Kiểm Tra Đồng Hồ</b>!
      </div>
    </div>
  `;

  function getCurrentChallenge(): ClockTimeChallenge {
    return challenges[currentIdx % challenges.length];
  }

  function setupRound() {
    const ch = getCurrentChallenge();
    // Set initial dial to a different time so the player always has to rotate it
    dialHour = ((ch.hour + 2) % 12) + 1;
    dialMinute = (ch.minute + 30) % 60;
    activeHandMode = 'hour';
    isBouncing = false;
  }

  function adjustHour(delta: number) {
    soundEngine.playCardFlip();
    let next = ((dialHour - 1 + delta) % 12 + 12) % 12 + 1;
    dialHour = next;
    render();
  }

  function adjustMinute(delta: number) {
    soundEngine.playCardFlip();
    let totalMins = dialHour * 60 + dialMinute + delta;
    while (totalMins < 60) totalMins += 12 * 60;
    dialMinute = ((totalMins % 60) + 60) % 60;
    // Snap to 5-minute steps
    dialMinute = Math.round(dialMinute / 5) * 5 % 60;
    render();
  }

  function setExactHour(h: number) {
    soundEngine.playCardFlip();
    dialHour = h;
    activeHandMode = 'minute';
    render();
  }

  function setExactMinute(m: number) {
    soundEngine.playCardFlip();
    dialMinute = m % 60;
    render();
  }

  function checkClockAnswer() {
    const ch = getCurrentChallenge();

    if (dialHour === ch.hour && dialMinute === ch.minute) {
      soundEngine.playCouplerLock();
      soundEngine.playBubbleChime();
      soundEngine.speak(`${ch.time_words_en} ${ch.activity_en}`, 'en-US');

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 160 + streak * 35;

      const padMin = String(ch.minute).padStart(2, '0');
      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">⏰✨</span>
          <div class="pedagogy-banner__text">
            <strong>Đồng hồ chỉ chuẩn xác ${ch.hour}:${padMin}! "${escapeHtml(ch.time_words_en)}"</strong>
            <div>${escapeHtml(ch.meaning_vi)}</div>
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
      }, 1150);
    } else {
      streak = 0;
      isBouncing = true;
      soundEngine.playSpringBounce();

      const userPadMin = String(dialMinute).padStart(2, '0');
      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">🕰️</span>
          <div class="pedagogy-banner__text">
            <strong>Kim đồng hồ của bạn đang chỉ ${dialHour}:${userPadMin}, chưa khớp với "${escapeHtml(
        ch.time_words_en
      )}"!</strong>
            <div>💡 Mẹo đọc giờ: <b>o'clock</b> = :00 (kim phút chỉ số 12) • <b>fifteen</b> = :15 (số 3) • <b>thirty</b> = :30 (số 6) • <b>forty-five</b> = :45 (số 9).</div>
          </div>
        </div>
      `;
      render();
      window.setTimeout(() => {
        isBouncing = false;
        render();
      }, 650);
    }
  }

  function renderClockSvg(): string {
    // Hour angle: each hour = 30 deg, plus minute offset (0.5 deg per minute)
    const hourAngle = ((dialHour % 12) * 30 + dialMinute * 0.5) - 90;
    const minAngle = (dialMinute * 6) - 90;

    const hourRad = (hourAngle * Math.PI) / 180;
    const minRad = (minAngle * Math.PI) / 180;

    const cx = 140;
    const cy = 140;
    const hourTipX = cx + Math.cos(hourRad) * 62;
    const hourTipY = cy + Math.sin(hourRad) * 62;
    const minTipX = cx + Math.cos(minRad) * 92;
    const minTipY = cy + Math.sin(minRad) * 92;

    const hourNumbers: string[] = [];
    for (let h = 1; h <= 12; h++) {
      const a = ((h * 30 - 90) * Math.PI) / 180;
      const nx = cx + Math.cos(a) * 102;
      const ny = cy + Math.sin(a) * 102;
      const isCurrentH = h === dialHour;
      hourNumbers.push(`
        <g class="clock-hour-marker" data-clock-hour="${h}" style="cursor:pointer;">
          <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="16" fill="${
        isCurrentH ? '#F4B942' : '#FFFDF7'
      }" stroke="#231912" stroke-width="2" />
          <text x="${nx.toFixed(1)}" y="${(ny + 5).toFixed(
        1
      )}" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="15">${h}</text>
        </g>
      `);
    }

    const quarterLabels = [
      { m: 0, label: ':00', x: 140, y: 14 },
      { m: 15, label: ':15', x: 266, y: 144 },
      { m: 30, label: ':30', x: 140, y: 274 },
      { m: 45, label: ':45', x: 14, y: 144 }
    ];

    return `
      <svg id="interactive-clock-svg" class="tactile-clock-svg ${
        isBouncing ? 'is-bouncing' : ''
      }" viewBox="0 0 280 280" width="270" height="270" xmlns="http://www.w3.org/2000/svg">
        <!-- Outer wooden frame -->
        <circle cx="140" cy="140" r="132" fill="#E9C46A" stroke="#231912" stroke-width="4" />
        <circle cx="140" cy="140" r="122" fill="#FFFDF7" stroke="#231912" stroke-width="3" />

        <!-- Minute tick marks -->
        ${Array.from({ length: 12 })
          .map((_, idx) => {
            const ang = ((idx * 30 - 90) * Math.PI) / 180;
            const x1 = cx + Math.cos(ang) * 116;
            const y1 = cy + Math.sin(ang) * 116;
            const x2 = cx + Math.cos(ang) * 121;
            const y2 = cy + Math.sin(ang) * 121;
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(
              1
            )}" stroke="#231912" stroke-width="2.5" />`;
          })
          .join('')}

        <!-- Clickable Hour Numbers 1..12 -->
        ${hourNumbers.join('')}

        <!-- Clickable Quarter Minute Badges (:00, :15, :30, :45) -->
        ${quarterLabels
          .map(
            (q) => `
          <g data-clock-min="${q.m}" style="cursor:pointer;">
            <text x="${q.x}" y="${q.y}" text-anchor="middle" fill="#6E5D4F" font-family="JetBrains Mono, monospace" font-weight="700" font-size="10">${q.label}</text>
          </g>
        `
          )
          .join('')}

        <!-- Minute Hand (Long Teal/Navy Hand) -->
        <line
          x1="${cx}"
          y1="${cy}"
          x2="${minTipX.toFixed(1)}"
          y2="${minTipY.toFixed(1)}"
          stroke="#1F7A8C"
          stroke-width="7"
          stroke-linecap="round"
        />
        <circle cx="${minTipX.toFixed(1)}" cy="${minTipY.toFixed(1)}" r="8" fill="#72C3DC" stroke="#231912" stroke-width="2" />

        <!-- Hour Hand (Short Terracotta Red Hand) -->
        <line
          x1="${cx}"
          y1="${cy}"
          x2="${hourTipX.toFixed(1)}"
          y2="${hourTipY.toFixed(1)}"
          stroke="#D9532F"
          stroke-width="10"
          stroke-linecap="round"
        />
        <circle cx="${hourTipX.toFixed(1)}" cy="${hourTipY.toFixed(1)}" r="9" fill="#F4A261" stroke="#231912" stroke-width="2" />

        <!-- Center Brass Pin -->
        <circle cx="140" cy="140" r="9" fill="#231912" />
        <circle cx="140" cy="140" r="4" fill="#F4B942" />
      </svg>
    `;
  }

  function handlePointerRotateOnSvg(clientX: number, clientY: number, svgEl: SVGSVGElement) {
    const rect = svgEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    let angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (angleDeg < 0) angleDeg += 360;

    if (activeHandMode === 'hour') {
      let h = Math.round(angleDeg / 30) % 12;
      if (h === 0) h = 12;
      if (h !== dialHour) {
        dialHour = h;
        soundEngine.playCardFlip();
        render();
      }
    } else {
      let m = (Math.round(angleDeg / 30) * 5) % 60;
      if (m !== dialMinute) {
        dialMinute = m;
        soundEngine.playCardFlip();
        render();
      }
    }
  }

  function render() {
    const ch = getCurrentChallenge();
    const padMin = String(dialMinute).padStart(2, '0');

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">⏰ Mốc giờ: <strong>${Math.min(currentIdx + 1, challenges.length)}/${
      challenges.length
    }</strong></div>
          </div>
          <div class="hud-Controls">
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-clock-reset-12">
              🕛 Đặt kim về 12:00
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-clock-restart">
              🔄 Chơi lại từ đầu
            </button>
          </div>
        </div>

        ${bannerHtml}

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">⏰🏆✨</div>
            <h3>Xuất sắc! Bạn đã xoay chuẩn xác cả ${challenges.length} mốc thời gian trên Đồng Hồ!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi đúng liên tiếp: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-clock-play-again">🚀 Chơi lại lần nữa</button>
          </div>
        `
            : `
          <div class="word-typer-arena">
            <!-- Left: Written English Time Prompt Card -->
            <div class="word-typer-clue-card">
              <div class="word-typer-clue-card__top">
                <span class="tactile-tag">⏰ What time is it?</span>
                <button type="button" class="tile-speak-btn" id="btn-clock-speak" title="Nghe đọc giờ tiếng Anh">🔊</button>
              </div>

              <div class="clock-prompt-hero">
                <div class="clock-prompt-hero__badge">${escapeHtml(ch.badge)}</div>
                <div class="clock-prompt-hero__time-words">${escapeHtml(ch.time_words_en)}</div>
                <div class="clock-prompt-hero__activity">"${escapeHtml(ch.activity_en)}"</div>
              </div>

              <div class="word-typer-clue-card__hint">
                <div><strong>📘 Quy tắc đọc giờ SGK Tiếng Anh 4 (Unit 2):</strong></div>
                <div>• <code>o'clock</code> = giờ đúng (<b>:00</b> — kim phút chỉ số 12)</div>
                <div>• <code>fifteen</code> = 15 phút (<b>:15</b> — kim phút chỉ số 3)</div>
                <div>• <code>thirty</code> = 30 phút (<b>:30</b> — kim phút chỉ số 6)</div>
                <div>• <code>forty-five</code> = 45 phút (<b>:45</b> — kim phút chỉ số 9)</div>
              </div>
            </div>

            <!-- Right: Interactive Analog Clock Face & Hand Controls -->
            <div class="word-typer-board">
              <div class="clock-board-layout">
                <div class="clock-dial-column">
                  <div class="clock-digital-readout">
                    Kim đang chỉ: <strong>${dialHour}:${padMin}</strong>
                  </div>
                  ${renderClockSvg()}
                  <div class="clock-hand-mode-toggle">
                    <button
                      type="button"
                      class="tactile-btn tactile-btn--sm ${
                        activeHandMode === 'hour' ? 'tactile-btn--coral' : 'tactile-btn--cream'
                      }"
                      id="btn-mode-hour"
                    >
                      🔴 Đang kéo Kim Giờ (${dialHour}h)
                    </button>
                    <button
                      type="button"
                      class="tactile-btn tactile-btn--sm ${
                        activeHandMode === 'minute' ? 'tactile-btn--sky' : 'tactile-btn--cream'
                      }"
                      id="btn-mode-minute"
                    >
                      🔵 Đang kéo Kim Phút (:${padMin})
                    </button>
                  </div>
                </div>

                <div class="clock-controls-column">
                  <div class="clock-control-box">
                    <div class="clock-control-box__title">🔴 1. Chỉnh Kim Giờ (Ngắn - Đỏ):</div>
                    <div class="clock-control-box__row">
                      <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-hour-minus">⏪ -1 Giờ</button>
                      <span class="clock-val-pill">${dialHour} giờ</span>
                      <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-hour-plus">+1 Giờ ⏩</button>
                    </div>
                  </div>

                  <div class="clock-control-box">
                    <div class="clock-control-box__title">🔵 2. Chỉnh Kim Phút (Dài - Xanh):</div>
                    <div class="clock-control-box__row">
                      <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-min-minus5">-5 Phút</button>
                      <span class="clock-val-pill">${padMin} phút</span>
                      <button type="button" class="tactile-btn tactile-btn--sky tactile-btn--sm" id="btn-min-plus5">+5 Phút</button>
                    </div>
                    <div class="clock-quick-mins">
                      ${[
                        { m: 0, text: ":00 (o'clock)" },
                        { m: 15, text: ':15 (fifteen)' },
                        { m: 30, text: ':30 (thirty)' },
                        { m: 45, text: ':45 (forty-five)' }
                      ]
                        .map(
                          (qm) => `
                        <button
                          type="button"
                          class="tactile-btn tactile-btn--sm ${
                            dialMinute === qm.m ? 'tactile-btn--amber' : 'tactile-btn--cream'
                          }"
                          data-quick-min="${qm.m}"
                        >
                          ${qm.text}
                        </button>
                      `
                        )
                        .join('')}
                    </div>
                  </div>

                  <button type="button" class="tactile-btn tactile-btn--green" id="btn-clock-verify" style="width:100%; justify-content:center; font-size:1rem; padding:12px;">
                    ✅ Kiểm Tra Đồng Hồ (${dialHour}:${padMin})
                  </button>
                </div>
              </div>
            </div>
          </div>
        `
        }
      </div>
    `;

    // Bind hour number clicks on clock face
    container.querySelectorAll<SVGGElement>('[data-clock-hour]').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        const h = Number(g.dataset.clockHour);
        if (h >= 1 && h <= 12) setExactHour(h);
      });
    });

    container.querySelectorAll<HTMLElement>('[data-quick-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = Number(btn.dataset.quickMin);
        setExactMinute(m);
      });
    });

    // Pointer drag on SVG clock
    const svgEl = container.querySelector<SVGSVGElement>('#interactive-clock-svg');
    if (svgEl) {
      svgEl.addEventListener('pointerdown', (e) => {
        const target = e.target as Element;
        if (target.closest('[data-clock-hour]')) return;
        isDraggingDial = true;
        handlePointerRotateOnSvg(e.clientX, e.clientY, svgEl);
      });
      svgEl.addEventListener('pointermove', (e) => {
        if (!isDraggingDial) return;
        handlePointerRotateOnSvg(e.clientX, e.clientY, svgEl);
      });
      window.addEventListener(
        'pointerup',
        () => {
          isDraggingDial = false;
        },
        { once: true }
      );
    }

    container.querySelector('#btn-mode-hour')?.addEventListener('click', () => {
      activeHandMode = 'hour';
      render();
    });
    container.querySelector('#btn-mode-minute')?.addEventListener('click', () => {
      activeHandMode = 'minute';
      render();
    });

    container.querySelector('#btn-hour-minus')?.addEventListener('click', () => adjustHour(-1));
    container.querySelector('#btn-hour-plus')?.addEventListener('click', () => adjustHour(1));
    container.querySelector('#btn-min-minus5')?.addEventListener('click', () => adjustMinute(-5));
    container.querySelector('#btn-min-plus5')?.addEventListener('click', () => adjustMinute(5));

    container.querySelector('#btn-clock-verify')?.addEventListener('click', () => checkClockAnswer());
    container.querySelector('#btn-clock-speak')?.addEventListener('click', () => {
      soundEngine.speak(`${ch.time_words_en} ${ch.activity_en}`, 'en-US');
    });

    container.querySelector('#btn-clock-reset-12')?.addEventListener('click', () => {
      soundEngine.playCardFlip();
      dialHour = 12;
      dialMinute = 0;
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
    container.querySelector('#btn-clock-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-clock-play-again')?.addEventListener('click', restartFn);
  }

  setupRound();
  render();

  return () => {};
}
