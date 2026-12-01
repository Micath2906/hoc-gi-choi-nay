import { LessonItem, LessonPack } from '../types/schema';
import { soundEngine } from '../utils/soundEngine';
import { escapeHtml, renderItemVisualHTML } from '../utils/visualRenderer';

const JAR_THEMES = [
  { bg: '#FFE6A7', liquid: '#FFD166', cork: '#99582A', icon: '🍯' },
  { bg: '#D8F3DC', liquid: '#74C69D', cork: '#7F4F24', icon: '🧪' },
  { bg: '#CAF0F8', liquid: '#48CAE4', cork: '#99582A', icon: '🫙' },
  { bg: '#FDE2E4', liquid: '#FF8FA3', cork: '#7F4F24', icon: '🏺' },
  { bg: '#E2EAFC', liquid: '#A3CEF1', cork: '#99582A', icon: '🔮' }
];

export function mountSortingJarsGame(container: HTMLElement, pack: LessonPack): () => void {
  // Dynamically derive sorting jars from unique items[*].jar_bucket
  const buckets: string[] = Array.from(new Set(pack.items.map((item) => item.jar_bucket)));

  let remainingItems: LessonItem[] = [];
  let sortedByBucket: Record<string, LessonItem[]> = {};
  let activeItemId: string | null = null;
  let bouncingItemId: string | null = null;
  let splashingBucket: string | null = null;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;

  let feedbackBanner = `
    <div class="pedagogy-banner pedagogy-banner--neutral">
      <span class="pedagogy-banner__icon">🫙</span>
      <div class="pedagogy-banner__text">
        <strong>Hũ Phân Loại Động (${buckets.length} Hũ):</strong> Kéo-thả viên kẹo kiến thức vào đúng Hũ phân loại, hoặc <b>chọn viên kiến thức rồi chạm vào Hũ</b> tương ứng!
      </div>
    </div>
  `;

  function initGame() {
    remainingItems = [...pack.items];
    for (let i = remainingItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remainingItems[i], remainingItems[j]] = [remainingItems[j], remainingItems[i]];
    }
    sortedByBucket = {};
    buckets.forEach((b) => {
      sortedByBucket[b] = [];
    });
    activeItemId = remainingItems[0]?.id || null;
    bouncingItemId = null;
    splashingBucket = null;
    score = 0;
    streak = 0;
  }

  function attemptSortItemIntoJar(itemId: string, targetBucket: string) {
    const item = remainingItems.find((i) => i.id === itemId);
    if (!item) return;

    if (item.jar_bucket === targetBucket) {
      // Correct jar!
      soundEngine.playPop();
      soundEngine.playBubbleChime();
      if (pack.meta.subject === 'english') {
        soundEngine.speak(item.primary_label, 'en-US');
      }

      remainingItems = remainingItems.filter((i) => i.id !== itemId);
      sortedByBucket[targetBucket].push(item);
      activeItemId = remainingItems[0]?.id || null;
      splashingBucket = targetBucket;

      streak++;
      if (streak > bestStreak) bestStreak = streak;
      score += 110 + streak * 25;

      feedbackBanner = `
        <div class="pedagogy-banner pedagogy-banner--success">
          <span class="pedagogy-banner__icon">🫧</span>
          <div class="pedagogy-banner__text">
            <strong>Chuẩn xác! "${escapeHtml(item.primary_label)}" đã sủi bọt vào hũ [${escapeHtml(targetBucket)}]!</strong>
            <div>${escapeHtml(item.detail_hint)}</div>
          </div>
        </div>
      `;

      render();
      window.setTimeout(() => {
        splashingBucket = null;
      }, 600);
    } else {
      // Wrong jar -> Safe failure spring bounce back + detail_hint
      streak = 0;
      bouncingItemId = itemId;
      soundEngine.playSpringBounce();

      feedbackBanner = `
        <div class="pedagogy-banner pedagogy-banner--hint">
          <span class="pedagogy-banner__icon">弹簧</span>
          <div class="pedagogy-banner__text">
            <strong>Nảy lò xo! "${escapeHtml(item.primary_label)}" không thuộc hũ [${escapeHtml(targetBucket)}].</strong>
            <div>💡 Gợi ý sư phạm: ${escapeHtml(item.detail_hint)}</div>
          </div>
        </div>
      `;

      render();
      window.setTimeout(() => {
        bouncingItemId = null;
        render();
      }, 650);
    }
  }

  function render() {
    const totalCount = pack.items.length;
    const sortedCount = totalCount - remainingItems.length;
    const allSorted = remainingItems.length === 0 && totalCount > 0;
    const activeItem = remainingItems.find((i) => i.id === activeItemId) || remainingItems[0] || null;

    container.innerHTML = `
      <div class="minigame-stage">
        <div class="minigame-hud">
          <div class="hud-stat-group">
            <div class="hud-pill hud-pill--score">⭐ Điểm: <strong>${score}</strong></div>
            <div class="hud-pill hud-pill--streak">🔥 Chuỗi: <strong>${streak}</strong> (Kỷ lục: ${bestStreak})</div>
            <div class="hud-pill">🫙 Đã phân loại: <strong>${sortedCount}/${totalCount}</strong></div>
          </div>
          <div class="hud-Controls">
            <button type="button" class="tactile-btn tactile-btn--cream" id="btn-jars-restart">🔄 Đổ hũ chơi lại</button>
          </div>
        </div>

        ${feedbackBanner}

        ${
          allSorted
            ? `
          <div class="victory-cartoon-card">
            <div class="victory-cartoon-card__trophy">🫙🏆✨</div>
            <h3>Hoàn hảo! Tất cả ${totalCount} mục kiến thức đã vào đúng ${buckets.length} Hũ Phân Loại!</h3>
            <p>Tổng điểm: <strong>${score}</strong> • Chuỗi phân loại đúng cao nhất: <strong>${bestStreak}</strong></p>
            <button type="button" class="tactile-btn tactile-btn--green" id="btn-jars-play-again">🚀 Chơi lại lần nữa</button>
          </div>
        `
            : `
          <!-- Token Conveyor Belt -->
          <div class="sorting-conveyor-panel">
            <div class="sorting-conveyor-panel__header">
              <span>🍬 <strong>Khay Viên Kiến Thức</strong> (Kéo thả xuống Hũ hoặc Chọn viên rồi Bấm vào Hũ):</span>
              ${
                activeItem
                  ? `<span class="active-token-indicator">Đang chọn: <strong>${escapeHtml(
                      activeItem.primary_label
                    )}</strong> (${escapeHtml(activeItem.secondary_label)})</span>`
                  : ''
              }
            </div>
            <div class="sorting-tokens-tray">
              ${remainingItems
                .map((item) => {
                  const isSelected = item.id === (activeItem?.id ?? '');
                  const isBouncing = item.id === bouncingItemId;
                  return `
                    <div
                      class="tactile-jar-token ${isSelected ? 'is-selected' : ''} ${isBouncing ? 'is-bouncing' : ''}"
                      draggable="true"
                      data-item-id="${escapeHtml(item.id)}"
                      role="button"
                      tabindex="0"
                    >
                      <span class="tactile-jar-token__art">${renderItemVisualHTML(item, true, pack.meta.subject)}</span>
                      <div class="tactile-jar-token__labels">
                        <div class="tactile-jar-token__primary">${escapeHtml(item.primary_label)}</div>
                        <div class="tactile-jar-token__secondary">${escapeHtml(item.secondary_label)}</div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        }

        <!-- Dynamic Sorting Jars Shelf -->
        <div class="sorting-jars-shelf">
          ${buckets
            .map((bucket, idx) => {
              const theme = JAR_THEMES[idx % JAR_THEMES.length];
              const itemsInJar = sortedByBucket[bucket] || [];
              const fillPercent = Math.min(88, Math.max(16, Math.round((itemsInJar.length / Math.max(1, totalCount / buckets.length)) * 75)));
              const isSplashing = splashingBucket === bucket;

              return `
                <div
                  class="cartoon-glass-jar ${isSplashing ? 'is-splashing' : ''}"
                  data-bucket="${escapeHtml(bucket)}"
                  style="--jar-bg: ${theme.bg}; --jar-liquid: ${theme.liquid}; --jar-cork: ${theme.cork};"
                  role="button"
                  tabindex="0"
                >
                  <div class="cartoon-glass-jar__cork"></div>
                  <div class="cartoon-glass-jar__neck"></div>
                  <div class="cartoon-glass-jar__body">
                    <div class="cartoon-glass-jar__label-plate">
                      <span class="cartoon-glass-jar__icon">${theme.icon}</span>
                      <span class="cartoon-glass-jar__title">${escapeHtml(bucket)}</span>
                      <span class="cartoon-glass-jar__count">${itemsInJar.length}</span>
                    </div>

                    <div class="cartoon-glass-jar__liquid" style="height: ${fillPercent}%;">
                      <div class="cartoon-glass-jar__bubbles">🫧</div>
                    </div>

                    <div class="cartoon-glass-jar__contents">
                      ${
                        itemsInJar.length === 0
                          ? `<div class="cartoon-glass-jar__empty-hint">Thả hoặc Bấm để bỏ vào hũ này</div>`
                          : itemsInJar
                              .map(
                                (it) => `
                                <span class="jar-stored-pill" title="${escapeHtml(it.secondary_label)}">
                                  ${escapeHtml(it.visual.fallback_emoji_or_badge)} ${escapeHtml(it.primary_label)}
                                </span>
                              `
                              )
                              .join('')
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

    // Bind token clicks & dragstart
    container.querySelectorAll<HTMLElement>('.tactile-jar-token').forEach((tokenEl) => {
      tokenEl.addEventListener('click', () => {
        const id = tokenEl.dataset.itemId || null;
        activeItemId = id;
        soundEngine.playCardFlip();
        render();
      });

      tokenEl.addEventListener('dragstart', (e: DragEvent) => {
        const id = tokenEl.dataset.itemId || '';
        activeItemId = id;
        e.dataTransfer?.setData('text/plain', id);
        tokenEl.classList.add('is-dragging');
      });

      tokenEl.addEventListener('dragend', () => {
        tokenEl.classList.remove('is-dragging');
      });
    });

    // Bind jar clicks & drop zones
    container.querySelectorAll<HTMLElement>('.cartoon-glass-jar').forEach((jarEl) => {
      const bucketName = jarEl.dataset.bucket || '';

      jarEl.addEventListener('click', () => {
        const targetItem = activeItemId || remainingItems[0]?.id;
        if (targetItem && bucketName) {
          attemptSortItemIntoJar(targetItem, bucketName);
        }
      });

      jarEl.addEventListener('dragover', (e: DragEvent) => {
        e.preventDefault();
        jarEl.classList.add('is-dragover');
      });

      jarEl.addEventListener('dragleave', () => {
        jarEl.classList.remove('is-dragover');
      });

      jarEl.addEventListener('drop', (e: DragEvent) => {
        e.preventDefault();
        jarEl.classList.remove('is-dragover');
        const droppedId = e.dataTransfer?.getData('text/plain') || activeItemId;
        if (droppedId && bucketName) {
          attemptSortItemIntoJar(droppedId, bucketName);
        }
      });
    });

    const restartFn = () => {
      soundEngine.playPop();
      initGame();
      render();
    };
    container.querySelector('#btn-jars-restart')?.addEventListener('click', restartFn);
    container.querySelector('#btn-jars-play-again')?.addEventListener('click', restartFn);
  }

  initGame();
  render();

  return () => {};
}
