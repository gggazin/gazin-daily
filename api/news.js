// Vercel serverless function — proxies GNews API to avoid browser CORS restrictions.
// Required env var: GNEWS_API_KEY (set in Vercel project settings or .env.local)
// GNews free tier: 100 req/day, max 10 articles per request.

const GNEWS_BASE = 'https://gnews.io/api/v4/search';

export default async function handler(req, res) {
    const { q, max = '5' } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Missing required query parameter: q' });
    }

    const apiKey = process.env.GNEWS_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'News API key not configured' });
    }

    const url = new URL(GNEWS_BASE);
    url.searchParams.set('q', q);
    url.searchParams.set('lang', 'en');
    url.searchParams.set('max', Math.min(Number(max), 10).toString());
    url.searchParams.set('sortby', 'publishedAt');
    url.searchParams.set('apikey', apiKey);

    try {
        const upstream = await fetch(url.toString());

        if (!upstream.ok) {
            const text = await upstream.text();
            console.error('GNews error:', upstream.status, text);
            return res.status(502).json({ error: 'Upstream news API error', status: upstream.status });
        }

        const data = await upstream.json();

        // Cache at CDN edge for 1 hour to protect free-tier quota
        res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
        res.setHeader('Content-Type', 'application/json');
        return res.status(200).json({ articles: data.articles || [] });

    } catch (err) {
        console.error('news handler error:', err);
        return res.status(500).json({ error: 'Internal error fetching news' });
    }
}
