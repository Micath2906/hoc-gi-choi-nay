import { LessonItem } from '../types/schema';

const ONLINE_IMG_CACHE_KEY = 'hgcn_online_img_cache_v5';
const inFlightRequests = new Map<string, Promise<string | null>>();

const WIKI_TOPIC_MAP: Record<string, string> = {
  // Unit 1
  'viet nam': 'Ha_Long_Bay',
  america: 'Statue_of_Liberty',
  australia: 'Sydney_Opera_House',
  britain: 'Big_Ben',
  japan: 'Mount_Fuji',
  malaysia: 'Petronas_Towers',
  singapore: 'Merlion',
  thailand: 'Wat_Arun',
  friendly: 'Friendship',
  helpful: 'Volunteering',
  clever: 'Jigsaw_puzzle',
  kind: 'Sharing',
  // Unit 2
  'get up': 'Alarm_clock',
  'wash my face': 'Hand_washing',
  'brush my teeth': 'Toothbrush',
  'have breakfast': 'Breakfast',
  'go to school': 'School_bus',
  'have lunch': 'School_meal',
  'have dinner': 'Dinner',
  'do homework': 'Homework',
  'watch tv': 'Television',
  'go to bed': 'Bed',
  // Unit 3
  'study at school': 'Classroom',
  'do housework': 'Broom',
  'listen to music': 'Headphones',
  'go to the bookshop': 'Bookstore',
  'visit my grandparents': 'Grandparent',
  // Unit 4
  chips: 'French_fries',
  grapes: 'Grape',
  jam: 'Fruit_preserves',
  lemonade: 'Lemonade',
  // Unit 5
  'ride a bike': 'Bicycle',
  'ride a horse': 'Horse',
  'roller skate': 'Roller_skating',
  swim: 'Swimming_(sport)',
  skip: 'Skipping_rope',
  'fly a kite': 'Kite',
  'play the guitar': 'Guitar',
  'play the piano': 'Piano',
  cook: 'Cooking',
  draw: 'Drawing',
  sing: 'Singing',
  dance: 'Dance',
  // Unit 6
  mountains: 'Mountain',
  village: 'Village',
  city: 'Skyline',
  town: 'Town',
  'computer room': 'Computer_lab',
  library: 'Library',
  playground: 'Playground',
  garden: 'Garden',
  building: 'School',
  classroom: 'Classroom',
  'music room': 'Music_education',
  'art room': 'Art_school',
  // Unit 7
  timetable: 'Timetable',
  subject: 'Textbook',
  vietnamese: 'Vietnamese_alphabet',
  english: 'English_language',
  'history and geography': 'Globe',
  maths: 'Mathematics',
  science: 'Laboratory',
  it: 'Desktop_computer',
  music: 'Musical_note',
  art: 'Painting',
  pe: 'Physical_education',
  ethics: 'Ethics',
  // Unit 8
  'favourite subject': 'School_bag',
  why: 'Question_mark',
  because: 'Incandescent_light_bulb',
  painter: 'Oil_painting',
  singer: 'Microphone',
  scientist: 'Laboratory',
  'english teacher': 'Blackboard',
  'maths teacher': 'Geometry',
  'it teacher': 'Personal_computer',
  'draw pictures': 'Watercolor_painting',
  'solve maths problems': 'Abacus',
  'read english stories': "Children's_literature",
  // Unit 9
  'sports day': 'Sports_day',
  'play badminton': 'Badminton',
  'play basketball': 'Basketball',
  'play football': 'Association_football',
  'play table tennis': 'Table_tennis',
  'play tug of war': 'Tug_of_war',
  'run a race': 'Sprint_(running)',
  'win the match': 'Trophy',
  // Unit 10
  'on the beach': 'Beach',
  'at the campsite': 'Campsite',
  'in the countryside': 'Rural_area',
  'at the zoo': 'Zoo',
  bangkok: 'Bangkok',
  london: 'London',
  sydney: 'Sydney',
  tokyo: 'Tokyo',
  // Unit 11-20 highlights
  street: 'Street',
  road: 'Road',
  flat: 'Apartment',
  farmer: 'Farmer',
  nurse: 'Nurse',
  actor: 'Actor',
  policeman: 'Police_officer',
  'in a hospital': 'Hospital',
  'in a factory': 'Factory',
  'on a farm': 'Farm',
  cinema: 'Movie_theater',
  'shopping centre': 'Shopping_mall',
  'swimming pool': 'Swimming_pool',
  gym: 'Gym',
  park: 'Park',
  sunny: 'Sunlight',
  rainy: 'Rain',
  windy: 'Wind',
  cloudy: 'Cloud',
  bakery: 'Bakery',
  pharmacy: 'Pharmacy',
  supermarket: 'Supermarket',
  'water park': 'Water_park',
  'traffic lights': 'Traffic_light',
  giraffe: 'Giraffe',
  hippo: 'Hippopotamus',
  lion: 'Lion',
  crocodile: 'Crocodile',
  peacock: 'Peafowl',
  gibbon: 'Gibbon',
  'put up a tent': 'Tent',
  'build a campfire': 'Campfire',
  'take a photo': 'Camera',
  'play card games': 'Playing_card'
};

function getCacheMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(ONLINE_IMG_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getCachedOnlineImage(primaryLabel: string): string | null {
  const key = primaryLabel.trim().toLowerCase();
  return getCacheMap()[key] || null;
}

export function setCachedOnlineImage(primaryLabel: string, url: string): void {
  try {
    const map = getCacheMap();
    map[primaryLabel.trim().toLowerCase()] = url;
    localStorage.setItem(ONLINE_IMG_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota
  }
}

async function fetchFromWikipediaArticles(query: string, offset = 0): Promise<string | null> {
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrnamespace=0&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
    const res = await fetch(searchUrl);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      index?: number;
      thumbnail?: { source?: string };
    }>;
    pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));
    const urls = pages
      .map((p) => p.thumbnail?.source)
      .filter(
        (u): u is string =>
          Boolean(u && /\.(jpe?g|png|webp)/i.test(u) && !/\.svg/i.test(u) && !/textlogo/i.test(u))
      );
    if (urls.length === 0) return null;
    return urls[offset % urls.length];
  } catch {
    return null;
  }
}

export async function resolveOnlineImageForItem(
  item: LessonItem,
  forceNextVariant = false
): Promise<string | null> {
  const key = item.primary_label.trim().toLowerCase();
  if (!forceNextVariant) {
    const cached = getCachedOnlineImage(key);
    if (cached) return cached;
  }

  if (!forceNextVariant && inFlightRequests.has(key)) {
    return inFlightRequests.get(key)!;
  }

  const task = (async () => {
    try {
      const wikiTitle =
        WIKI_TOPIC_MAP[key] ||
        Object.entries(WIKI_TOPIC_MAP)
          .sort((a, b) => b[0].length - a[0].length)
          .find(([k]) => key.includes(k))?.[1];

      // 1. Prefer matching 2D cartoon illustration from the whole Internet
      const cartoonQuery =
        key === 'it'
          ? 'computer class'
          : key === 'pe'
          ? 'physical education kids sports'
          : key === 'why'
          ? 'curious child question mark'
          : key === 'because'
          ? 'child lightbulb idea'
          : item.primary_label;

      // 1. User-triggered (🔄) or unmapped words search the whole Internet ("Google Mini")
      if (forceNextVariant || !wikiTitle) {
        const internetResults = await searchInternetImages(cartoonQuery, 'all', 0);
        if (internetResults.length > 0) {
          const idx = forceNextVariant ? Math.floor(Math.random() * Math.min(12, internetResults.length)) : 0;
          const chosen = internetResults[idx]?.url;
          if (chosen) {
            setCachedOnlineImage(key, chosen);
            return chosen;
          }
        }
      }

      // 2. Fast background hydration uses curated WIKI_TOPIC_MAP (doesn't rate-limit Google Mini)
      if (wikiTitle && !forceNextVariant) {
        const res = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`
        );
        if (res.ok) {
          const data = await res.json();
          const thumb = data?.thumbnail?.source as string | undefined;
          const title = String(data?.title || wikiTitle);
          const extract = String(data?.extract || '');
          if (
            thumb &&
            !/\.svg/i.test(thumb) &&
            !/textlogo/i.test(thumb) &&
            isKidSafeResult(title, thumb, extract)
          ) {
            setCachedOnlineImage(key, thumb);
            return thumb;
          }
        }
      }

      const searchTerm = wikiTitle ? wikiTitle.replace(/_/g, ' ') : item.primary_label;
      const offset = forceNextVariant ? Math.floor(Math.random() * 5) + 1 : 0;
      const articleUrl = await fetchFromWikipediaArticles(searchTerm, offset);
      if (articleUrl) {
        setCachedOnlineImage(key, articleUrl);
        return articleUrl;
      }
      return null;
    } finally {
      inFlightRequests.delete(key);
    }
  })();

  if (!forceNextVariant) {
    inFlightRequests.set(key, task);
  }
  return task;
}

export type InternetSearchFilter = 'cartoon' | 'all' | 'photo';

export interface InternetImageResult {
  id: string;
  title: string;
  url: string;
  thumbUrl: string;
  source: string;
  sourceLabel: string;
  attributionText: string;
}

export interface KidSearchChip {
  label: string;
  query: string;
}

const UNSAFE_OR_OFFTOPIC_REGEX =
  /(khỏa\s*thân|khoả\s*thân|trần\s*truồng|khiêu\s*dâm|gợi\s*cảm|đồ\s*lót|nội\s*y|biểu\s*tình|bạo\s*lực|máu\s*me|đánh\s*nhau|ma\s*túy|tử\s*thi|xác\s*chết|kinh\s*dị|ma\s*quỷ|người\s*lớn|18\+|\b(nude|naked|nudity|nudist|naturism|topless|shirtless|bikini|lingerie|underwear|bra|panties|breast|nipple|genital|erotic|porn|nsfw|sexy|sensual|fetish|strip|protest|demonstration|riot|horror|gore|blood|weapon|gun|knife|sword|death|dead|war|alcohol|beer|wine|cigarette|smoke|scary|zombie|demon|skull|grave|murder|crime|drugs|deit(?:y|ies)|goddess|mythology|anatomy|surgery|autopsy)\b|textlogo|\.svg\b)/i;

export function isKidSafeResult(title: string, url: string, extraText = ''): boolean {
  const combined = `${title || ''} ${url || ''} ${extraText || ''}`;
  return !UNSAFE_OR_OFFTOPIC_REGEX.test(combined);
}

export function buildKidFriendlySearchChips(baseWord: string, subject = 'english'): KidSearchChip[] {
  const w = String(baseWord || '').trim();
  if (!w) return [];
  const subj = (subject || 'english').toLowerCase();

  const chips: KidSearchChip[] = [
    { label: `🎨 ${w} illustration`, query: `${w} illustration` },
    { label: `🏫 ${w} school`, query: `${w} school` },
    { label: `👧 ${w} children`, query: `${w} children` }
  ];

  if (subj === 'chemistry' || subj === 'science') {
    chips.push({ label: `🔬 ${w} science`, query: `${w} science` });
  } else if (subj === 'math') {
    chips.push({ label: `📐 ${w} math`, query: `${w} math school` });
  } else {
    chips.push({ label: `🌿 ${w} nature`, query: `${w} nature` });
  }

  return chips;
}

const internetSearchCache = new Map<string, InternetImageResult[]>();

async function searchOpenverse(
  query: string,
  filter: InternetSearchFilter,
  page = 1
): Promise<InternetImageResult[]> {
  try {
    const catParam =
      filter === 'cartoon'
        ? '&category=illustration'
        : filter === 'photo'
        ? '&category=photograph'
        : '';
    const effectiveQ =
      filter === 'cartoon' && !/cartoon|illustration|clipart|drawing/i.test(query)
        ? `${query} illustration`
        : query;
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
      effectiveQ
    )}&page_size=24&page=${page}&mature=false${catParam}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const list = (data?.results || []) as Array<{
      id?: string;
      title?: string;
      url?: string;
      thumbnail?: string;
      creator?: string;
      license?: string;
    }>;
    return list
      .filter((x) => Boolean(x.url || x.thumbnail))
      .map((x, idx) => {
        const imgUrl = x.thumbnail || x.url || '';
        const title = (x.title || query).slice(0, 64);
        const creator = x.creator ? `by ${x.creator}` : 'Openverse';
        const lic = x.license ? ` (${x.license.toUpperCase()})` : '';
        return {
          id: `ov_${page}_${x.id || idx}`,
          title,
          url: imgUrl,
          thumbUrl: imgUrl,
          source: 'Openverse',
          sourceLabel: 'Openverse',
          attributionText: `${creator}${lic}`
        };
      })
      .filter((x) => Boolean(x.url) && isKidSafeResult(x.title, x.url));
  } catch {
    return [];
  }
}

async function searchWikipediaImages(
  query: string,
  lang: 'en' | 'vi'
): Promise<InternetImageResult[]> {
  try {
    const url = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrnamespace=0&gsrsearch=${encodeURIComponent(
      query
    )}&gsrlimit=10&prop=pageimages|extracts&exintro=1&explaintext=1&exchars=160&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      pageid?: number;
      index?: number;
      title?: string;
      extract?: string;
      thumbnail?: { source?: string };
    }>;
    pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));
    return pages
      .filter((p) => {
        const imgUrl = p.thumbnail?.source || '';
        const title = p.title || query;
        const extract = p.extract || '';
        return (
          Boolean(imgUrl) &&
          /\.(jpe?g|png|webp)/i.test(imgUrl) &&
          isKidSafeResult(title, imgUrl, extract)
        );
      })
      .map((p) => {
        const imgUrl = p.thumbnail?.source || '';
        const title = (p.title || query).slice(0, 64);
        const src = lang === 'en' ? 'Wikipedia EN' : 'Wikipedia VI';
        return {
          id: `wp_${lang}_${p.pageid || Math.random()}`,
          title,
          url: imgUrl,
          thumbUrl: imgUrl,
          source: src,
          sourceLabel: src,
          attributionText: `${src} / Wikimedia Commons`
        };
      });
  } catch {
    return [];
  }
}

async function searchWikimediaCommonsImages(
  query: string,
  filter: InternetSearchFilter,
  offset = 0
): Promise<InternetImageResult[]> {
  try {
    const safeExclusion = '-nude -naked -topless -bikini -nsfw -naturism';
    const q =
      filter === 'cartoon' && !/cartoon|illustration|clipart|drawing/i.test(query)
        ? `${query} illustration filetype:bitmap ${safeExclusion}`
        : `${query} filetype:bitmap ${safeExclusion}`;
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      q
    )}&gsrlimit=16&gsroffset=${offset}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=480&format=json&origin=*`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      pageid?: number;
      index?: number;
      title?: string;
      imageinfo?: Array<{ thumburl?: string; url?: string }>;
    }>;
    pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));
    return pages
      .map((p) => {
        const imgUrl = p.imageinfo?.[0]?.thumburl || p.imageinfo?.[0]?.url || '';
        const cleanTitle = (p.title || query).replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ').slice(0, 64);
        return {
          id: `wm_${offset}_${p.pageid || Math.random()}`,
          title: cleanTitle,
          url: imgUrl,
          thumbUrl: imgUrl,
          source: 'Wikimedia Commons',
          sourceLabel: 'Wikimedia',
          attributionText: 'Wikimedia Commons (Third-Party)'
        };
      })
      .filter(
        (x) =>
          Boolean(x.url) &&
          /\.(jpe?g|png|webp)/i.test(x.url) &&
          isKidSafeResult(x.title, x.url)
      );
  } catch {
    return [];
  }
}

async function searchArasaacCartoons(query: string): Promise<InternetImageResult[]> {
  try {
    const cleanQ = query
      .replace(/\b(room|day|subject|teacher)\b/gi, '')
      .trim() || query;
    const url = `https://api.arasaac.org/v1/pictograms/en/search/${encodeURIComponent(cleanQ)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      _id?: number;
      keywords?: Array<{ keyword?: string }>;
    }>;
    if (!Array.isArray(data)) return [];
    return data
      .slice(0, 12)
      .filter((p) => Boolean(p._id))
      .map((p) => {
        const kw = p.keywords?.[0]?.keyword || query;
        const imgUrl = `https://static.arasaac.org/pictograms/${p._id}/${p._id}_500.png`;
        return {
          id: `ara_${p._id}`,
          title: kw,
          url: imgUrl,
          thumbUrl: imgUrl,
          source: 'ARASAAC',
          sourceLabel: 'ARASAAC Cartoon',
          attributionText: 'ARASAAC Open Educational Pictograms (CC BY-NC-SA)'
        };
      })
      .filter((x) => isKidSafeResult(x.title, x.url));
  } catch {
    return [];
  }
}

async function searchIconifyColorful(query: string): Promise<InternetImageResult[]> {
  try {
    const url = `https://api.iconify.design/search?query=${encodeURIComponent(
      query
    )}&prefixes=noto,fluent-emoji-flat,twemoji,openmoji&limit=12`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = (await res.json()) as { icons?: string[] };
    return (data.icons || []).map((iconName, idx) => {
      const [prefix, name] = iconName.split(':');
      const imgUrl = `https://api.iconify.design/${prefix}/${name}.svg`;
      return {
        id: `ico_${idx}_${iconName}`,
        title: (name || query).replace(/-/g, ' '),
        url: imgUrl,
        thumbUrl: imgUrl,
        source: 'Iconify',
        sourceLabel: 'Iconify Art',
        attributionText: `Iconify (${prefix})`
      };
    });
  } catch {
    return [];
  }
}

async function searchInternetArchiveImages(query: string, offset = 0): Promise<InternetImageResult[]> {
  try {
    const page = Math.floor(offset / 10) + 1;
    const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(
      `${query} AND mediatype:image`
    )}&fl[]=identifier,title&rows=10&page=${page}&output=json`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = (await res.json()) as {
      response?: { docs?: Array<{ identifier?: string; title?: string }> };
    };
    return (data.response?.docs || [])
      .filter((d) => Boolean(d.identifier))
      .map((d) => {
        const imgUrl = `https://archive.org/services/img/${d.identifier}`;
        const title = String(d.title || query).slice(0, 64);
        return {
          id: `ia_${d.identifier}`,
          title,
          url: imgUrl,
          thumbUrl: imgUrl,
          source: 'Archive.org',
          sourceLabel: 'Archive.org',
          attributionText: 'Internet Archive Public Images'
        };
      })
      .filter((x) => isKidSafeResult(x.title, x.url));
  } catch {
    return [];
  }
}

export async function searchInternetImages(
  rawQuery: string,
  filter: InternetSearchFilter = 'cartoon',
  offset = 0
): Promise<InternetImageResult[]> {
  const query = String(rawQuery || '').trim();
  if (!query) return [];
  const cacheKey = `${filter}::${offset}::${query.toLowerCase()}`;
  if (internetSearchCache.has(cacheKey)) {
    return internetSearchCache.get(cacheKey)!;
  }

  const mappedTopic = WIKI_TOPIC_MAP[query.toLowerCase()]?.replace(/_/g, ' ');
  const effectiveQuery = mappedTopic || query;

  // Query multiple open, non-bot-gated Internet sources in parallel
  const [proxyRes, ara, ico, ia, wm, wpEn, wpVi] = await Promise.all([
    fetch(`/api/internet-images?q=${encodeURIComponent(query)}&mode=${encodeURIComponent(filter)}&s=${offset}`)
      .then(async (r) => {
        if (!r.ok || !(r.headers.get('content-type') || '').includes('application/json')) return [];
        const d = (await r.json()) as { results?: InternetImageResult[] };
        return (d.results || []).filter((x) => Boolean(x.url) && isKidSafeResult(x.title, x.url, x.attributionText));
      })
      .catch(() => [] as InternetImageResult[]),
    offset === 0 && filter !== 'photo' ? searchArasaacCartoons(query) : Promise.resolve([]),
    offset === 0 && filter !== 'photo' ? searchIconifyColorful(effectiveQuery) : Promise.resolve([]),
    filter !== 'cartoon' ? searchInternetArchiveImages(effectiveQuery, offset) : Promise.resolve([]),
    searchWikimediaCommonsImages(effectiveQuery, filter, offset),
    offset === 0 && filter !== 'cartoon' ? searchWikipediaImages(effectiveQuery, 'en') : Promise.resolve([]),
    offset === 0 && filter !== 'cartoon' ? searchWikipediaImages(query, 'vi') : Promise.resolve([])
  ]);

  const seen = new Set<string>();
  const combined: InternetImageResult[] = [];
  for (const item of [...proxyRes, ...ara, ...ico, ...ia, ...wpEn, ...wpVi, ...wm]) {
    if (!seen.has(item.url)) {
      seen.add(item.url);
      combined.push(item);
    }
  }

  internetSearchCache.set(cacheKey, combined);
  return combined;
}
