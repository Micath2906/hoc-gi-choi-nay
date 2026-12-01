import { defineConfig, Plugin } from 'vite';

const UNSAFE_OR_OFFTOPIC_REGEX =
  /(khỏa\s*thân|khoả\s*thân|trần\s*truồng|khiêu\s*dâm|gợi\s*cảm|đồ\s*lót|nội\s*y|biểu\s*tình|bạo\s*lực|máu\s*me|đánh\s*nhau|ma\s*túy|tử\s*thi|xác\s*chết|kinh\s*dị|ma\s*quỷ|người\s*lớn|18\+|\b(nude|naked|nudity|nudist|naturism|topless|shirtless|bikini|lingerie|underwear|bra|panties|breast|nipple|genital|erotic|porn|nsfw|sexy|sensual|fetish|strip|protest|demonstration|riot|horror|gore|blood|weapon|gun|knife|sword|death|dead|war|alcohol|beer|wine|cigarette|smoke|scary|zombie|demon|skull|grave|murder|crime|drugs|deit(?:y|ies)|goddess|mythology|anatomy|surgery|autopsy)\b|textlogo|\.svg\b)/i;

const serverSearchCache = new Map<string, { ts: number; results: unknown[] }>();
let ddgQueue: Promise<unknown> = Promise.resolve();
let lastDdgCall = 0;

function enqueueDdg<T>(fn: () => Promise<T>): Promise<T> {
  const next = ddgQueue.then(async () => {
    const elapsed = Date.now() - lastDdgCall;
    if (elapsed < 350) {
      await new Promise((r) => setTimeout(r, 350 - elapsed));
    }
    lastDdgCall = Date.now();
    return fn();
  });
  ddgQueue = next.catch(() => undefined);
  return next;
}

async function queryAllInternetImages(rawQ: string, mode: string, offset: number) {
  const cacheKey = `${mode}::${offset}::${rawQ.toLowerCase()}`;
  const cached = serverSearchCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 1000 * 60 * 30) {
    return cached.results;
  }

  return enqueueDdg(async () => {
    const cachedAgain = serverSearchCache.get(cacheKey);
    if (cachedAgain && Date.now() - cachedAgain.ts < 1000 * 60 * 30) {
      return cachedAgain.results;
    }

    const effectiveQuery =
      mode === 'cartoon' && !/cartoon|illustration|clipart|drawing/i.test(rawQ)
        ? `${rawQ} cute 2d cartoon illustration`
        : mode === 'photo' && !/photo/i.test(rawQ)
        ? `${rawQ} photo`
        : rawQ;

    const ua =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 400));
      const initRes = await fetch(
        `https://duckduckgo.com/?q=${encodeURIComponent(effectiveQuery)}&iax=images&ia=images`,
        { headers: { 'User-Agent': ua } }
      );
      const html = await initRes.text();
      const vqdMatch =
        html.match(/vqd=([\d-]+)/) ||
        html.match(/vqd='([^']+)'/) ||
        html.match(/vqd:"([^"]+)"/);

      if (!vqdMatch?.[1]) continue;

      const iUrl = `https://duckduckgo.com/i.js?l=us-en&o=json&q=${encodeURIComponent(
        effectiveQuery
      )}&vqd=${encodeURIComponent(vqdMatch[1])}&f=,,,&p=1&s=${offset}`;

      const imgRes = await fetch(iUrl, {
        headers: {
          'User-Agent': ua,
          Referer: 'https://duckduckgo.com/'
        }
      });
      if (!imgRes.ok) continue;

      const data = (await imgRes.json()) as {
        results?: Array<{
          title?: string;
          thumbnail?: string;
          image?: string;
          source?: string;
          url?: string;
        }>;
      };

      const mapped = (data.results || [])
        .filter((r) => Boolean(r.thumbnail || r.image))
        .filter((r) => {
          const checkText = `${r.title || ''} ${r.image || ''} ${r.url || ''}`;
          return !UNSAFE_OR_OFFTOPIC_REGEX.test(checkText);
        })
        .map((r, idx) => {
          let host = r.source || 'Internet';
          try {
            if (r.url) host = new URL(r.url).hostname.replace(/^www\./, '');
          } catch {
            // keep source
          }
          return {
            id: `net_${offset}_${idx}`,
            title: (r.title || rawQ).slice(0, 68),
            thumbUrl: r.thumbnail || r.image || '',
            url: r.thumbnail || r.image || '',
            source: host,
            sourceLabel: host,
            attributionText: `${host} (Internet SafeSearch)`
          };
        });
      if (mapped.length > 0) {
        serverSearchCache.set(cacheKey, { ts: Date.now(), results: mapped });
        return mapped;
      }
    }
    return [];
  });
}

function internetImageSearchPlugin(): Plugin {
  return {
    name: 'internet-image-search-proxy',
    configureServer(server) {
      server.middlewares.use('/api/internet-images', async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const q = (url.searchParams.get('q') || '').trim();
          const mode = (url.searchParams.get('mode') || 'cartoon').trim();
          const offset = Math.max(0, Number(url.searchParams.get('s') || '0') || 0);
          if (!q) {
            res.end(JSON.stringify({ results: [] }));
            return;
          }
          const results = await queryAllInternetImages(q, mode, offset);
          res.end(JSON.stringify({ results, nextOffset: offset + results.length }));
        } catch (err) {
          res.end(
            JSON.stringify({
              results: [],
              error: err instanceof Error ? err.message : 'search_failed'
            })
          );
        }
      });
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [internetImageSearchPlugin()],
  server: {
    port: 5173,
    host: true
  }
});
