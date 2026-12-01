import { LessonItem, LessonMeta } from '../types/schema';

export const STYLE_VERSION = 'v2';

export const LOCKED_STYLE_SUFFIX =
  ', cute 2D storybook cartoon illustration, full-bleed scene filling the frame, thick dark espresso-brown ink outlines (#3B281E), warm cel-shaded colors, clean composition, no text, no letters, no numbers, no labels, no watermarks.';

const SCENE_EXPANSIONS: Record<string, string> = {
  // Unit 6 & School facilities (distinct scenes!)
  mountains: 'a small cozy schoolhouse with a red tiled roof nestled among green rolling mountains, pine trees, and soft clouds',
  village: 'a peaceful countryside village with thatched cottages, green rice fields, a dirt path, and bamboo trees',
  city: 'a bustling modern city skyline with tall glass skyscrapers, wide avenues, colorful cars, and bright streetlights',
  town: 'a quiet small town street with low-rise brick shops, leafy sidewalk trees, bicycles, and a cozy bakery',
  building: 'a tall multi-story school building with rows of sunlit arched windows, a clock on the facade, and a front courtyard',
  'computer room': 'a cozy school computer lab with rows of desktop monitors on wooden desks, colorful chairs, and a whiteboard in front',
  garden: 'a lush school garden with blooming flowerbeds, green bushes, a small wooden fence, and a winding stone path',
  playground: 'a sunny school playground with a colorful curved slide, swings, a seesaw, and soft green grass',
  library: 'a warm school library with tall wooden bookshelves filled with colorful books, a reading table, and a cozy lamp',
  classroom: 'a bright elementary classroom with wooden desks, a green chalkboard, globe, and sunlit windows',
  'music room': 'a cheerful school music room with a grand piano, acoustic guitars on a stand, and a drum set',
  'art room': 'a creative school art studio with wooden easels, colorful paintbrushes in jars, and framed landscape paintings',
  // Unit 1 & Countries
  'viet nam': 'Ha Long Bay limestone islands with a wooden junk boat, pink lotus flowers, and a smiling child in a conical hat',
  america: 'the Statue of Liberty, a yellow city taxi, and a sunny harbor skyline',
  australia: 'a friendly kangaroo hopping on green grass near the Sydney Opera House by the blue harbor',
  britain: 'Big Ben clock tower beside a red double-decker bus and a classic red telephone booth',
  japan: 'snow-capped Mount Fuji surrounded by pink cherry blossom trees and a red wooden torii gate',
  malaysia: 'the Petronas Twin Towers framed by lush tropical palm trees under a sunny sky',
  singapore: 'the Merlion fountain statue spouting water into Marina Bay with green waterfront trees',
  thailand: 'a golden temple pagoda beside a smiling baby elephant wearing a colorful flower garland',
  friendly: 'two cheerful school friends smiling and waving happily together at the school gate',
  helpful: 'a kind student helping a classmate pick up dropped books on a school hallway floor',
  clever: 'a bright student solving a colorful geometric puzzle at a wooden desk with a glowing lightbulb above',
  kind: 'a caring child sharing a bright umbrella with a friend in a gentle spring drizzle',
  // Unit 2 & Daily routines
  'get up': 'a cheerful child stretching awake in a cozy bed beside a ringing retro alarm clock and sunny window',
  'wash my face': 'a child splashing fresh water and soap bubbles on their face at a ceramic bathroom sink',
  'brush my teeth': 'a smiling child brushing their teeth with a colorful toothbrush and minty foam in front of a mirror',
  'have breakfast': 'a sunny breakfast table with a plate of sunny-side-up egg, toast, and a glass of warm milk',
  'go to school': 'a happy student wearing a backpack walking along a tree-lined path toward a welcoming school',
  'have lunch': 'a neat school lunch tray with rice, vegetables, fruit, and a juice box on a cafeteria table',
  'do homework': 'a focused student writing in a notebook at a tidy wooden desk with a warm desk lamp',
  'go to bed': 'a peaceful bedroom at night with a child sleeping under a cozy star-patterned blanket',
  // School subjects & teachers
  'english teacher': 'a friendly smiling teacher holding an English storybook beside a globe and a chalkboard',
  'maths teacher': 'a cheerful teacher pointing at colorful geometric shapes and a ruler on a sunny classroom board',
  'it teacher': 'a friendly teacher helping a student at a bright school computer desk with a monitor',
  painter: 'a joyful artist wearing a colorful apron painting a sunny landscape on a wooden easel',
  singer: 'a cheerful young singer smiling on a bright stage with a microphone and floating music notes',
  scientist: 'a friendly kid-safe scientist in a white coat holding a bubbling blue glass flask in a bright lab',
  'draw pictures': 'a happy child drawing colorful flowers and hills with crayons and paintbrushes at an art table',
  'solve maths problems': 'a smiling student using colorful wooden blocks, a ruler, and a notebook to solve a puzzle',
  'read english stories': 'a cozy child sitting by a sunny window reading an illustrated storybook',
  ethics: 'two smiling elementary students sharing books and helping each other with a warm heart motif',
  why: 'a curious cartoon owl wearing glasses beside a friendly big golden question mark on a sunny desk',
  because: 'a bright glowing lightbulb shining above an open storybook on a warm wooden desk'
};

const UNSAFE_WORDS_REGEX =
  /\b(blood|gore|weapon|gun|knife|sword|kill|dead|death|horror|scary|monster|zombie|demon|alcohol|beer|wine|cigarette|smoke|naked|nude|violence|fight|war|explosion)\b/gi;

export function sanitizeKidSafeScene(text: string): string {
  return String(text || '')
    .replace(UNSAFE_WORDS_REGEX, 'friendly storybook')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Translates any vocabulary word, phrase, or concept into a specific visual scene
 * before wrapping it in the locked 2D storybook cartoon style directive.
 */
export function buildItemVisualPrompt(
  item: Pick<LessonItem, 'primary_label' | 'secondary_label'>,
  subjectMeta?: Pick<LessonMeta, 'subject' | 'grade_or_age'>,
  customScene?: string
): string {
  const cleanCustom = (customScene || '').trim();
  const primary = (item.primary_label || '').trim();
  const secondary = (item.secondary_label || '').trim();
  const lowerKey = primary.toLowerCase();

  let sceneDescription = sanitizeKidSafeScene(cleanCustom);
  if (!sceneDescription) {
    sceneDescription =
      SCENE_EXPANSIONS[lowerKey] ||
      Object.entries(SCENE_EXPANSIONS)
        .sort((a, b) => b[0].length - a[0].length)
        .find(([k]) => lowerKey.includes(k))?.[1] ||
      '';
  }

  if (!sceneDescription) {
    const safePrimary = sanitizeKidSafeScene(primary);
    const safeSecondary = sanitizeKidSafeScene(secondary);
    const subj = subjectMeta?.subject || 'english';
    if (subj === 'math') {
      sceneDescription = `a child-friendly visual math concept scene illustrating ${safePrimary} (${safeSecondary}) with wooden geometric blocks, measuring tools, and colorful shapes on a warm desk`;
    } else if (subj === 'chemistry') {
      sceneDescription = `a kid-safe science laboratory scene illustrating ${safePrimary} (${safeSecondary}) with glass flasks, magnifying glass, and natural elements`;
    } else {
      sceneDescription = `a warm, child-friendly everyday scene clearly showing ${safePrimary} (${safeSecondary}) with recognizable objects, gentle colors, and cheerful action`;
    }
  }

  return `${sceneDescription}${LOCKED_STYLE_SUFFIX}`;
}

export function buildVisualPrompt(
  item: Pick<LessonItem, 'primary_label' | 'secondary_label'>,
  subject = 'english',
  customScene?: string
): string {
  return buildItemVisualPrompt(item, { subject, grade_or_age: '' }, customScene);
}
