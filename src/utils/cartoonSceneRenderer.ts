import { LessonItem, LessonMeta } from '../types/schema';

const S = 'stroke="#3B281E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

function wrapSvg(inner: string): string {
  return `<svg class="bespoke-svg-scene" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

// ============================================================================
// TIER 1: EXACT CURATED 2D STORYBOOK SVG SCENES (320x200 FULL-BLEED)
// ============================================================================

function sceneMountains(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#CDEEF6"/>
    <!-- Sun & Rays -->
    <circle cx="52" cy="40" r="20" fill="#FFD166" ${S}/>
    <circle cx="52" cy="40" r="27" stroke="#FFD166" stroke-width="2" stroke-dasharray="5 6"/>
    <!-- Fluffy Clouds -->
    <path d="M188 42C188 34 196 28 204 30C208 22 220 22 226 29C234 28 242 35 240 44H188V42Z" fill="#FFFDF7" ${S}/>
    <path d="M96 32C96 26 102 22 108 24C112 18 122 18 126 24C132 23 138 28 136 34H96V32Z" fill="#FFFDF7" ${S}/>
    <!-- Distant Pale Peaks -->
    <path d="M26 168L92 78L158 168H26Z" fill="#A3D9B1" ${S}/>
    <!-- Left Peak + Snow Cap -->
    <path d="M-12 172L68 58L148 172H-12Z" fill="#74C69D" ${S}/>
    <path d="M68 58L44 92L58 98L68 84L78 98L92 92L68 58Z" fill="#FFFDF7" ${S}/>
    <!-- Center Tall Peak + Snow Cap -->
    <path d="M94 172L188 36L282 172H94Z" fill="#52B788" ${S}/>
    <path d="M188 36L158 78L174 86L188 70L202 86L218 78L188 36Z" fill="#FFFDF7" ${S}/>
    <!-- Right Peak -->
    <path d="M214 172L280 76L336 172H214Z" fill="#40916C" ${S}/>
    <!-- Foreground Meadow & Winding Trail -->
    <rect x="0" y="162" width="320" height="38" fill="#95D5B2" ${S}/>
    <path d="M142 200C148 180 176 176 190 162H212C198 180 176 184 170 200H142Z" fill="#E6CCB2" ${S}/>
    <!-- Layered Pine Trees -->
    <path d="M26 164L42 122L58 164H26Z" fill="#2D6A4F" ${S}/>
    <path d="M30 144L42 114L54 144H30Z" fill="#40916C" ${S}/>
    <path d="M262 164L278 118L294 164H262Z" fill="#2D6A4F" ${S}/>
    <path d="M266 142L278 110L290 142H266Z" fill="#40916C" ${S}/>
  `);
}

function sceneVillage(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF5D6"/>
    <circle cx="272" cy="40" r="18" fill="#FFD166" ${S}/>
    <path d="M0 132C80 116 240 116 320 132V200H0V132Z" fill="#95D5B2" ${S}/>
    <path d="M108 200C124 166 146 150 164 130H186C174 152 158 170 150 200H108Z" fill="#DDB892" ${S}/>
    <!-- Cottage 1 -->
    <rect x="34" y="96" width="76" height="54" fill="#FFFDF7" ${S}/>
    <path d="M24 98L72 58L120 98H24Z" fill="#E76F51" ${S}/>
    <rect x="60" y="118" width="22" height="32" fill="#99582A" ${S}/>
    <!-- Haystack -->
    <path d="M212 148C212 126 248 126 248 148H212Z" fill="#F4B942" ${S}/>
    <!-- Fence -->
    <path d="M120 144H206M132 132V156M156 132V156M180 132V156M202 132V156" stroke="#3B281E" stroke-width="3" stroke-linecap="round"/>
    <!-- Leafy tree -->
    <rect x="268" y="114" width="12" height="38" fill="#99582A" ${S}/>
    <circle cx="274" cy="96" r="24" fill="#52B788" ${S}/>
  `);
}

function sceneTown(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#EBF5F7"/>
    <!-- Shop 1 (2-story brick) -->
    <rect x="20" y="62" width="92" height="96" fill="#F4A261" ${S}/>
    <rect x="34" y="74" width="22" height="22" fill="#FFFDF7" ${S}/>
    <rect x="74" y="74" width="22" height="22" fill="#FFFDF7" ${S}/>
    <path d="M14 108H118L112 122H20L14 108Z" fill="#E63946" ${S}/>
    <rect x="52" y="122" width="26" height="36" fill="#FFF3C4" ${S}/>
    <!-- Shop 2 -->
    <rect x="122" y="78" width="84" height="80" fill="#95D5B2" ${S}/>
    <rect x="136" y="90" width="22" height="20" fill="#FFFDF7" ${S}/>
    <rect x="170" y="90" width="22" height="20" fill="#FFFDF7" ${S}/>
    <rect x="150" y="122" width="28" height="36" fill="#FFFDF7" ${S}/>
    <!-- Tree & Bicycle -->
    <rect x="264" y="112" width="12" height="46" fill="#99582A" ${S}/>
    <circle cx="270" cy="94" r="24" fill="#52B788" ${S}/>
    <circle cx="222" cy="148" r="12" stroke="#3B281E" stroke-width="3" fill="none"/>
    <circle cx="256" cy="148" r="12" stroke="#3B281E" stroke-width="3" fill="none"/>
    <path d="M222 148L238 134H252L256 148M238 134L234 124" ${S}/>
    <rect x="0" y="158" width="320" height="42" fill="#D6CEBF" ${S}/>
  `);
}

function sceneCity(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#D8EEF5"/>
    <circle cx="282" cy="34" r="16" fill="#FFD166" ${S}/>
    <!-- Skyscrapers -->
    <rect x="14" y="48" width="54" height="110" fill="#72C3DC" ${S}/>
    <rect x="76" y="18" width="66" height="140" fill="#4EA8DE" ${S}/>
    <rect x="104" y="8" width="10" height="10" fill="#3B281E"/>
    <rect x="150" y="38" width="58" height="120" fill="#F4B942" ${S}/>
    <rect x="216" y="28" width="62" height="130" fill="#F28482" ${S}/>
    <!-- Lit Windows -->
    <rect x="26" y="62" width="10" height="12" fill="#FFFDF7" ${S}/>
    <rect x="46" y="62" width="10" height="12" fill="#FFFDF7" ${S}/>
    <rect x="26" y="86" width="10" height="12" fill="#FFFDF7" ${S}/>
    <rect x="46" y="86" width="10" height="12" fill="#FFFDF7" ${S}/>
    <rect x="90" y="34" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="114" y="34" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="90" y="60" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="114" y="60" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="90" y="86" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="114" y="86" width="14" height="14" fill="#FFFDF7" ${S}/>
    <rect x="164" y="54" width="12" height="14" fill="#FFFDF7" ${S}/>
    <rect x="184" y="54" width="12" height="14" fill="#FFFDF7" ${S}/>
    <rect x="230" y="44" width="12" height="14" fill="#FFFDF7" ${S}/>
    <rect x="252" y="44" width="12" height="14" fill="#FFFDF7" ${S}/>
    <!-- Multi-lane Avenue & Crosswalk & Cars -->
    <rect x="0" y="156" width="320" height="44" fill="#6E675F" ${S}/>
    <path d="M18 178H54M84 178H120M150 178H186M216 178H252" stroke="#FFFDF7" stroke-width="3" stroke-dasharray="10 8"/>
    <rect x="228" y="144" width="60" height="24" rx="6" fill="#FFD166" ${S}/>
    <rect x="238" y="148" width="18" height="9" rx="2" fill="#FFFDF7" stroke="#3B281E" stroke-width="1.5"/>
    <circle cx="242" cy="170" r="7" fill="#3B281E"/>
    <circle cx="272" cy="170" r="7" fill="#3B281E"/>
    <rect x="34" y="146" width="50" height="22" rx="6" fill="#E76F51" ${S}/>
    <circle cx="46" cy="170" r="6" fill="#3B281E"/>
    <circle cx="72" cy="170" r="6" fill="#3B281E"/>
  `);
}

function sceneComputerRoom(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF3D6"/>
    <rect x="0" y="148" width="320" height="52" fill="#E6CCB2" ${S}/>
    <!-- Whiteboard -->
    <rect x="78" y="18" width="164" height="62" rx="6" fill="#FFFDF7" ${S}/>
    <line x1="98" y1="38" x2="176" y2="38" stroke="#72C3DC" stroke-width="4" stroke-linecap="round"/>
    <line x1="98" y1="54" x2="148" y2="54" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/>
    <!-- Desks & Monitors -->
    <rect x="26" y="122" width="124" height="14" rx="4" fill="#DDB892" ${S}/>
    <rect x="170" y="122" width="124" height="14" rx="4" fill="#DDB892" ${S}/>
    <rect x="44" y="84" width="52" height="34" rx="4" fill="#72C3DC" ${S}/>
    <rect x="50" y="90" width="40" height="22" fill="#FFFDF7" ${S}/>
    <rect x="190" y="84" width="52" height="34" rx="4" fill="#72C3DC" ${S}/>
    <rect x="196" y="90" width="40" height="22" fill="#FFFDF7" ${S}/>
    <!-- Swivel Chairs -->
    <rect x="54" y="142" width="34" height="18" rx="6" fill="#E76F51" ${S}/>
    <rect x="200" y="142" width="34" height="18" rx="6" fill="#52B788" ${S}/>
  `);
}

function sceneLibrary(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8EC"/>
    <!-- Bookshelf -->
    <rect x="24" y="16" width="144" height="148" rx="6" fill="#DDB892" ${S}/>
    <line x1="24" y1="66" x2="168" y2="66" ${S}/>
    <line x1="24" y1="116" x2="168" y2="116" ${S}/>
    <rect x="34" y="28" width="14" height="36" fill="#E76F51" ${S}/>
    <rect x="50" y="32" width="14" height="32" fill="#72C3DC" ${S}/>
    <rect x="66" y="26" width="14" height="38" fill="#52B788" ${S}/>
    <rect x="82" y="30" width="14" height="34" fill="#F4B942" ${S}/>
    <rect x="34" y="78" width="16" height="36" fill="#95D5B2" ${S}/>
    <rect x="52" y="82" width="16" height="32" fill="#F28482" ${S}/>
    <rect x="70" y="76" width="16" height="38" fill="#4EA8DE" ${S}/>
    <!-- Reading Table & Lamp -->
    <rect x="184" y="132" width="116" height="14" rx="4" fill="#B08968" ${S}/>
    <path d="M244 132V98M226 98H262L252 78H236L226 98Z" fill="#FFD166" ${S}/>
    <path d="M194 132L210 122L226 132H194Z" fill="#FFFDF7" ${S}/>
    <rect x="0" y="164" width="320" height="36" fill="#E6CCB2" ${S}/>
  `);
}

function scenePlayground(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#D8F3F8"/>
    <circle cx="48" cy="36" r="18" fill="#FFD166" ${S}/>
    <rect x="0" y="148" width="320" height="52" fill="#95D5B2" ${S}/>
    <!-- Slide -->
    <path d="M40 148V74H68L128 148H106L58 92V148H40Z" fill="#F4A261" ${S}/>
    <!-- Swing Set -->
    <path d="M162 148L186 58H254L278 148" ${S}/>
    <line x1="204" y1="58" x2="204" y2="124" ${S}/>
    <line x1="236" y1="58" x2="236" y2="124" ${S}/>
    <rect x="194" y="124" width="52" height="8" rx="3" fill="#E76F51" ${S}/>
    <!-- Seesaw -->
    <path d="M132 148L146 132L160 148H132Z" fill="#72C3DC" ${S}/>
    <line x1="108" y1="126" x2="184" y2="140" stroke="#3B281E" stroke-width="5" stroke-linecap="round"/>
  `);
}

function sceneGarden(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7EE"/>
    <!-- Wooden Fence -->
    <path d="M0 96H320M28 74V116M68 74V116M108 74V116M148 74V116M188 74V116M228 74V116M268 74V116" stroke="#B08968" stroke-width="6" stroke-linecap="round"/>
    <rect x="0" y="116" width="320" height="84" fill="#95D5B2" ${S}/>
    <!-- Stone Path -->
    <ellipse cx="160" cy="182" rx="34" ry="12" fill="#D6CEBF" ${S}/>
    <ellipse cx="160" cy="154" rx="26" ry="10" fill="#D6CEBF" ${S}/>
    <!-- Flowerbeds -->
    <circle cx="56" cy="142" r="14" fill="#F28482" ${S}/>
    <circle cx="56" cy="142" r="6" fill="#FFD166" ${S}/>
    <circle cx="96" cy="154" r="14" fill="#F4B942" ${S}/>
    <circle cx="96" cy="154" r="6" fill="#E76F51" ${S}/>
    <!-- Watering Can -->
    <rect x="226" y="128" width="44" height="32" rx="6" fill="#72C3DC" ${S}/>
    <path d="M226 144L202 128M270 132C284 132 284 154 270 154" ${S}/>
  `);
}

function sceneMusicRoom(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF3E0"/>
    <rect x="0" y="150" width="320" height="50" fill="#E6CCB2" ${S}/>
    <!-- Keyboard / Piano -->
    <rect x="28" y="96" width="118" height="56" rx="6" fill="#3B281E" ${S}/>
    <rect x="36" y="106" width="102" height="22" fill="#FFFDF7" ${S}/>
    <!-- Acoustic Guitar -->
    <ellipse cx="204" cy="126" rx="22" ry="26" fill="#F4A261" ${S}/>
    <rect x="200" y="64" width="8" height="44" fill="#99582A" ${S}/>
    <circle cx="204" cy="126" r="8" fill="#3B281E"/>
    <!-- Drum -->
    <rect x="246" y="106" width="48" height="44" rx="6" fill="#E76F51" ${S}/>
    <ellipse cx="270" cy="106" rx="24" ry="8" fill="#FFFDF7" ${S}/>
    <!-- Floating Vector Music Notes -->
    <circle cx="96" cy="48" r="7" fill="#72C3DC" ${S}/>
    <path d="M103 48V24L124 20V44" ${S}/>
    <circle cx="117" cy="44" r="7" fill="#72C3DC" ${S}/>
  `);
}

function sceneArtRoom(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8EC"/>
    <rect x="0" y="152" width="320" height="48" fill="#E6CCB2" ${S}/>
    <!-- Wooden Easel & Canvas -->
    <path d="M134 156L158 34L182 156" stroke="#99582A" stroke-width="5" stroke-linecap="round"/>
    <rect x="116" y="42" width="84" height="72" rx="4" fill="#FFFDF7" ${S}/>
    <path d="M122 104L146 72L170 104H122Z" fill="#52B788" ${S}/>
    <circle cx="176" cy="62" r="10" fill="#FFD166" ${S}/>
    <!-- Paint Palette -->
    <ellipse cx="64" cy="134" rx="34" ry="22" fill="#DDB892" ${S}/>
    <circle cx="50" cy="128" r="6" fill="#E76F51"/>
    <circle cx="66" cy="122" r="6" fill="#72C3DC"/>
    <circle cx="80" cy="130" r="6" fill="#52B788"/>
    <!-- Brush Jar -->
    <rect x="238" y="114" width="32" height="38" rx="4" fill="#72C3DC" ${S}/>
    <line x1="246" y1="114" x2="240" y2="86" stroke="#E76F51" stroke-width="4" stroke-linecap="round"/>
    <line x1="258" y1="114" x2="266" y2="84" stroke="#F4B942" stroke-width="4" stroke-linecap="round"/>
  `);
}

function sceneClassroom(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8E7"/>
    <rect x="0" y="152" width="320" height="48" fill="#E6CCB2" ${S}/>
    <rect x="64" y="20" width="192" height="76" rx="6" fill="#2D6A4F" ${S}/>
    <rect x="40" y="116" width="96" height="38" rx="4" fill="#DDB892" ${S}/>
    <rect x="184" y="116" width="96" height="38" rx="4" fill="#DDB892" ${S}/>
    <circle cx="272" cy="96" r="16" fill="#72C3DC" ${S}/>
  `);
}

function sceneBuilding(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7FA"/>
    <rect x="78" y="24" width="164" height="134" rx="8" fill="#F4B942" ${S}/>
    <circle cx="160" cy="48" r="14" fill="#FFFDF7" ${S}/>
    <line x1="160" y1="48" x2="160" y2="39" ${S}/>
    <line x1="160" y1="48" x2="167" y2="48" stroke="#E76F51" stroke-width="3" stroke-linecap="round"/>
    <rect x="96" y="74" width="24" height="24" fill="#FFFDF7" ${S}/>
    <rect x="148" y="74" width="24" height="24" fill="#FFFDF7" ${S}/>
    <rect x="200" y="74" width="24" height="24" fill="#FFFDF7" ${S}/>
    <rect x="140" y="116" width="40" height="42" fill="#E76F51" ${S}/>
    <rect x="0" y="158" width="320" height="42" fill="#95D5B2" ${S}/>
  `);
}

// ============================================================================
// TIER 2: SMART STEM & KEYWORD SCENE COMPOSER
// ============================================================================

function sceneMathFraction(numerator: number, denominator: number): string {
  const cx = 160;
  const cy = 100;
  const r = 68;
  const parts: string[] = [];
  const safeDenom = Math.max(2, Math.min(12, denominator));
  const safeNum = Math.max(0, Math.min(safeDenom, numerator));

  for (let i = 0; i < safeDenom; i++) {
    const startAngle = (i * 2 * Math.PI) / safeDenom - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / safeDenom - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const fill = i < safeNum ? '#F4A261' : '#FFFDF7';
    parts.push(
      `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" ${S}/>`
    );
  }

  return wrapSvg(`
    <rect width="320" height="200" fill="#FFFDF7"/>
    <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#E9C46A" ${S}/>
    ${parts.join('')}
  `);
}

function sceneChemistryFlask(liquidColor = '#72C3DC'): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#EBF7F8"/>
    <rect x="0" y="160" width="320" height="40" fill="#D6CEBF" ${S}/>
    <path d="M134 30H186M146 30V72L110 144C106 152 112 162 122 162H198C208 162 214 152 210 144L174 72V30" fill="#FFFDF7" ${S}/>
    <path d="M122 126C138 120 156 132 172 126C186 120 194 128 202 126L208 144C211 150 206 158 198 158H122C114 158 109 150 112 144L122 126Z" fill="${liquidColor}" ${S}/>
    <circle cx="152" cy="108" r="6" fill="#FFFDF7" ${S}/>
    <circle cx="170" cy="92" r="8" fill="#FFFDF7" ${S}/>
  `);
}

function sceneChemistryMetalMagnet(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#F2F6FA"/>
    <rect x="0" y="156" width="320" height="44" fill="#D6CEBF" ${S}/>
    <!-- Shiny Metal Bar -->
    <rect x="44" y="114" width="94" height="34" rx="6" fill="#B8C4CC" ${S}/>
    <line x1="56" y1="124" x2="112" y2="124" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round"/>
    <!-- Horseshoe Magnet -->
    <path d="M188 134V82C188 54 252 54 252 82V134H230V84C230 72 210 72 210 84V134H188Z" fill="#E63946" ${S}/>
    <rect x="188" y="120" width="22" height="16" fill="#E5E7EB" ${S}/>
    <rect x="230" y="120" width="22" height="16" fill="#E5E7EB" ${S}/>
  `);
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function sceneGeneralBackdrop(key: string): string {
  if (key.includes('ocean') || key.includes('beach') || key.includes('swim') || key.includes('biển') || key.includes('bơi')) {
    return wrapSvg(`
      <rect width="320" height="200" fill="#D8F3F8"/>
      <circle cx="264" cy="40" r="18" fill="#FFD166" ${S}/>
      <path d="M0 120C40 108 80 132 120 120C160 108 200 132 240 120C280 108 300 124 320 120V200H0V120Z" fill="#72C3DC" ${S}/>
      <path d="M88 118L134 62L148 118H88Z" fill="#FFFDF7" ${S}/>
      <path d="M72 118H172L158 138H86L72 118Z" fill="#F4A261" ${S}/>
    `);
  }
  if (key.includes('doctor') || key.includes('nurse') || key.includes('hospital') || key.includes('bác sĩ') || key.includes('y tá')) {
    return wrapSvg(`
      <rect width="320" height="200" fill="#EBF7F8"/>
      <rect x="0" y="152" width="320" height="48" fill="#D8E2DC" ${S}/>
      <rect x="86" y="46" width="148" height="106" rx="14" fill="#FFFDF7" ${S}/>
      <rect x="134" y="30" width="52" height="18" rx="6" fill="#9E9382" ${S}/>
      <rect x="148" y="68" width="24" height="62" rx="4" fill="#E63946" ${S}/>
      <rect x="129" y="87" width="62" height="24" rx="4" fill="#E63946" ${S}/>
    `);
  }
  if (key.includes('farmer') || key.includes('farm') || key.includes('nông dân') || key.includes('trang trại') || key.includes('rice')) {
    return wrapSvg(`
      <rect width="320" height="200" fill="#FFF5D6"/>
      <circle cx="268" cy="40" r="18" fill="#FFD166" ${S}/>
      <rect x="0" y="136" width="320" height="64" fill="#95D5B2" ${S}/>
      <rect x="44" y="84" width="96" height="68" fill="#E76F51" ${S}/>
      <path d="M36 86L92 44L148 86H36Z" fill="#99582A" ${S}/>
      <rect x="76" y="114" width="32" height="38" fill="#FFFDF7" ${S}/>
      <circle cx="222" cy="116" r="24" fill="#F4B942" ${S}/>
      <path d="M210 116H234M222 104V128" ${S}/>
    `);
  }
  if (key.includes('cat') || key.includes('dog') || key.includes('pet') || key.includes('rabbit') || key.includes('mèo') || key.includes('chó') || key.includes('thỏ')) {
    return wrapSvg(`
      <rect width="320" height="200" fill="#FFF0F3"/>
      <rect x="0" y="148" width="320" height="52" fill="#95D5B2" ${S}/>
      <path d="M104 68L118 36L142 58H178L202 36L216 68C226 84 224 128 160 128C96 128 94 84 104 68Z" fill="#F4A261" ${S}/>
      <circle cx="138" cy="88" r="6" fill="#3B281E"/>
      <circle cx="182" cy="88" r="6" fill="#3B281E"/>
      <ellipse cx="160" cy="100" rx="7" ry="5" fill="#E63946" ${S}/>
      <path d="M148 110Q160 120 172 110" ${S}/>
    `);
  }
  if (key.includes('apple') || key.includes('fruit') || key.includes('banana') || key.includes('orange') || key.includes('táo') || key.includes('cam') || key.includes('chuối')) {
    return wrapSvg(`
      <rect width="320" height="200" fill="#FFF8E7"/>
      <rect x="0" y="150" width="320" height="50" fill="#E6CCB2" ${S}/>
      <circle cx="132" cy="112" r="38" fill="#E63946" ${S}/>
      <path d="M132 74C138 56 154 54 156 64C146 72 138 74 132 74Z" fill="#52B788" ${S}/>
      <circle cx="204" cy="120" r="30" fill="#F4A261" ${S}/>
      <circle cx="194" cy="110" r="6" fill="#FFFDF7" fill-opacity="0.6"/>
    `);
  }

  // Deterministic Storybook Composer (never renders identical bland boxes)
  const h = hashString(key || 'storybook');
  const skyPalettes = ['#E8F7FA', '#FFF5D6', '#FFF0F3', '#EBF7EE', '#F3EEFF'];
  const groundPalettes = ['#95D5B2', '#E6CCB2', '#DDB892', '#A3D9B1', '#FFE5B4'];
  const sky = skyPalettes[h % skyPalettes.length];
  const ground = groundPalettes[(h >> 3) % groundPalettes.length];
  const variant = (h >> 6) % 4;

  if (variant === 0) {
    // Cozy Desk with Lamp & Open Storybook
    return wrapSvg(`
      <rect width="320" height="200" fill="${sky}"/>
      <rect x="0" y="148" width="320" height="52" fill="${ground}" ${S}/>
      <path d="M74 148V104C74 74 114 74 114 104" stroke="#3B281E" stroke-width="5" stroke-linecap="round"/>
      <path d="M96 96H132L122 72H106L96 96Z" fill="#FFD166" ${S}/>
      <rect x="148" y="114" width="112" height="34" rx="6" fill="#FFFDF7" ${S}/>
      <line x1="204" y1="114" x2="204" y2="148" ${S}/>
      <circle cx="256" cy="52" r="16" fill="#F4B942" ${S}/>
    `);
  }
  if (variant === 1) {
    // Potted Flower & Butterfly
    return wrapSvg(`
      <rect width="320" height="200" fill="${sky}"/>
      <rect x="0" y="150" width="320" height="50" fill="${ground}" ${S}/>
      <path d="M126 112H194L184 156H136L126 112Z" fill="#E76F51" ${S}/>
      <line x1="160" y1="112" x2="160" y2="70" ${S}/>
      <circle cx="160" cy="60" r="16" fill="#FFD166" ${S}/>
      <circle cx="144" cy="52" r="10" fill="#FFB3C6" ${S}/>
      <circle cx="176" cy="52" r="10" fill="#FFB3C6" ${S}/>
      <circle cx="144" cy="70" r="10" fill="#FFB3C6" ${S}/>
      <circle cx="176" cy="70" r="10" fill="#FFB3C6" ${S}/>
      <circle cx="160" cy="60" r="9" fill="#F4A261" ${S}/>
    `);
  }
  if (variant === 2) {
    // Magnifying Glass & Starry Notebook
    return wrapSvg(`
      <rect width="320" height="200" fill="${sky}"/>
      <rect x="0" y="152" width="320" height="48" fill="${ground}" ${S}/>
      <rect x="66" y="48" width="116" height="104" rx="10" fill="#72C3DC" ${S}/>
      <rect x="82" y="64" width="84" height="72" rx="6" fill="#FFFDF7" ${S}/>
      <circle cx="206" cy="92" r="32" fill="#E8F7FA" ${S}/>
      <line x1="228" y1="116" x2="258" y2="148" stroke="#99582A" stroke-width="10" stroke-linecap="round"/>
      <circle cx="124" cy="98" r="14" fill="#FFD166" ${S}/>
    `);
  }
  // variant === 3: Rainbow & Cozy Clouds
  return wrapSvg(`
    <rect width="320" height="200" fill="${sky}"/>
    <path d="M56 146C56 76 264 76 264 146" stroke="#E76F51" stroke-width="14" stroke-linecap="round"/>
    <path d="M72 146C72 92 248 92 248 146" stroke="#FFD166" stroke-width="14" stroke-linecap="round"/>
    <path d="M88 146C88 108 232 108 232 146" stroke="#52B788" stroke-width="14" stroke-linecap="round"/>
    <rect x="0" y="146" width="320" height="54" fill="${ground}" ${S}/>
    <ellipse cx="72" cy="144" rx="34" ry="18" fill="#FFFDF7" ${S}/>
    <ellipse cx="248" cy="144" rx="34" ry="18" fill="#FFFDF7" ${S}/>
  `);
}

// ============================================================================
// UNITS 2, 3, 4, 5 CURATED 2D STORYBOOK SVG SCENES
// ============================================================================

function sceneAlarmBed(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF5D6"/>
    <rect x="210" y="24" width="76" height="62" rx="6" fill="#D8F3F8" ${S}/>
    <circle cx="248" cy="54" r="14" fill="#FFD166" ${S}/>
    <!-- Bed -->
    <rect x="36" y="106" width="166" height="46" rx="8" fill="#72C3DC" ${S}/>
    <rect x="44" y="92" width="44" height="22" rx="8" fill="#FFFDF7" ${S}/>
    <rect x="28" y="82" width="14" height="84" rx="4" fill="#99582A" ${S}/>
    <!-- Alarm Clock -->
    <circle cx="246" cy="128" r="24" fill="#E76F51" ${S}/>
    <circle cx="246" cy="128" r="17" fill="#FFFDF7" ${S}/>
    <line x1="246" y1="128" x2="246" y2="117" ${S}/>
    <line x1="246" y1="128" x2="255" y2="128" stroke="#D9532F" stroke-width="3" stroke-linecap="round"/>
    <rect x="0" y="164" width="320" height="36" fill="#E6CCB2" ${S}/>
  `);
}

function sceneBreakfast(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8E7"/>
    <rect x="0" y="142" width="320" height="58" fill="#DDB892" ${S}/>
    <!-- Plate with Egg & Toast -->
    <ellipse cx="132" cy="134" rx="72" ry="30" fill="#FFFDF7" ${S}/>
    <circle cx="114" cy="132" r="18" fill="#FFF3C4" ${S}/>
    <circle cx="114" cy="132" r="8" fill="#F4A261" ${S}/>
    <rect x="142" y="114" width="38" height="34" rx="6" fill="#E9C46A" ${S}/>
    <!-- Glass of Milk -->
    <path d="M234 86H274L268 148H240L234 86Z" fill="#FFFDF7" ${S}/>
    <path d="M237 104H271L268 146H240L237 104Z" fill="#E8F7FA"/>
  `);
}

function sceneWashBrush(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7FA"/>
    <rect x="74" y="20" width="172" height="96" rx="14" fill="#FFFDF7" ${S}/>
    <circle cx="112" cy="56" r="14" fill="#72C3DC" fill-opacity="0.45" ${S}/>
    <circle cx="206" cy="48" r="11" fill="#72C3DC" fill-opacity="0.45" ${S}/>
    <!-- Toothbrush -->
    <rect x="64" y="138" width="192" height="18" rx="9" fill="#E76F51" ${S}/>
    <rect x="196" y="116" width="44" height="22" rx="4" fill="#FFFDF7" ${S}/>
    <circle cx="218" cy="108" r="10" fill="#95D5B2" ${S}/>
  `);
}

function sceneBirthdayParty(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF0F3"/>
    <!-- Balloons -->
    <ellipse cx="58" cy="54" rx="18" ry="22" fill="#F4B942" ${S}/>
    <ellipse cx="262" cy="50" rx="18" ry="22" fill="#72C3DC" ${S}/>
    <line x1="58" y1="76" x2="58" y2="124" ${S}/>
    <line x1="262" y1="72" x2="262" y2="124" ${S}/>
    <!-- Birthday Cake -->
    <rect x="104" y="106" width="112" height="52" rx="8" fill="#F28482" ${S}/>
    <rect x="118" y="76" width="84" height="32" rx="6" fill="#FFFDF7" ${S}/>
    <rect x="156" y="48" width="8" height="28" fill="#72C3DC" ${S}/>
    <circle cx="160" cy="40" r="7" fill="#FFD166" ${S}/>
    <rect x="0" y="158" width="320" height="42" fill="#E6CCB2" ${S}/>
  `);
}

function sceneLemonade(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8E7"/>
    <rect x="0" y="154" width="320" height="46" fill="#DDB892" ${S}/>
    <path d="M124 62H196L186 156H134L124 62Z" fill="#FFFDF7" ${S}/>
    <path d="M128 84H192L185 152H135L128 84Z" fill="#FFD166" ${S}/>
    <line x1="172" y1="30" x2="154" y2="132" stroke="#E76F51" stroke-width="5" stroke-linecap="round"/>
    <circle cx="196" cy="64" r="16" fill="#F4B942" ${S}/>
  `);
}

function sceneBikeKite(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#D8F3F8"/>
    <circle cx="52" cy="40" r="18" fill="#FFD166" ${S}/>
    <!-- Kite -->
    <path d="M236 24L266 54L236 92L206 54L236 24Z" fill="#E76F51" ${S}/>
    <path d="M236 92C230 110 246 118 238 134" ${S}/>
    <!-- Bicycle -->
    <rect x="0" y="152" width="320" height="48" fill="#95D5B2" ${S}/>
    <circle cx="96" cy="144" r="22" stroke="#3B281E" stroke-width="4" fill="#FFFDF7"/>
    <circle cx="172" cy="144" r="22" stroke="#3B281E" stroke-width="4" fill="#FFFDF7"/>
    <path d="M96 144L126 116H158L172 144M126 116L120 102M158 116L164 102" ${S}/>
  `);
}

// ============================================================================
// UNIT 7 SUBJECTS & GENERAL SCHOOL SCENES
// ============================================================================

function sceneTimetable(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF3D6"/>
    <rect x="44" y="22" width="232" height="156" rx="10" fill="#DDB892" ${S}/>
    <rect x="56" y="34" width="208" height="132" rx="6" fill="#FFFDF7" ${S}/>
    <rect x="68" y="46" width="184" height="20" rx="4" fill="#72C3DC" ${S}/>
    <rect x="68" y="74" width="56" height="24" rx="4" fill="#FFD166" ${S}/>
    <rect x="132" y="74" width="56" height="24" rx="4" fill="#95D5B2" ${S}/>
    <rect x="196" y="74" width="56" height="24" rx="4" fill="#F28482" ${S}/>
    <rect x="68" y="106" width="56" height="24" rx="4" fill="#F4A261" ${S}/>
    <rect x="132" y="106" width="56" height="24" rx="4" fill="#72C3DC" ${S}/>
    <rect x="196" y="106" width="56" height="24" rx="4" fill="#FFD166" ${S}/>
    <circle cx="160" cy="24" r="7" fill="#E63946" ${S}/>
  `);
}

function sceneMathsSubject(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8E7"/>
    <rect x="0" y="154" width="320" height="46" fill="#E6CCB2" ${S}/>
    <!-- Triangle Set Square -->
    <path d="M52 146L52 48L154 146H52Z" fill="#72C3DC" ${S}/>
    <path d="M72 130L72 86L116 130H72Z" fill="#FFF8E7" ${S}/>
    <!-- Wooden Ruler -->
    <rect x="166" y="114" width="124" height="30" rx="4" fill="#F4B942" ${S}/>
    <path d="M184 114V126M204 114V124M224 114V126M244 114V124M264 114V126" ${S}/>
    <!-- Geometric Cube -->
    <rect x="196" y="44" width="52" height="52" rx="6" fill="#F28482" ${S}/>
  `);
}

function sceneHistoryGeography(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#EBF5F7"/>
    <rect x="0" y="156" width="320" height="44" fill="#DDB892" ${S}/>
    <!-- Globe on Stand -->
    <circle cx="116" cy="86" r="46" fill="#72C3DC" ${S}/>
    <path d="M88 68C104 62 122 76 114 96C106 112 132 114 142 98" fill="#95D5B2" ${S}/>
    <path d="M116 132V156M88 156H144" ${S}/>
    <!-- Scroll Map -->
    <rect x="188" y="64" width="88" height="72" rx="6" fill="#FFF3C4" ${S}/>
    <path d="M204 88C220 78 242 108 260 92" stroke="#E76F51" stroke-width="3" stroke-dasharray="5 4"/>
  `);
}

function sceneVietnameseSubject(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF0F3"/>
    <rect x="0" y="152" width="320" height="48" fill="#E6CCB2" ${S}/>
    <!-- Open Book -->
    <path d="M64 58C96 50 132 58 160 70V148C132 136 96 128 64 136V58Z" fill="#FFFDF7" ${S}/>
    <path d="M256 58C224 50 188 58 160 70V148C188 136 224 128 256 136V58Z" fill="#FFF3C4" ${S}/>
    <!-- Lotus Flower -->
    <path d="M160 32C170 46 170 58 160 66C150 58 150 46 160 32Z" fill="#F28482" ${S}/>
    <path d="M138 42C152 46 158 56 160 66C146 64 138 54 138 42Z" fill="#FFB3C6" ${S}/>
    <path d="M182 42C168 46 162 56 160 66C174 64 182 54 182 42Z" fill="#FFB3C6" ${S}/>
  `);
}

function sceneSubjectStack(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8E7"/>
    <rect x="0" y="152" width="320" height="48" fill="#E6CCB2" ${S}/>
    <!-- Stack of 3 colorful textbooks -->
    <rect x="74" y="122" width="132" height="30" rx="5" fill="#E76F51" ${S}/>
    <rect x="84" y="92" width="124" height="30" rx="5" fill="#72C3DC" ${S}/>
    <rect x="92" y="62" width="116" height="30" rx="5" fill="#F4B942" ${S}/>
    <line x1="92" y1="137" x2="188" y2="137" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round"/>
    <line x1="102" y1="107" x2="190" y2="107" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round"/>
    <!-- Pencil Cup -->
    <rect x="224" y="106" width="34" height="46" rx="5" fill="#95D5B2" ${S}/>
    <line x1="234" y1="106" x2="228" y2="74" stroke="#E76F51" stroke-width="5" stroke-linecap="round"/>
    <line x1="246" y1="106" x2="252" y2="70" stroke="#FFD166" stroke-width="5" stroke-linecap="round"/>
  `);
}

function sceneEthics(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF0F3"/>
    <rect x="0" y="154" width="320" height="46" fill="#E6CCB2" ${S}/>
    <!-- Warm Heart -->
    <path d="M160 136C160 136 96 96 96 62C96 42 112 28 130 28C144 28 154 36 160 46C166 36 176 28 190 28C208 28 224 42 224 62C224 96 160 136 160 136Z" fill="#F28482" ${S}/>
    <!-- Sprouting Leaf inside -->
    <path d="M160 104V68M160 84C144 84 140 70 152 66C158 64 160 74 160 84ZM160 76C176 76 180 62 168 58C162 56 160 66 160 76Z" fill="#95D5B2" ${S}/>
  `);
}

function sceneITSubject(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7FA"/>
    <rect x="0" y="152" width="320" height="48" fill="#DDB892" ${S}/>
    <!-- Desktop Monitor -->
    <rect x="84" y="34" width="152" height="94" rx="10" fill="#72C3DC" ${S}/>
    <rect x="96" y="46" width="128" height="70" rx="4" fill="#FFFDF7" ${S}/>
    <line x1="112" y1="64" x2="178" y2="64" stroke="#E76F51" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="80" x2="202" y2="80" stroke="#52B788" stroke-width="5" stroke-linecap="round"/>
    <line x1="112" y1="96" x2="156" y2="96" stroke="#F4B942" stroke-width="5" stroke-linecap="round"/>
    <rect x="148" y="128" width="24" height="16" fill="#9E9382" ${S}/>
    <rect x="124" y="142" width="72" height="10" rx="4" fill="#9E9382" ${S}/>
    <!-- Mouse -->
    <rect x="250" y="132" width="24" height="20" rx="10" fill="#FFFDF7" ${S}/>
  `);
}

function sceneEnglishSubject(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F4FA"/>
    <rect x="0" y="154" width="320" height="46" fill="#95D5B2" ${S}/>
    <!-- Big Ben Tower -->
    <rect x="58" y="52" width="44" height="102" fill="#E9C46A" ${S}/>
    <path d="M52 52L80 22L108 52H52Z" fill="#52796F" ${S}/>
    <circle cx="80" cy="78" r="14" fill="#FFFDF7" ${S}/>
    <line x1="80" y1="78" x2="80" y2="69" ${S}/>
    <line x1="80" y1="78" x2="88" y2="78" stroke="#E63946" stroke-width="3" stroke-linecap="round"/>
    <!-- UK Flag -->
    <rect x="148" y="42" width="114" height="68" rx="6" fill="#1D3557" ${S}/>
    <path d="M148 42L262 110M262 42L148 110" stroke="#FFFDF7" stroke-width="10"/>
    <path d="M205 42V110M148 76H262" stroke="#FFFDF7" stroke-width="14"/>
    <path d="M205 42V110M148 76H262" stroke="#E63946" stroke-width="8"/>
  `);
}

function scenePESubject(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#D8F3F8"/>
    <rect x="0" y="144" width="320" height="56" fill="#95D5B2" ${S}/>
    <!-- Soccer Ball -->
    <circle cx="96" cy="118" r="34" fill="#FFFDF7" ${S}/>
    <path d="M96 96L110 108L104 126H88L82 108L96 96Z" fill="#3B281E"/>
    <line x1="96" y1="84" x2="96" y2="96" ${S}/>
    <line x1="66" y1="108" x2="82" y2="108" ${S}/>
    <line x1="126" y1="108" x2="110" y2="108" ${S}/>
    <!-- Badminton Racket & Shuttlecock -->
    <ellipse cx="222" cy="76" rx="26" ry="34" fill="#F4A261" ${S}/>
    <ellipse cx="222" cy="76" rx="18" ry="26" fill="#FFFDF7" ${S}/>
    <line x1="222" y1="110" x2="222" y2="152" stroke="#3B281E" stroke-width="6" stroke-linecap="round"/>
    <circle cx="172" cy="134" r="10" fill="#FFD166" ${S}/>
  `);
}

function sceneWhyQuestion(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF3D6"/>
    <circle cx="160" cy="100" r="64" fill="#FFD166" ${S}/>
    <path d="M138 78C138 62 182 62 182 82C182 96 160 100 160 116" stroke="#3B281E" stroke-width="10" stroke-linecap="round"/>
    <circle cx="160" cy="136" r="6" fill="#3B281E"/>
  `);
}

function sceneBecauseIdea(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7FA"/>
    <rect x="44" y="34" width="232" height="114" rx="20" fill="#FFFDF7" ${S}/>
    <circle cx="160" cy="82" r="28" fill="#FFD166" ${S}/>
    <rect x="148" y="108" width="24" height="14" rx="4" fill="#9E9382" ${S}/>
    <line x1="160" y1="42" x2="160" y2="30" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/>
    <line x1="120" y1="62" x2="110" y2="54" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/>
    <line x1="200" y1="62" x2="210" y2="54" stroke="#F4A261" stroke-width="4" stroke-linecap="round"/>
  `);
}

function sceneSingerMic(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF0F3"/>
    <rect x="0" y="156" width="320" height="44" fill="#E6CCB2" ${S}/>
    <!-- Microphone on Stand -->
    <line x1="160" y1="88" x2="160" y2="156" stroke="#3B281E" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="160" cy="156" rx="34" ry="8" fill="#9E9382" ${S}/>
    <rect x="144" y="42" width="32" height="48" rx="16" fill="#72C3DC" ${S}/>
    <line x1="144" y1="66" x2="176" y2="66" ${S}/>
    <!-- Music Notes -->
    <circle cx="88" cy="76" r="8" fill="#F4B942" ${S}/>
    <path d="M96 76V48L118 42V70" ${S}/>
    <circle cx="228" cy="72" r="8" fill="#95D5B2" ${S}/>
    <path d="M236 72V44" ${S}/>
  `);
}

function sceneTrophyWin(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF3D6"/>
    <rect x="0" y="156" width="320" height="44" fill="#E6CCB2" ${S}/>
    <path d="M120 44H200V84C200 108 182 122 160 122C138 122 120 108 120 84V44Z" fill="#FFD166" ${S}/>
    <path d="M120 56H98C94 78 106 90 120 90M200 56H222C226 78 214 90 200 90" ${S}/>
    <rect x="150" y="122" width="20" height="22" fill="#F4B942" ${S}/>
    <rect x="128" y="142" width="64" height="16" rx="4" fill="#99582A" ${S}/>
    <circle cx="72" cy="52" r="6" fill="#E76F51"/>
    <circle cx="248" cy="52" r="6" fill="#72C3DC"/>
  `);
}

function sceneCampsite(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#D8F3F8"/>
    <rect x="0" y="148" width="320" height="52" fill="#95D5B2" ${S}/>
    <path d="M56 148L128 54L200 148H56Z" fill="#F4A261" ${S}/>
    <path d="M104 148L128 96L152 148H104Z" fill="#9A3412" ${S}/>
    <!-- Campfire -->
    <path d="M236 148C226 132 234 114 246 106C246 120 262 124 256 148H236Z" fill="#E76F51" ${S}/>
    <rect x="224" y="146" width="44" height="10" rx="4" fill="#99582A" ${S}/>
  `);
}

function sceneZoo(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#E8F7EE"/>
    <rect x="0" y="150" width="320" height="50" fill="#95D5B2" ${S}/>
    <!-- Giraffe -->
    <rect x="132" y="96" width="46" height="36" rx="10" fill="#FFD166" ${S}/>
    <rect x="160" y="42" width="16" height="62" rx="6" fill="#FFD166" ${S}/>
    <ellipse cx="172" cy="40" rx="14" ry="10" fill="#FFD166" ${S}/>
    <circle cx="148" cy="112" r="5" fill="#99582A"/>
    <circle cx="166" cy="76" r="4" fill="#99582A"/>
    <line x1="140" y1="132" x2="140" y2="154" ${S}/>
    <line x1="170" y1="132" x2="170" y2="154" ${S}/>
  `);
}

function scenePastTime(): string {
  return wrapSvg(`
    <rect width="320" height="200" fill="#FFF8EC"/>
    <circle cx="160" cy="100" r="58" fill="#FFFDF7" ${S}/>
    <circle cx="160" cy="100" r="48" fill="#FFF3C4" ${S}/>
    <line x1="160" y1="100" x2="160" y2="66" ${S}/>
    <line x1="160" y1="100" x2="134" y2="100" stroke="#E76F51" stroke-width="4" stroke-linecap="round"/>
    <path d="M92 66L76 82L96 92" ${S}/>
  `);
}

// ============================================================================
// CURATED SVG CATALOG (BUILT-IN KID-SAFE PICKER FOR "TỰ TÌM" & AUDIT FIX)
// ============================================================================

export interface CuratedSvgEntry {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  render: () => string;
}

export const CURATED_SVG_CATALOG: CuratedSvgEntry[] = [
  { id: 'mountains', title: 'Vùng núi (Mountains)', category: 'Địa điểm', keywords: ['mountain', 'vùng núi', 'hill', 'nature'], render: sceneMountains },
  { id: 'village', title: 'Làng quê (Village)', category: 'Địa điểm', keywords: ['village', 'countryside', 'làng', 'miền quê'], render: sceneVillage },
  { id: 'town', title: 'Thị trấn (Town)', category: 'Địa điểm', keywords: ['town', 'thị trấn', 'street', 'shop'], render: sceneTown },
  { id: 'city', title: 'Thành phố (City)', category: 'Địa điểm', keywords: ['city', 'thành phố', 'bangkok', 'london', 'tokyo', 'sydney'], render: sceneCity },
  { id: 'building', title: 'Tòa nhà trường học (Building)', category: 'Trường học', keywords: ['building', 'tòa nhà', 'school'], render: sceneBuilding },
  { id: 'classroom', title: 'Phòng học (Classroom)', category: 'Trường học', keywords: ['classroom', 'phòng học', 'desk'], render: sceneClassroom },
  { id: 'computer_room', title: 'Phòng máy tính (Computer Room)', category: 'Trường học', keywords: ['computer room', 'tin học', 'it', 'it teacher', 'máy tính'], render: sceneComputerRoom },
  { id: 'library', title: 'Thư viện (Library)', category: 'Trường học', keywords: ['library', 'thư viện', 'books', 'read'], render: sceneLibrary },
  { id: 'playground', title: 'Sân chơi (Playground)', category: 'Trường học', keywords: ['playground', 'sân chơi', 'slide', 'swing'], render: scenePlayground },
  { id: 'garden', title: 'Khu vườn (Garden)', category: 'Thiên nhiên', keywords: ['garden', 'vườn', 'flower', 'plant'], render: sceneGarden },
  { id: 'music_room', title: 'Phòng âm nhạc (Music Room)', category: 'Môn học', keywords: ['music', 'âm nhạc', 'piano', 'guitar'], render: sceneMusicRoom },
  { id: 'art_room', title: 'Phòng mỹ thuật / Họa sĩ (Art & Painter)', category: 'Môn học', keywords: ['art', 'mỹ thuật', 'painter', 'draw pictures', 'vẽ'], render: sceneArtRoom },
  { id: 'maths', title: 'Môn Toán (Maths)', category: 'Môn học', keywords: ['maths', 'math', 'toán', 'maths teacher', 'solve maths'], render: sceneMathsSubject },
  { id: 'science', title: 'Khoa học / Nhà khoa học (Science)', category: 'Môn học', keywords: ['science', 'khoa học', 'scientist', 'flask', 'chemistry'], render: () => sceneChemistryFlask('#72C3DC') },
  { id: 'history_geo', title: 'Lịch sử & Địa lý (History & Geo)', category: 'Môn học', keywords: ['history', 'geography', 'lịch sử', 'địa lý', 'globe'], render: sceneHistoryGeography },
  { id: 'vietnamese', title: 'Tiếng Việt (Vietnamese)', category: 'Môn học', keywords: ['vietnamese', 'tiếng việt', 'book', 'lotus'], render: sceneVietnameseSubject },
  { id: 'english', title: 'Tiếng Anh (English)', category: 'Môn học', keywords: ['english', 'tiếng anh', 'english teacher', 'britain', 'stories'], render: sceneEnglishSubject },
  { id: 'ethics', title: 'Đạo đức (Ethics)', category: 'Môn học', keywords: ['ethics', 'đạo đức', 'kind', 'helpful', 'heart'], render: sceneEthics },
  { id: 'pe_sports', title: 'Thể dục & Thể thao (PE & Sports)', category: 'Môn học', keywords: ['pe', 'physical education', 'thể dục', 'sports', 'football', 'badminton'], render: scenePESubject },
  { id: 'timetable', title: 'Thời khóa biểu / Lịch (Timetable)', category: 'Trường học', keywords: ['timetable', 'thời khóa biểu', 'schedule', 'month'], render: sceneTimetable },
  { id: 'subjects_stack', title: 'Sách giáo khoa (Subjects)', category: 'Môn học', keywords: ['subject', 'môn học', 'favourite subject', 'book'], render: sceneSubjectStack },
  { id: 'singer_mic', title: 'Ca sĩ & Micro (Singer)', category: 'Nghề nghiệp', keywords: ['singer', 'ca sĩ', 'microphone', 'sing'], render: sceneSingerMic },
  { id: 'why_question', title: 'Câu hỏi Tại sao (Why)', category: 'Khái niệm', keywords: ['why', 'tại sao', 'question'], render: sceneWhyQuestion },
  { id: 'because_idea', title: 'Ý tưởng Bởi vì (Because)', category: 'Khái niệm', keywords: ['because', 'bởi vì', 'idea', 'lightbulb'], render: sceneBecauseIdea },
  { id: 'trophy_win', title: 'Chiến thắng (Trophy)', category: 'Hoạt động', keywords: ['win', 'trophy', 'chiến thắng', 'match'], render: sceneTrophyWin },
  { id: 'campsite', title: 'Cắm trại (Campsite)', category: 'Hoạt động', keywords: ['campsite', 'camp', 'cắm trại', 'tent'], render: sceneCampsite },
  { id: 'zoo', title: 'Sở thú (Zoo)', category: 'Động vật', keywords: ['zoo', 'sở thú', 'giraffe', 'animal'], render: sceneZoo },
  { id: 'alarm_bed', title: 'Thức dậy / Đi ngủ (Routine)', category: 'Sinh hoạt', keywords: ['get up', 'go to bed', 'sleep', 'wake', 'alarm'], render: sceneAlarmBed },
  { id: 'breakfast', title: 'Bữa ăn (Meals)', category: 'Sinh hoạt', keywords: ['breakfast', 'lunch', 'dinner', 'food', 'ăn'], render: sceneBreakfast },
  { id: 'wash_brush', title: 'Vệ sinh cá nhân (Wash & Brush)', category: 'Sinh hoạt', keywords: ['wash', 'brush', 'teeth', 'face', 'đánh răng'], render: sceneWashBrush },
  { id: 'birthday', title: 'Sinh nhật (Birthday)', category: 'Hoạt động', keywords: ['birthday', 'cake', 'party', 'sinh nhật'], render: sceneBirthdayParty },
  { id: 'lemonade', title: 'Nước chanh (Lemonade)', category: 'Đồ uống', keywords: ['lemonade', 'drink', 'juice', 'nước chanh'], render: sceneLemonade },
  { id: 'bike_kite', title: 'Xe đạp & Diều (Bike & Kite)', category: 'Hoạt động', keywords: ['bike', 'kite', 'xe đạp', 'diều', 'play'], render: sceneBikeKite },
  { id: 'past_time', title: 'Thời gian quá khứ (Clock)', category: 'Khái niệm', keywords: ['yesterday', 'last', 'time', 'clock', 'past'], render: scenePastTime },
  { id: 'metal_magnet', title: 'Nam châm & Kim loại (Magnet)', category: 'Khoa học', keywords: ['magnet', 'metal', 'kim loại', 'sắt'], render: sceneChemistryMetalMagnet }
];

export function renderCartoonSceneById(sceneId: string): string | null {
  const entry = CURATED_SVG_CATALOG.find((x) => x.id === sceneId);
  return entry ? entry.render() : null;
}

export type CuratedSceneFilter = 'all' | 'places' | 'people_objects' | 'stem';

export function searchCuratedSvgScenes(
  query: string,
  groupFilter: CuratedSceneFilter = 'all'
): CuratedSvgEntry[] {
  const q = String(query || '').trim().toLowerCase();
  const groupCategories: Record<Exclude<CuratedSceneFilter, 'all'>, string[]> = {
    places: ['Địa điểm', 'Trường học', 'Thiên nhiên'],
    people_objects: ['Nghề nghiệp', 'Động vật', 'Hoạt động', 'Sinh hoạt', 'Đồ uống'],
    stem: ['Môn học', 'Khoa học', 'Khái niệm']
  };

  return CURATED_SVG_CATALOG.filter((entry) => {
    if (groupFilter !== 'all' && !groupCategories[groupFilter].includes(entry.category)) {
      return false;
    }
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q) ||
      entry.keywords.some((kw) => kw.includes(q) || q.includes(kw))
    );
  });
}

export interface VisualAuditResult {
  ok: boolean;
  status: 'verified' | 'needs_review' | 'flagged';
  reason: string;
}

export function auditItemVisual(item: LessonItem, subject = 'english'): VisualAuditResult {
  if (item.visual.audit_flagged) {
    return {
      ok: false,
      status: 'flagged',
      reason: item.visual.audit_note || 'Giáo viên đánh dấu cần sửa lại ảnh minh họa.'
    };
  }
  const hasExplicitSource =
    item.visual.kid_safe_verified ||
    item.visual.source_type === 'searched' ||
    item.visual.source_type === 'searched_external' ||
    item.visual.source_type === 'uploaded' ||
    Boolean(item.visual.svg_scene_id);

  if (hasExplicitSource) {
    return { ok: true, status: 'verified', reason: 'Đã xác minh hình ảnh phù hợp lứa tuổi.' };
  }

  const key = `${item.primary_label} ${item.secondary_label}`.toLowerCase();
  const matchedCurated = CURATED_SVG_CATALOG.some((e) =>
    e.keywords.some((kw) => key.includes(kw))
  );
  if (matchedCurated || subject === 'math' || subject === 'chemistry') {
    return { ok: true, status: 'verified', reason: 'Khớp cảnh minh họa 2D chuẩn chương trình.' };
  }

  if (item.visual.image_url && item.visual.image_url.includes('wikipedia')) {
    return {
      ok: false,
      status: 'needs_review',
      reason: 'Đang dùng ảnh tìm online tự động — nên kiểm tra hoặc đổi sang cảnh 2D.'
    };
  }

  return { ok: true, status: 'verified', reason: 'Đang dùng đồ họa 2D an toàn cho trẻ em.' };
}

// ============================================================================
// PUBLIC RENDERER: 3-TIER RESOLUTION PIPELINE
// ============================================================================

export function renderCartoonScene(
  item: LessonItem,
  subjectMeta?: Partial<LessonMeta>
): string {
  if (item.visual.custom_svg) {
    return item.visual.custom_svg;
  }
  if (item.visual.svg_scene_id) {
    const byId = renderCartoonSceneById(item.visual.svg_scene_id);
    if (byId) return byId;
  }

  const subj = (subjectMeta?.subject || 'english').toLowerCase();
  const key = `${item.primary_label} ${item.secondary_label} ${item.jar_bucket}`.toLowerCase();

  // Tier 1: Exact Curated SVG Scenes
  if (key.includes('mountain') || key.includes('vùng núi')) return sceneMountains();
  if (key.includes('village') || key.includes('làng')) return sceneVillage();
  if (key.includes('town') || key.includes('thị trấn')) return sceneTown();
  if (key.includes('city') || key.includes('thành phố')) return sceneCity();
  if (key.includes('computer room') || key.includes('tin học')) return sceneComputerRoom();
  if (key.includes('library') || key.includes('thư viện')) return sceneLibrary();
  if (key.includes('playground') || key.includes('sân chơi')) return scenePlayground();
  if (key.includes('garden') || key.includes('vườn')) return sceneGarden();
  if (key.includes('music room') || key.includes('âm nhạc')) return sceneMusicRoom();
  if (key.includes('art room') || key.includes('mỹ thuật')) return sceneArtRoom();
  const p = item.primary_label.trim().toLowerCase();
  if (p === 'subject') return sceneSubjectStack();
  if (p === 'timetable') return sceneTimetable();
  if (p === 'it') return sceneITSubject();
  if (p === 'ethics') return sceneEthics();
  if (p === 'why') return sceneWhyQuestion();
  if (p === 'because') return sceneBecauseIdea();
  if (p === 'painter') return sceneArtRoom();
  if (p === 'singer') return sceneSingerMic();
  if (p === 'scientist') return sceneChemistryFlask('#95D5B2');

  if (key.includes('timetable') || key.includes('thời khóa biểu')) return sceneTimetable();
  if (key.includes('maths') || key.includes('môn toán')) return sceneMathsSubject();
  if (key.includes('science') || key.includes('môn khoa học')) return sceneChemistryFlask('#72C3DC');
  if (key.includes('history') || key.includes('geography') || key.includes('lịch sử') || key.includes('địa lý')) return sceneHistoryGeography();
  if (key.includes('vietnamese') || key.includes('tiếng việt')) return sceneVietnameseSubject();
  if (key.includes('english') || key.includes('tiếng anh')) return sceneEnglishSubject();
  if (key.includes('ethics') || key.includes('đạo đức')) return sceneEthics();
  if (key.includes('physical education') || key.includes('môn thể dục')) return scenePESubject();
  if (key.includes('subject') || key.includes('môn học')) return sceneSubjectStack();
  if (key.includes('win the match') || key.includes('chiến thắng')) return sceneTrophyWin();
  if (key.includes('september') || key.includes('october') || key.includes('november') || key.includes('december')) return sceneTimetable();
  if (key.includes('tug of war') || key.includes('run a race') || key.includes('sports day')) return scenePESubject();
  if (key.includes('campsite') || key.includes('cắm trại')) return sceneCampsite();
  if (key.includes('zoo') || key.includes('sở thú')) return sceneZoo();
  if (key.includes('countryside') || key.includes('miền quê')) return sceneVillage();
  if (key.includes('yesterday') || key.includes('last weekend') || key.includes('last summer') || key.includes('was / were')) return scenePastTime();
  if (key.includes('bangkok') || key.includes('london') || key.includes('sydney') || key.includes('tokyo')) return sceneCity();
  if (key.includes('classroom') || key.includes('phòng học')) return sceneClassroom();
  if (key.includes('building') || key.includes('tòa nhà')) return sceneBuilding();
  if (key.includes('get up') || key.includes('go to bed') || key.includes('thức dậy') || key.includes('đi ngủ')) return sceneAlarmBed();
  if (key.includes('breakfast') || key.includes('lunch') || key.includes('dinner') || key.includes('ăn sáng') || key.includes('ăn trưa')) return sceneBreakfast();
  if (key.includes('wash') || key.includes('brush') || key.includes('rửa mặt') || key.includes('đánh răng')) return sceneWashBrush();
  if (key.includes('lemonade') || key.includes('nước chanh')) return sceneLemonade();
  if (key.includes('birthday') || key.includes('chips') || key.includes('grapes') || key.includes('jam') || key.includes('january') || key.includes('february') || key.includes('march') || key.includes('april')) return sceneBirthdayParty();
  if (key.includes('bike') || key.includes('kite') || key.includes('xe đạp') || key.includes('diều')) return sceneBikeKite();

  // Tier 2: Smart STEM & Keyword Scene Composer
  if (subj === 'math') {
    const fracMatch = item.primary_label.match(/(\d+)\s*\/\s*(\d+)/);
    if (fracMatch) {
      return sceneMathFraction(Number(fracMatch[1]), Number(fracMatch[2]));
    }
  }

  if (subj === 'chemistry') {
    if (key.includes('kim loại') || key.includes('metal') || key.includes('sắt') || key.includes('đồng')) {
      return sceneChemistryMetalMagnet();
    }
    return sceneChemistryFlask(key.includes('acid') || key.includes('axit') ? '#F28482' : '#72C3DC');
  }

  return sceneGeneralBackdrop(key);
}
