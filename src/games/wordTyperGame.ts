import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import {
  cleanMeaningText,
  escapeHtml,
  maskAnswerInClue,
  renderItemVisualHTML
} from '../utils/visualRenderer';

interface LetterTile {
  id: string;
  char: string;
  used: boolean;
}

/**
 * Normalizes strings so typing "H2SO4" matches "H₂SO₄" and "(a+b)2" matches "(a + b)²"
 */
function normalizeForCompare(str: string): string {
  const subSupMap: Record<string, string> = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    '×': 'x', '·': '*', '−': '-'
  };
  return str
    .trim()
    .toLowerCase()
    .split('')
    .map((c) => subSupMap[c] || c)
    .join('')
    .replace(/\s+/g, ' ');
}

/**
 * Splits a primary_label into logical typing tokens:
 * - For short words/formulas (<= 16 chars): individual characters (excluding spaces which are auto-filled)
 * - For longer phrases (> 16 chars): individual words/tokens so typing stays fast and fun
 */
function tokenizeTarget(primary: string): { mode: 'char' | 'word'; tokens: string[] } {
  const trimmed = primary.trim();
  if (trimmed.length <= 16) {
    return {
      mode: 'char',
      tokens: Array.from(trimmed)
    };
  }
  return {
    mode: 'word',
    tokens: trimmed.split(/\s+/)
  };
}

export function mountWordTyperGame(container: HTMLElement, pack: LessonPack): () => void {
  const items: LessonItem[] = [...pack.items];
  let currentIdx = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let completedAll = false;

  let targetMode: 'char' | 'word' = 'char';
  let targetTokens: string[] = [];
  let filledSlots: (string | null)[] = [];
  let usedTileIds: (string | null)[] = [];
  let tilePool: LetterTile[] = [];
  let typedInputText = '';
  let isBouncing = false;

  let bannerHtml = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">⌨️</span>
      <div class="pedagogy-banner__text">
        <strong>Đoán Hình Gõ Chữ:</strong> Quan sát hình minh họa & gợi ý, sau đó <b>chạm các phím chữ gỗ</b> hoặc <b>gõ bàn phím rồi nhấn Enter</b> để ghép đúng từ vựng / công thức!
      </div>
    </div>
  `;

  function getCurrentItem(): LessonItem {
    return items[currentIdx % items.length];
  }

  function setupRound() {
    const item = getCurrentItem();
    const tokenized = tokenizeTarget(item.primary_label);
    targetMode = tokenized.mode;
    targetTokens = tokenized.tokens;

    // Auto-fill spaces in char mode
    filledSlots = targetTokens.map((t) => (targetMode === 'char' && t === ' ' ? ' ' : null));
    usedTileIds = targetTokens.map(() => null);
    typedInputText = '';
    isBouncing = false;
    bannerHtml = '';

    const neededTokens = targetTokens.filter((t) => !(targetMode === 'char' && t === ' '));
    const decoys: string[] = [];

    if (targetMode === 'char') {
      const hasMathOrDigits = /[0-9+=×÷²³₀₁₂₃₄]/.test(item.primary_label);
      const alphabet = hasMathOrDigits
        ? '1234567890+-=abchorsx'
        : 'aeioubcdfghklmnprstvwy';
      for (let i = 0; i < 3; i++) {
        const randChar = alphabet[Math.floor(Math.random() * alphabet.length)];
        decoys.push(randChar);
      }
    } else {
      item.pop_distractors.slice(0, 2).forEach((d) => {
        const firstWord = d.trim().split(/\s+/)[0];
        if (firstWord) decoys.push(firstWord);
      });
    }

    const rawPool = [...neededTokens, ...decoys].map((ch, idx) => ({
      id: `tile_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      char: ch,
      used: false
    }));

    // Shuffle tilePool
    for (let i = rawPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rawPool[i], rawPool[j]] = [rawPool[j], rawPool[i]];
    }
    tilePool = rawPool;
  }

  function getAssembledString(): string {
    if (typedInputText.trim().length > 0) {
      return typedInputText.trim();
    }
    if (targetMode === 'char') {
      return filledSlots.map((s) => s ?? '').join('');
    }
    return filledSlots.filter(Boolean).join(' ');
  }

  function handleTileClick(tileId: string) {
    const tile = tilePool.find((t) => t.id === tileId);
    if (!tile || tile.used) return;

    const emptySlotIdx = filledSlots.findIndex((s) => s === null);
    if (emptySlotIdx === -1) return;

    soundEngine.playCardFlip();
    tile.used = true;
    filledSlots[emptySlotIdx] = tile.char;
    usedTileIds[emptySlotIdx] = tile.id;
    typedInputText = '';

    // Auto-check if all slots are filled
    if (filledSlots.every((s) => s !== null)) {
      render();
      window.setTimeout(() => checkAnswer(), 180);
    } else {
      render();
    }
  }

  function handleSlotClick(slotIdx: number) {
    if (targetMode === 'char' && targetTokens[slotIdx] === ' ') return;
    if (filledSlots[slotIdx] === null) return;

    soundEngine.playCardFlip();
    const tid = usedTileIds[slotIdx];
    if (tid) {
      const tile = tilePool.find((t) => t.id === tid);
      if (tile) tile.used = false;
    }
    filledSlots[slotIdx] = null;
    usedTileIds[slotIdx] = null;
    render();
  }

  function revealOneHint() {
    const emptySlotIdx = filledSlots.findIndex((s, i) => s !== targetTokens[i]);
    if (emptySlotIdx === -1) return;

    const correctToken = targetTokens[emptySlotIdx];
    // Free any wrong tile currently in that slot
    const prevTid = usedTileIds[emptySlotIdx];
    if (prevTid) {
      const prevTile = tilePool.find((t) => t.id === prevTid);
      if (prevTile) prevTile.used = false;
    }

    // Find an unused tile matching correctToken
    const matchingTile = tilePool.find((t) => !t.used && t.char === correctToken);
    if (matchingTile) {
      matchingTile.used = true;
      usedTileIds[emptySlotIdx] = matchingTile.id;
    }
    filledSlots[emptySlotIdx] = correctToken;
    typedInputText = '';
    soundEngine.playPop();

    if (filledSlots.every((s) => s !== null)) {
      render();
      window.setTimeout(() => checkAnswer(), 220);
    } else {
      render();
    }
  }

  function checkAnswer() {
    const item = getCurrentItem();
    const userStr = getAssembledString();
    if (!userStr) return;

    if (normalizeForCompare(userStr) === normalizeForCompare(item.primary_label)) {
      soundEngine.playPop();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(item.primary_label, 'en-US');
      }

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 140 + streak * 30;

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">🎉</span>
          <div class="pedagogy-banner__text">
            <strong>Chính xác tuyệt đối! "${escapeHtml(item.primary_label)}" — ${escapeHtml(item.secondary_label)}</strong>
            <div>${escapeHtml(item.detail_hint)}</div>
          </div>
        </div>
      `;
      render();

      window.setTimeout(() => {
        if (currentIdx + 1 >= items.length) {
          completedAll = true;
          render();
        } else {
          currentIdx++;
          setupRound();
          render();
        }
      }, 950);
    } else {
      // Safe failure bounce
      streak = 0;
      isBouncing = true;
      soundEngine.playSpringBounce();

      bannerHtml = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">💡</span>
          <div class="pedagogy-banner__text">
            <strong>Chưa khớp rồi! Bạn vừa ghép "${escapeHtml(userStr)}".</strong>
            <div>Gợi ý ngữ cảnh: ${escapeHtml(maskAnswerInClue(item.detail_hint, item.primary_label))} (Bấm <b>💡 Mở gợi ý 1 ô</b> nếu cần trợ giúp nhé!)</div>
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
    const item = getCurrentItem();

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">⌨️ Câu: <strong>${Math.min(currentIdx + 1, items.length)}/${items.length}</strong></div>
          </div>
          <div class="hud-Controls">
            <button type="button" class="tactile-btn tactile-btn--amber tactile-btn--sm" id="btn-typer-hint">
              💡 Mở gợi ý 1 ô
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-typer-clear">
              🧹 Xóa ô đang ghép
            </button>
            <button type="button" class="tactile-btn tactile-btn--cream tactile-btn--sm" id="btn-typer-restart">
              🔄 Chơi lại
            </button>
          </div>
        </div>

        ${bannerHtml}

        ${
          completedAll
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">⌨️🏆✨</div>
            <h3>Xuất sắc! Bạn đã hoàn thành Đoán Hình Gõ Chữ cả ${items.length} mục kiến thức!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi gõ đúng liên tiếp: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-typer-play-again">🚀 Chơi lại lần nữa</button>
          </div>
        `
            : `
          <!-- CENTERED VERTICAL STACK: Hình gợi ý & Câu hỏi ở giữa phía trên, Đáp án ở dưới -->
          <div class="centered-game-stack">
            <!-- PHẦN GIỮA (TRÊN): Hình gợi ý, Nghĩa Tiếng Việt & Ngữ cảnh -->
            <div class="centered-question-stage">
              <div class="centered-question-stage__badges">
                <span class="tactile-tag">${escapeHtml(item.jar_bucket)}</span>
                <button type="button" class="tile-speak-btn" id="btn-typer-speak" title="Nghe phát âm">🔊</button>
              </div>
              <div class="centered-question-stage__visual">
                ${renderItemVisualHTML(item, false, pack.meta.subject)}
              </div>
              <div class="centered-question-stage__prompt">
                🎯 ${escapeHtml(cleanMeaningText(item.secondary_label, item.primary_label))}
              </div>
              <div class="centered-question-stage__grammar">
                💡 <strong>Ngữ cảnh:</strong> ${escapeHtml(maskAnswerInClue(item.detail_hint, item.primary_label))}
              </div>
            </div>

            <!-- PHẦN DƯỚI: Các ô ký tự đáp án + Phím chữ gỗ + Ô gõ bàn phím -->
            <div class="centered-answer-stage">
              <div class="centered-answer-stage__label">
                <span>🧩 <strong>Đáp án (${targetTokens.length} ${
              targetMode === 'char' ? 'ký tự' : 'từ'
            })</strong> — Bấm vào ô đã điền để bỏ chữ ra:</span>
              </div>

              <div class="word-typer-slots ${isBouncing ? 'is-bouncing' : ''}">
                ${targetTokens
                  .map((tok, idx) => {
                    if (targetMode === 'char' && tok === ' ') {
                      return `<span class="typer-slot typer-slot--space">␣</span>`;
                    }
                    const val = filledSlots[idx];
                    return `
                      <button
                        type="button"
                        class="typer-slot ${val !== null ? 'is-filled' : ''}"
                        data-slot-idx="${idx}"
                      >
                        ${val !== null ? escapeHtml(val) : '_'}
                      </button>
                    `;
                  })
                  .join('')}
              </div>

              <!-- Scrambled Wooden Letter Tiles -->
              <div class="word-typer-tiles-tray">
                ${tilePool
                  .map(
                    (tile) => `
                  <button
                    type="button"
                    class="wooden-letter-tile ${tile.used ? 'is-used' : ''}"
                    data-tile-id="${escapeHtml(tile.id)}"
                    ${tile.used ? 'disabled' : ''}
                  >
                    ${escapeHtml(tile.char)}
                  </button>
                `
                  )
                  .join('')}
              </div>

              <!-- Direct Keyboard Input Form -->
              <form id="form-direct-typer" class="word-typer-direct-form">
                <input
                  type="text"
                  id="input-direct-typer"
                  class="tactile-input"
                  placeholder="Hoặc gõ trực tiếp đáp án tại đây rồi nhấn Enter..."
                  value="${escapeHtml(typedInputText)}"
                  autocomplete="off"
                />
                <button type="submit" class="tactile-btn tactile-btn--green">
                  ✅ Kiểm tra đáp án
                </button>
              </form>
            </div>
          </div>
        `
        }
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-tile-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.tileId;
        if (tid) handleTileClick(tid);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-slot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slotIdx);
        handleSlotClick(idx);
      });
    });

    const directInput = container.querySelector<HTMLInputElement>('#input-direct-typer');
    directInput?.addEventListener('input', () => {
      typedInputText = directInput.value;
    });

    container.querySelector<HTMLFormElement>('#form-direct-typer')?.addEventListener('submit', (e) => {
      e.preventDefault();
      checkAnswer();
    });

    container.querySelector('#btn-typer-speak')?.addEventListener('click', () => {
      soundEngine.speak(
        item.primary_label,
        pack.meta.subject === 'english' ? 'en-US' : 'vi-VN'
      );
    });

    container.querySelector('#btn-typer-hint')?.addEventListener('click', () => revealOneHint());
    container.querySelector('#btn-typer-clear')?.addEventListener('click', () => {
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
    container.querySelector('#btn-typer-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-typer-play-again')?.addEventListener('click', restartFn);
  }

  setupRound();
  render();

  return () => {};
}
