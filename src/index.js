/**
 * Company ticker search — Cloudflare Worker.
 *
 * `searchCompanies` has no data source wired up yet, so it returns no results.
 * When a real ticker API is supplied, replace its body with a fetch to that API
 * and keep returning results shaped as [{ name, ticker, exchange }] so the
 * frontend is unchanged.
 */

function searchCompanies(query) {
  return [];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/search") {
      const query = url.searchParams.get("q") ?? "";
      return Response.json(
        { query, results: searchCompanies(query) },
        { headers: { "cache-control": "no-store" } },
      );
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
