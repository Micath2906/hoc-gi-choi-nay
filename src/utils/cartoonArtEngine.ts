import { LessonItem, VisualMode } from '../types/schema';
import { buildItemVisualPrompt, STYLE_VERSION } from './promptBuilder';
import { renderCartoonScene } from './cartoonSceneRenderer';
import { getCachedOnlineImage } from './onlineImageFetcher';

const IMG_CACHE_KEY = 'hgcn_cartoon_img_cache_v2';

export function buildUnifiedCartoonPrompt(
  primaryLabel: string,
  secondaryLabel: string,
  customScene?: string,
  subject = 'english'
): string {
  return buildItemVisualPrompt(
    { primary_label: primaryLabel, secondary_label: secondaryLabel },
    { subject, grade_or_age: '' },
    customScene
  );
}

export function buildDeterministicCacheKey(subject: string, primaryLabel: string): string {
  const normSubj = String(subject || 'english').trim().toLowerCase();
  const normLabel = String(primaryLabel || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return `${normSubj}::${normLabel}::${STYLE_VERSION}`;
}

export function getCachedCartoonImage(primaryLabel: string, subject = 'english'): string | null {
  try {
    const raw = localStorage.getItem(IMG_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, string>;
    return map[buildDeterministicCacheKey(subject, primaryLabel)] || null;
  } catch {
    return null;
  }
}

export function setCachedCartoonImage(primaryLabel: string, url: string, subject = 'english'): void {
  try {
    const raw = localStorage.getItem(IMG_CACHE_KEY);
    const map: Record<string, string> = raw ? JSON.parse(raw) : {};
    map[buildDeterministicCacheKey(subject, primaryLabel)] = url;
    localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function generateSeededCartoonUrl(prompt: string): string {
  const seed = Math.floor(Math.random() * 999999) + 1;
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=440&height=275&nologo=true&seed=${seed}`;
}

/**
 * Maps unit IDs or keywords to our generated high-craft 2D cartoon PNG illustrations in /assets/cartoon/
 */
export function getTopicBannerIllustrationUrl(unitIdOrText: string): string | null {
  const key = (unitIdOrText || '').toLowerCase();
  if (key.includes('eng_g4_u1') || key.includes('my friends') || key.includes('countries')) {
    return './assets/cartoon/world_friends.png';
  }
  if (key.includes('eng_g4_u2') || key.includes('eng_g4_u14') || key.includes('time') || key.includes('routine') || key.includes('daily')) {
    return './assets/cartoon/daily_routines.png';
  }
  if (key.includes('eng_g4_u6') || key.includes('eng_g4_u7') || key.includes('school') || key.includes('timetable')) {
    return './assets/cartoon/school_facilities.png';
  }
  if (key.includes('eng_g4_u19') || key.includes('animal') || key.includes('zoo')) {
    return './assets/cartoon/animals_zoo.png';
  }
  if (key.includes('eng_g4_u10') || key.includes('eng_g4_u20') || key.includes('camp') || key.includes('holiday')) {
    return './assets/cartoon/summer_camp.png';
  }
  if (key.includes('eng_g4_u11') || key.includes('eng_g4_u17') || key.includes('eng_g4_u18') || key.includes('city') || key.includes('shopping') || key.includes('street')) {
    return './assets/cartoon/city_traffic.png';
  }
  if (key.includes('vie_g') || key.includes('tiếng việt') || key.includes('ngữ văn') || key.includes('truyện') || key.includes('nhân hóa') || key.includes('danh từ')) {
    return './assets/cartoon/literature_vn.jpg';
  }
  if (key.includes('math_g') || key.includes('toán') || key.includes('hình') || key.includes('phân số')) {
    return './assets/cartoon/math_geometry.jpg';
  }
  if (key.includes('chem_g') || key.includes('khoa học') || key.includes('khtn') || key.includes('nước') || key.includes('không khí')) {
    return './assets/cartoon/science_lab.jpg';
  }
  if (key.includes('sports') || key.includes('thể thao')) {
    return './assets/cartoon/sports_day.jpg';
  }
  if (key.includes('weather') || key.includes('thời tiết')) {
    return './assets/cartoon/weather_seasons.jpg';
  }
  return null;
}

/**
 * Rich 2D Tactile Cartoon Vector Scene Renderer.
 * Draws bespoke, multi-layered storybook vector illustrations with espresso ink outlines (#231912)
 * based on the item's keyword, meaning, or category so every card has a vivid cartoon picture.
 */
export function renderBespokeCartoonSceneSVG(
  primaryLabel: string,
  secondaryLabel: string,
  badge: string,
  mode: VisualMode = 'ai_cartoon'
): string {
  const key = `${primaryLabel} ${secondaryLabel}`.toLowerCase();

  // 0. BRITAIN / JAPAN / MALAYSIA / PERSONALITY TRAITS
  if (key.includes('britain') || key.includes('nước anh')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#EBF5F7" stroke="#231912" stroke-width="2.5"/>
        <rect x="44" y="28" width="32" height="84" fill="#E9C46A" stroke="#231912" stroke-width="2.5"/>
        <path d="M40 28L60 10L80 28H40Z" fill="#52796F" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="60" cy="48" r="11" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <line x1="60" y1="48" x2="60" y2="41" stroke="#231912" stroke-width="2" stroke-linecap="round"/>
        <line x1="60" y1="48" x2="66" y2="48" stroke="#D9532F" stroke-width="2" stroke-linecap="round"/>
        <rect x="96" y="64" width="84" height="42" rx="8" fill="#E63946" stroke="#231912" stroke-width="2.5"/>
        <rect x="104" y="70" width="20" height="12" rx="2" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="128" y="70" width="20" height="12" rx="2" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="152" y="70" width="20" height="12" rx="2" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <circle cx="114" cy="108" r="9" fill="#231912"/>
        <circle cx="162" cy="108" r="9" fill="#231912"/>
      </svg>
    `;
  }

  if (key.includes('japan') || key.includes('nhật bản')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF0F3" stroke="#231912" stroke-width="2.5"/>
        <circle cx="170" cy="34" r="16" fill="#E63946" stroke="#231912" stroke-width="2"/>
        <path d="M24 114L94 38L164 114H24Z" fill="#72C3DC" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M94 38L74 60L86 65L94 56L102 65L114 60L94 38Z" fill="#FFFDF7" stroke="#231912" stroke-width="2" stroke-linejoin="round"/>
        <rect x="142" y="72" width="8" height="42" fill="#E63946" stroke="#231912" stroke-width="2"/>
        <rect x="174" y="72" width="8" height="42" fill="#E63946" stroke="#231912" stroke-width="2"/>
        <rect x="132" y="66" width="60" height="8" rx="3" fill="#E63946" stroke="#231912" stroke-width="2"/>
        <circle cx="42" cy="54" r="14" fill="#FFB3C6" stroke="#231912" stroke-width="2"/>
        <circle cx="56" cy="46" r="10" fill="#FFC2D1" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  if (key.includes('malaysia') || key.includes('ma-lai-xi-a')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E8F7FA" stroke="#231912" stroke-width="2.5"/>
        <rect x="74" y="32" width="22" height="82" rx="4" fill="#95D5B2" stroke="#231912" stroke-width="2.5"/>
        <rect x="124" y="32" width="22" height="82" rx="4" fill="#95D5B2" stroke="#231912" stroke-width="2.5"/>
        <path d="M85 12L74 32H96L85 12Z" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <path d="M135 12L124 32H146L135 12Z" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <rect x="96" y="62" width="28" height="10" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <circle cx="40" cy="86" r="16" fill="#52B788" stroke="#231912" stroke-width="2"/>
        <circle cx="180" cy="86" r="16" fill="#52B788" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 1. MOUNTAINS / HIGHLANDS
  if (key.includes('mountain') || key.includes('vùng núi')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E3F4F4" stroke="#231912" stroke-width="2.5"/>
        <circle cx="176" cy="32" r="16" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <path d="M18 118L72 42L126 118H18Z" fill="#74C69D" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M72 42L56 64L66 68L72 58L80 68L88 64L72 42Z" fill="#FFFDF7" stroke="#231912" stroke-width="2" stroke-linejoin="round"/>
        <path d="M88 118L146 32L204 118H88Z" fill="#52B788" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M146 32L128 58L139 63L146 52L154 63L164 58L146 32Z" fill="#FFFDF7" stroke="#231912" stroke-width="2" stroke-linejoin="round"/>
        <rect x="10" y="112" width="200" height="12" rx="4" fill="#95D5B2" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 2. VILLAGE / COUNTRYSIDE / FARM
  if (key.includes('village') || key.includes('countryside') || key.includes('farm') || key.includes('làng')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF8E7" stroke="#231912" stroke-width="2.5"/>
        <circle cx="40" cy="30" r="14" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <path d="M10 116C45 88 95 88 140 116" fill="#95D5B2" stroke="#231912" stroke-width="2"/>
        <path d="M100 116C140 84 185 84 210 116" fill="#74C69D" stroke="#231912" stroke-width="2"/>
        <rect x="82" y="64" width="56" height="44" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
        <path d="M72 66L110 34L148 66H72Z" fill="#E76F51" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="102" y="82" width="16" height="26" rx="3" fill="#F4A261" stroke="#231912" stroke-width="2"/>
        <circle cx="172" cy="72" r="18" fill="#52B788" stroke="#231912" stroke-width="2.5"/>
        <rect x="168" y="88" width="8" height="20" fill="#99582A" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 3a. TOWN (quiet small town street with shops & bicycle)
  if (key.includes('town') || key.includes('thị trấn')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF8E7" stroke="#231912" stroke-width="2.5"/>
        <rect x="24" y="54" width="52" height="58" fill="#F4A261" stroke="#231912" stroke-width="2.5"/>
        <path d="M20 54L50 32L80 54H20Z" fill="#E76F51" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="86" y="46" width="56" height="66" fill="#95D5B2" stroke="#231912" stroke-width="2.5"/>
        <rect x="96" y="58" width="14" height="14" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="118" y="58" width="14" height="14" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="105" y="84" width="18" height="28" fill="#FFF3C4" stroke="#231912" stroke-width="2"/>
        <circle cx="176" cy="70" r="20" fill="#52B788" stroke="#231912" stroke-width="2.5"/>
        <rect x="172" y="88" width="8" height="24" fill="#99582A" stroke="#231912" stroke-width="2"/>
        <rect x="12" y="110" width="196" height="10" rx="4" fill="#E6CCB2" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 3b. BUILDING (single tall school building with clock & courtyard)
  if (key.includes('building') || key.includes('tòa nhà')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E8F7FA" stroke="#231912" stroke-width="2.5"/>
        <rect x="54" y="24" width="112" height="88" rx="6" fill="#F4B942" stroke="#231912" stroke-width="2.5"/>
        <circle cx="110" cy="40" r="10" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <line x1="110" y1="40" x2="110" y2="34" stroke="#231912" stroke-width="2" stroke-linecap="round"/>
        <line x1="110" y1="40" x2="115" y2="40" stroke="#D9532F" stroke-width="2" stroke-linecap="round"/>
        <rect x="66" y="56" width="16" height="16" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="102" y="56" width="16" height="16" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="138" y="56" width="16" height="16" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="98" y="84" width="24" height="28" fill="#E76F51" stroke="#231912" stroke-width="2"/>
        <rect x="12" y="110" width="196" height="10" rx="4" fill="#95D5B2" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 3c. CITY / STREET / ROAD / FLAT / OFFICE
  if (
    key.includes('city') ||
    key.includes('street') ||
    key.includes('road') ||
    key.includes('flat') ||
    key.includes('office')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#EBF5F7" stroke="#231912" stroke-width="2.5"/>
        <rect x="34" y="44" width="44" height="68" fill="#F4B942" stroke="#231912" stroke-width="2.5"/>
        <rect x="82" y="24" width="54" height="88" fill="#72C3DC" stroke="#231912" stroke-width="2.5"/>
        <rect x="140" y="52" width="44" height="60" fill="#F28482" stroke="#231912" stroke-width="2.5"/>
        <rect x="44" y="54" width="10" height="10" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="60" y="54" width="10" height="10" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="44" y="72" width="10" height="10" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="60" y="72" width="10" height="10" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="94" y="36" width="12" height="12" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="114" y="36" width="12" height="12" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="94" y="56" width="12" height="12" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="114" y="56" width="12" height="12" fill="#FFFDF7" stroke="#231912" stroke-width="1.5"/>
        <rect x="102" y="88" width="16" height="24" fill="#FFF3C4" stroke="#231912" stroke-width="2"/>
        <rect x="16" y="110" width="188" height="10" rx="4" fill="#D6CEBF" stroke="#231912" stroke-width="2"/>
      </svg>
    `;
  }

  // 4. CLOCK / TIME / GET UP / O'CLOCK / FIFTEEN / THIRTY / FORTY-FIVE
  if (
    key.includes('get up') ||
    key.includes('time') ||
    key.includes("o'clock") ||
    key.includes('o’clock') ||
    key.includes('fifteen') ||
    key.includes('thirty') ||
    key.includes('forty-five') ||
    key.includes('morning') ||
    key.includes('noon')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF8E7" stroke="#231912" stroke-width="2.5"/>
        <path d="M58 34L74 20" stroke="#231912" stroke-width="3" stroke-linecap="round"/>
        <path d="M162 34L146 20" stroke="#231912" stroke-width="3" stroke-linecap="round"/>
        <circle cx="64" cy="26" r="12" fill="#E76F51" stroke="#231912" stroke-width="2.5"/>
        <circle cx="156" cy="26" r="12" fill="#E76F51" stroke="#231912" stroke-width="2.5"/>
        <circle cx="110" cy="68" r="42" fill="#F4B942" stroke="#231912" stroke-width="3"/>
        <circle cx="110" cy="68" r="33" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
        <line x1="110" y1="68" x2="110" y2="44" stroke="#1F7A8C" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="110" y1="68" x2="128" y2="68" stroke="#D9532F" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="110" cy="68" r="4" fill="#231912"/>
        <path d="M84 106L74 118M136 106L146 118" stroke="#231912" stroke-width="3.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  // 5. WASH FACE / BRUSH TEETH / WASH CLOTHES / WASH DISHES / CLEAN
  if (key.includes('wash') || key.includes('brush') || key.includes('clean') || key.includes('water')) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E8F7FA" stroke="#231912" stroke-width="2.5"/>
        <circle cx="64" cy="52" r="18" fill="#72C3DC" fill-opacity="0.45" stroke="#231912" stroke-width="2"/>
        <circle cx="152" cy="44" r="14" fill="#72C3DC" fill-opacity="0.45" stroke="#231912" stroke-width="2"/>
        <circle cx="136" cy="84" r="22" fill="#72C3DC" fill-opacity="0.35" stroke="#231912" stroke-width="2"/>
        <circle cx="88" cy="88" r="12" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <rect x="52" y="60" width="116" height="14" rx="7" fill="#E76F51" stroke="#231912" stroke-width="2.5"/>
        <rect x="134" y="44" width="28" height="16" rx="4" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
        <text x="110" y="112" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">${badge}</text>
      </svg>
    `;
  }

  // 6. FOOD / BREAKFAST / LUNCH / DINNER / COOK / CHIPS / GRAPES / JAM / LEMONADE / BAKERY
  if (
    key.includes('breakfast') ||
    key.includes('lunch') ||
    key.includes('dinner') ||
    key.includes('cook') ||
    key.includes('chips') ||
    key.includes('grapes') ||
    key.includes('jam') ||
    key.includes('lemonade') ||
    key.includes('bakery') ||
    key.includes('food') ||
    key.includes('meal')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF5E4" stroke="#231912" stroke-width="2.5"/>
        <ellipse cx="110" cy="80" rx="64" ry="30" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
        <ellipse cx="110" cy="80" rx="48" ry="20" fill="#FFF3C4" stroke="#231912" stroke-width="1.75"/>
        <circle cx="96" cy="76" r="14" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <circle cx="96" cy="76" r="7" fill="#F4A261" stroke="#231912" stroke-width="1.5"/>
        <rect x="118" y="64" width="24" height="22" rx="5" fill="#E76F51" stroke="#231912" stroke-width="2"/>
        <text x="110" y="42" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="26">${badge}</text>
      </svg>
    `;
  }

  // 7. BOOKS / LIBRARY / BOOKSHOP / STUDY / HOMEWORK / SUBJECTS
  if (
    key.includes('book') ||
    key.includes('library') ||
    key.includes('study') ||
    key.includes('homework') ||
    key.includes('subject') ||
    key.includes('timetable') ||
    key.includes('english') ||
    key.includes('vietnamese') ||
    key.includes('story')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF8EC" stroke="#231912" stroke-width="2.5"/>
        <path d="M46 36C68 32 92 36 110 44V102C92 94 68 90 46 94V36Z" fill="#FFFDF7" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M174 36C152 32 128 36 110 44V102C128 94 152 90 174 94V36Z" fill="#FFF3C4" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="60" y1="54" x2="96" y2="56" stroke="#231912" stroke-width="2" stroke-linecap="round"/>
        <line x1="60" y1="68" x2="96" y2="70" stroke="#231912" stroke-width="2" stroke-linecap="round"/>
        <text x="142" y="76" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="24">${badge}</text>
      </svg>
    `;
  }

  // 8. ANIMALS / ZOO (GIRAFFE, LION, HIPPO, PEACOCK, CROCODILE)
  if (
    key.includes('giraffe') ||
    key.includes('lion') ||
    key.includes('hippo') ||
    key.includes('peacock') ||
    key.includes('crocodile') ||
    key.includes('gibbon') ||
    key.includes('zoo') ||
    key.includes('roar') ||
    key.includes('neck')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E9F7EF" stroke="#231912" stroke-width="2.5"/>
        <circle cx="180" cy="28" r="14" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <path d="M12 114C58 92 162 92 208 114" fill="#74C69D" stroke="#231912" stroke-width="2"/>
        <circle cx="110" cy="64" r="36" fill="#FFF3C4" stroke="#231912" stroke-width="2.5"/>
        <text x="110" y="76" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="38">${badge}</text>
      </svg>
    `;
  }

  // 9. SUMMER CAMP / TENT / CAMPFIRE / BEACH / WEATHER
  if (
    key.includes('tent') ||
    key.includes('campfire') ||
    key.includes('camp') ||
    key.includes('beach') ||
    key.includes('sunny') ||
    key.includes('rainy') ||
    key.includes('windy') ||
    key.includes('cloudy')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#E8F6F8" stroke="#231912" stroke-width="2.5"/>
        <circle cx="44" cy="34" r="16" fill="#F4B942" stroke="#231912" stroke-width="2.2"/>
        <path d="M58 108L110 38L162 108H58Z" fill="#F4A261" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M92 108L110 68L128 108H92Z" fill="#9A3412" stroke="#231912" stroke-width="2" stroke-linejoin="round"/>
        <text x="176" y="88" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="28">${badge}</text>
      </svg>
    `;
  }

  // 10. TRAFFIC / DIRECTIONS / SIGNS
  if (
    key.includes('stop') ||
    key.includes('turn left') ||
    key.includes('turn right') ||
    key.includes('go straight') ||
    key.includes('turn round') ||
    key.includes('traffic') ||
    key.includes('sign')
  ) {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#F3F7F9" stroke="#231912" stroke-width="2.5"/>
        <rect x="104" y="72" width="12" height="46" fill="#9E9382" stroke="#231912" stroke-width="2"/>
        <circle cx="110" cy="52" r="32" fill="#72C3DC" stroke="#231912" stroke-width="2.5"/>
        <circle cx="110" cy="52" r="25" fill="#FFFDF7" stroke="#231912" stroke-width="2"/>
        <text x="110" y="62" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="28">${badge}</text>
      </svg>
    `;
  }

  // 11. SCIENCE / CHEMISTRY FORMULA CARD
  if (mode === 'formula_card') {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#EBF7F8" stroke="#231912" stroke-width="2.5"/>
        <circle cx="44" cy="36" r="14" fill="#95D5B2" stroke="#231912" stroke-width="2"/>
        <circle cx="176" cy="88" r="18" fill="#F4A261" stroke="#231912" stroke-width="2"/>
        <path d="M90 24H130M100 24V48L78 90C75 96 79 104 86 104H134C141 104 145 96 142 90L120 48V24" fill="#FFFDF7" stroke="#231912" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M83 80C92 76 105 84 114 80C123 76 131 81 137 80L141 90C143 95 139 101 134 101H86C81 101 77 95 79 90L83 80Z" fill="#72C3DC"/>
        <text x="110" y="76" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">${badge}</text>
      </svg>
    `;
  }

  // 12. MATH VISUAL SCENE
  if (mode === 'math_visual') {
    return `
      <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
        <path d="M30 24V104H190" stroke="#231912" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M30 104L96 38L162 104" stroke="#D9532F" stroke-width="2.5" stroke-linejoin="round" fill="rgba(244, 185, 66, 0.25)"/>
        <circle cx="96" cy="38" r="5" fill="#F4B942" stroke="#231912" stroke-width="2"/>
        <circle cx="162" cy="104" r="5" fill="#52B788" stroke="#231912" stroke-width="2"/>
        <text x="110" y="78" text-anchor="middle" fill="#231912" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22">${badge}</text>
      </svg>
    `;
  }

  // 13. DEFAULT COLORFUL STORYBOOK ILLUSTRATION STAGE (no raw OS emoji)
  return `
    <svg class="bespoke-svg-scene" viewBox="0 0 220 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="214" height="124" rx="14" fill="#FFF8E7" stroke="#231912" stroke-width="2.5"/>
      <path d="M12 112C54 90 166 90 208 112" fill="#95D5B2" stroke="#231912" stroke-width="2"/>
      <circle cx="42" cy="32" r="11" fill="#F4B942" stroke="#231912" stroke-width="2"/>
      <rect x="66" y="24" width="88" height="72" rx="14" fill="#FFFDF7" stroke="#231912" stroke-width="2.5"/>
      <circle cx="110" cy="60" r="22" fill="#F4B942" stroke="#231912" stroke-width="2"/>
      <path d="M102 60L108 66L120 53" stroke="#231912" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

const PINTEREST_IMG_MAP: [string, string][] = [
  ['lemonade', './assets/pinterest/lemonade.png'],
  ['chips', './assets/pinterest/chips.png'],
  ['jam', './assets/pinterest/jam.png'],
  ['bookshop', './assets/pinterest/bookshop.png'],
  ['clothes shop', './assets/pinterest/clothes_shop.png'],
  ['shopping centre', './assets/pinterest/shopping_centre.png'],
  ['bakery', './assets/pinterest/bakery.png'],
  ['gift shop', './assets/pinterest/gift_shop.png'],
  ['toy shop', './assets/pinterest/toy_shop.png'],
  ['shoe shop', './assets/pinterest/shoe_shop.png'],
  ['wash the clothes', './assets/pinterest/wash_clothes.png'],
  ['clean the floor', './assets/pinterest/clean_floor.png'],
  ['go to bed', './assets/pinterest/go_to_bed.png'],
  ['get up', './assets/pinterest/get_up.png'],
  ['brush my teeth', './assets/pinterest/brush_teeth.png'],
  ['go to school', './assets/pinterest/go_to_school.png'],
  ['take a photo', './assets/pinterest/take_photo.png'],
  ['play the guitar', './assets/pinterest/play_guitar.png'],
  ['water the plants', './assets/pinterest/water_plants.png'],
  ['have breakfast', './assets/pinterest/have_breakfast.png'],
  ['have lunch', './assets/pinterest/have_lunch.png'],
  ['have dinner', './assets/pinterest/have_dinner.png'],
  ['cook', './assets/pinterest/cook.png']
];

export function getItemCartoonImageUrl(item: LessonItem): string | null {
  const key = `${item.primary_label} ${item.secondary_label}`.toLowerCase();
  const pinMatch = PINTEREST_IMG_MAP.find(([kw]) => key.includes(kw));
  if (pinMatch) return pinMatch[1];

  if (key.includes('viet nam') || key.includes('việt nam')) return './assets/cartoon/vietnam.jpg';
  if (key.includes('america') || key.includes('nước mỹ')) return './assets/cartoon/america.jpg';
  if (key.includes('australia') || key.includes('nước úc')) return './assets/cartoon/australia.jpg';
  if (key.includes('singapore') || key.includes('xin-ga-po')) return './assets/cartoon/singapore.jpg';
  if (key.includes('thailand') || key.includes('thái lan')) return './assets/cartoon/thailand.jpg';
  if (key.includes('friendly') || key.includes('thân thiện')) return './assets/cartoon/friendly.jpg';
  return null;
}

export function getVisualSourceLabel(item: LessonItem): string {
  const st = item.visual.source_type;
  if (st === 'uploaded') return '📎 Tự thêm';
  if (st === 'searched_external') return `🔍 ${item.visual.source_label || 'Tự tìm'}`;
  if (st === 'searched' || item.visual.svg_scene_id) return '🔍 Tự tìm';
  if (st === 'generated') return '✨ Tự sinh';
  if (st === 'svg_fallback') return '🎨 SVG';
  if (item.visual.image_url) return '📎 Tự thêm';
  if (getItemCartoonImageUrl(item)) return '🎨 SVG';
  return '🎨 SVG';
}

export function renderCartoonItemVisual(item: LessonItem, subject = 'english'): string {
  const st = item.visual.source_type;
  const customUrl = item.visual.image_url?.trim();

  // If user explicitly forced SVG fallback or picked a curated SVG scene (without an external image_url), render SVG directly
  if (
    st === 'svg_fallback' ||
    item.visual.custom_svg ||
    (st === 'searched' && !customUrl) ||
    (item.visual.svg_scene_id && !customUrl)
  ) {
    return `
      <div class="cartoon-img-viewport">
        ${renderCartoonScene(item, { subject })}
      </div>
    `;
  }

  const curatedLocal = getItemCartoonImageUrl(item);
  const onlineCached = getCachedOnlineImage(item.primary_label);
  const cachedUrl = getCachedCartoonImage(item.primary_label, subject);
  const imgUrl = customUrl || curatedLocal || onlineCached || cachedUrl;
  if (imgUrl) {
    const fallbackSvg = renderCartoonScene(item, { subject }).replace(/"/g, '&quot;');
    return `
      <div class="cartoon-img-viewport is-loading" data-img-viewport="${item.id}">
        <img
          class="cartoon-asset-img"
          src="${imgUrl}"
          alt="${item.primary_label}"
          loading="lazy"
          onload="this.parentElement.classList.remove('is-loading'); this.classList.add('is-loaded');"
          onerror="this.parentElement.classList.remove('is-loading'); this.parentElement.innerHTML='${fallbackSvg}';"
        />
      </div>
    `;
  }
  return `
    <div class="cartoon-img-viewport" data-auto-fetch-item="${item.id}">
      ${renderCartoonScene(item, { subject })}
    </div>
  `;
}
