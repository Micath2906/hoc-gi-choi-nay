import { ImageGenConfig, LessonItem, VisualMode } from '../types/schema';
import { renderCartoonItemVisual } from './cartoonArtEngine';

const STORAGE_KEY_IMG_CONFIG = 'hgcn_image_gen_config_v1';

export function getImageGenConfig(): ImageGenConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_IMG_CONFIG);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore
  }
  return {
    provider: 'offline_svg',
    enabled: false,
    apiKey: '',
    endpointUrl: 'https://image.pollinations.ai/prompt/'
  };
}

export function saveImageGenConfig(cfg: ImageGenConfig): void {
  localStorage.setItem(STORAGE_KEY_IMG_CONFIG, JSON.stringify(cfg));
}

export function getGeneratedImageUrl(item: LessonItem, config?: ImageGenConfig): string | null {
  if (item.visual.image_url) {
    return item.visual.image_url;
  }
  const activeConfig = config || getImageGenConfig();
  if (!activeConfig.enabled || activeConfig.provider === 'offline_svg') {
    return null;
  }
  const cleanPrompt = encodeURIComponent(
    `${item.visual.prompt || item.primary_label}, 2d tactile editorial illustration, warm paper background, dark espresso ink outline, educational game asset`
  );
  if (activeConfig.provider === 'pollinations') {
    return `https://image.pollinations.ai/prompt/${cleanPrompt}?width=280&height=200&nologo=true&seed=${encodeURIComponent(item.id)}`;
  }
  if (activeConfig.provider === 'custom_endpoint' && activeConfig.endpointUrl) {
    const sep = activeConfig.endpointUrl.includes('?') ? '&' : '?';
    return `${activeConfig.endpointUrl}${sep}prompt=${cleanPrompt}`;
  }
  return null;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Strips any parenthetical leak of primaryLabel from secondary_label
 * and masks any direct occurrence of primaryLabel so clues never give away the answer.
 */
export function cleanMeaningText(secondaryLabel: string, primaryLabel: string): string {
  let result = String(secondaryLabel || '').trim();
  const target = String(primaryLabel || '').trim();
  if (!target) return result;

  // Remove parenthetical expressions (...) that contain the target or words of the target
  result = result.replace(/\s*\(([^)]*)\)/g, (fullMatch, inner: string) => {
    const lowerInner = inner.toLowerCase();
    const lowerTarget = target.toLowerCase();
    if (lowerInner.includes(lowerTarget)) {
      return '';
    }
    const targetWords = lowerTarget.split(/\s+/).filter((w) => w.length >= 3);
    if (targetWords.some((w) => lowerInner.includes(w))) {
      return '';
    }
    return fullMatch;
  });

  // Mask direct occurrence of primaryLabel if still present
  const directRegex = new RegExp(escapeRegExp(target), 'gi');
  result = result.replace(directRegex, '___');

  return result.trim() || secondaryLabel;
}

/**
 * Masks the target primary_label (and its inflected/component words) inside an example sentence or hint
 * so showing the context clue never reveals the answer upfront.
 */
export function maskAnswerInClue(clueText: string, primaryLabel: string): string {
  let result = String(clueText || '').trim();
  const target = String(primaryLabel || '').trim();
  if (!target || !result) return result;

  // 1. Replace full primary_label match
  const fullRegex = new RegExp(escapeRegExp(target), 'gi');
  result = result.replace(fullRegex, '_______');

  // 2. If primary_label is multi-word or has morphological variations in quotes, mask component words (len >= 3)
  const words = target
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
    .filter((w) => w.length >= 3);

  words.forEach((word) => {
    const wordRegex = new RegExp(`\\b${escapeRegExp(word)}(?:s|es|ed|ing)?\\b`, 'gi');
    result = result.replace(wordRegex, '_____');
  });

  return result;
}

export function renderItemVisualHTML(item: LessonItem, compact = false, subject = 'english'): string {
  const mode = item.visual.mode;

  const modeClass =
    mode === 'formula_card'
      ? 'visual-card--formula'
      : mode === 'math_visual'
      ? 'visual-card--math'
      : 'visual-card--cartoon';

  if (compact) {
    return `
      <div class="tactile-visual-badge ${modeClass} tactile-visual-badge--art">
        ${renderCartoonItemVisual(item, subject)}
      </div>
    `;
  }

  return `
    <div class="tactile-visual-card ${modeClass}" data-mode="${mode}">
      <div class="tactile-visual-card__stage">
        <div class="tactile-visual-card__fallback">
          ${renderCartoonItemVisual(item, subject)}
        </div>
      </div>
    </div>
  `;
}

export function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
