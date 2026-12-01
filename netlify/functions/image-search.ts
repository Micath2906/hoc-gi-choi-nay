const UNSAFE_OR_OFFTOPIC_REGEX =
  /(khỏa\s*thân|khoả\s*thân|trần\s*truồng|khiêu\s*dâm|gợi\s*cảm|đồ\s*lót|nội\s*y|biểu\s*tình|bạo\s*lực|máu\s*me|đánh\s*nhau|ma\s*túy|tử\s*thi|xác\s*chết|kinh\s*dị|ma\s*quỷ|người\s*lớn|18\+|\b(nude|naked|nudity|nudist|naturism|topless|shirtless|bikini|lingerie|underwear|bra|panties|breast|nipple|genital|erotic|porn|nsfw|sexy|sensual|fetish|strip|protest|demonstration|riot|horror|gore|blood|weapon|gun|knife|sword|death|dead|war|alcohol|beer|wine|cigarette|smoke|scary|zombie|demon|skull|grave|murder|crime|drugs|deit(?:y|ies)|goddess|mythology|anatomy|surgery|autopsy)\b|textlogo|\.svg\b)/i;

export default async (req: Request): Promise<Response> => {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS'
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 204, headers });
  }

  try {
    const url = new URL(req.url);
    const rawQ = (url.searchParams.get('q') || '').trim();
    const mode = (url.searchParams.get('mode') || 'cartoon').trim();
    const offset = Math.max(0, Number(url.searchParams.get('s') || '0') || 0);

    if (!rawQ) {
      return new Response(JSON.stringify({ results: [] }), { status: 200, headers });
    }

    const effectiveQuery =
      mode === 'cartoon' && !/cartoon|illustration|clipart|drawing/i.test(rawQ)
        ? `${rawQ} cute 2d cartoon illustration`
        : mode === 'photo' && !/photo/i.test(rawQ)
        ? `${rawQ} photo`
        : rawQ;

    const ua =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

    const initRes = await fetch(
      `https://duckduckgo.com/?q=${encodeURIComponent(effectiveQuery)}&iax=images&ia=images`,
      { headers: { 'User-Agent': ua } }
    );
    const html = await initRes.text();
    const vqdMatch =
      html.match(/vqd=([\d-]+)/) ||
      html.match(/vqd='([^']+)'/) ||
      html.match(/vqd:"([^"]+)"/);

    if (!vqdMatch?.[1]) {
      return new Response(JSON.stringify({ results: [], error: 'missing_vqd' }), {
        status: 200,
        headers
      });
    }

    const iUrl = `https://duckduckgo.com/i.js?l=us-en&o=json&q=${encodeURIComponent(
      effectiveQuery
    )}&vqd=${encodeURIComponent(vqdMatch[1])}&f=,,,&p=1&s=${offset}`;

    const imgRes = await fetch(iUrl, {
      headers: {
        'User-Agent': ua,
        Referer: 'https://duckduckgo.com/'
      }
    });

    if (!imgRes.ok) {
      return new Response(JSON.stringify({ results: [] }), { status: 200, headers });
    }

    const data = (await imgRes.json()) as {
      results?: Array<{
        title?: string;
        thumbnail?: string;
        image?: string;
        source?: string;
        url?: string;
      }>;
    };

    const results = (data.results || [])
      .filter((r) => Boolean(r.thumbnail || r.image))
      .filter((r) => !UNSAFE_OR_OFFTOPIC_REGEX.test(`${r.title || ''} ${r.image || ''} ${r.url || ''}`))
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

    return new Response(JSON.stringify({ results, nextOffset: offset + results.length }), {
      status: 200,
      headers
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ results: [], error: err instanceof Error ? err.message : 'search_failed' }),
      { status: 200, headers }
    );
  }
};
