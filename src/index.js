/**
 * Company ticker search — Cloudflare Worker.
 *
 * Proxies queries to the muns.io stock search API and reshapes each match
 * into { name, ticker, exchange } so the frontend stays unchanged.
 */

const SEARCH_API_URL = "https://devde.muns.io/stock/search";
const USER_INDEX = 124;

async function searchCompanies(query, env) {
  if (!query) return [];

  const res = await fetch(SEARCH_API_URL, {
    method: "POST",
    headers: {
      accept: "*/*",
      "content-type": "application/json",
      authorization: `Bearer ${env.MUNS_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({ query, user_index: USER_INDEX }),
  });

  if (!res.ok) {
    throw new Error(`Stock search API responded ${res.status}`);
  }

  const payload = await res.json();
  const results = payload?.data?.results ?? {};

  return Object.entries(results).map(([ticker, fields]) => {
    const [country, name, sector] = Array.isArray(fields) ? fields : [];
    return {
      ticker,
      name: name ?? ticker,
      exchange: [country, sector].filter(Boolean).join(" · "),
    };
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/search") {
      const query = url.searchParams.get("q") ?? "";
      try {
        const results = await searchCompanies(query, env);
        return Response.json(
          { query, results },
          { headers: { "cache-control": "no-store" } },
        );
      } catch {
        return Response.json(
          { query, results: [], error: "Search is unavailable" },
          { status: 502, headers: { "cache-control": "no-store" } },
        );
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
