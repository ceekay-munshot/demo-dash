/**
 * Company ticker search — Cloudflare Worker.
 *
 * COMPANIES below is placeholder data so the search box is fully usable now.
 * When the real ticker API is supplied, replace the body of `searchCompanies`
 * with a fetch to that API and keep the response shape
 * ({ query, results: [{ name, ticker, exchange }] }) so the frontend is unchanged.
 */

const COMPANIES = [
  { name: "Apple Inc.", ticker: "AAPL", exchange: "NASDAQ" },
  { name: "Microsoft Corporation", ticker: "MSFT", exchange: "NASDAQ" },
  { name: "Alphabet Inc.", ticker: "GOOGL", exchange: "NASDAQ" },
  { name: "Amazon.com, Inc.", ticker: "AMZN", exchange: "NASDAQ" },
  { name: "NVIDIA Corporation", ticker: "NVDA", exchange: "NASDAQ" },
  { name: "Meta Platforms, Inc.", ticker: "META", exchange: "NASDAQ" },
  { name: "Tesla, Inc.", ticker: "TSLA", exchange: "NASDAQ" },
  { name: "Berkshire Hathaway Inc.", ticker: "BRK.B", exchange: "NYSE" },
  { name: "JPMorgan Chase & Co.", ticker: "JPM", exchange: "NYSE" },
  { name: "Visa Inc.", ticker: "V", exchange: "NYSE" },
  { name: "Mastercard Incorporated", ticker: "MA", exchange: "NYSE" },
  { name: "The Walt Disney Company", ticker: "DIS", exchange: "NYSE" },
  { name: "Netflix, Inc.", ticker: "NFLX", exchange: "NASDAQ" },
  { name: "The Coca-Cola Company", ticker: "KO", exchange: "NYSE" },
  { name: "PepsiCo, Inc.", ticker: "PEP", exchange: "NASDAQ" },
  { name: "McDonald's Corporation", ticker: "MCD", exchange: "NYSE" },
  { name: "Nike, Inc.", ticker: "NKE", exchange: "NYSE" },
  { name: "Intel Corporation", ticker: "INTC", exchange: "NASDAQ" },
  { name: "Advanced Micro Devices, Inc.", ticker: "AMD", exchange: "NASDAQ" },
  { name: "The Boeing Company", ticker: "BA", exchange: "NYSE" },
  { name: "Walmart Inc.", ticker: "WMT", exchange: "NYSE" },
  { name: "Exxon Mobil Corporation", ticker: "XOM", exchange: "NYSE" },
  { name: "Pfizer Inc.", ticker: "PFE", exchange: "NYSE" },
  { name: "Johnson & Johnson", ticker: "JNJ", exchange: "NYSE" },
  { name: "Bank of America Corporation", ticker: "BAC", exchange: "NYSE" },
  { name: "Salesforce, Inc.", ticker: "CRM", exchange: "NYSE" },
  { name: "Adobe Inc.", ticker: "ADBE", exchange: "NASDAQ" },
  { name: "Oracle Corporation", ticker: "ORCL", exchange: "NYSE" },
  { name: "Uber Technologies, Inc.", ticker: "UBER", exchange: "NYSE" },
  { name: "Starbucks Corporation", ticker: "SBUX", exchange: "NASDAQ" },
  { name: "PayPal Holdings, Inc.", ticker: "PYPL", exchange: "NASDAQ" },
  { name: "Spotify Technology S.A.", ticker: "SPOT", exchange: "NYSE" },
  { name: "Airbnb, Inc.", ticker: "ABNB", exchange: "NASDAQ" },
  { name: "Shopify Inc.", ticker: "SHOP", exchange: "NYSE" },
  { name: "International Business Machines Corporation", ticker: "IBM", exchange: "NYSE" },
];

function searchCompanies(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return COMPANIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) || c.ticker.toLowerCase().includes(q),
  ).slice(0, 10);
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
