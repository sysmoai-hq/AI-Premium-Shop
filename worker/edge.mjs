// Edge rules for AI Premium Shop, kept in a module of their own so they can be
// tested with plain `node --test` (no build, no Cloudflare runtime needed).
//
// 1. www -> apex and http -> https: one canonical origin (finding F-020; the
//    http half added 2026-12-04 after an SEO audit found http://aipremiumshop.com
//    serving every page with 200, so Google could index two copies).
// 2. A 404 is never cacheable: `_headers` marks everything under /assets/* as
//    `immutable`, and Cloudflare applies that rule to the 404 page too, so a
//    chunk that is missing during a deploy would be remembered as missing for a
//    year (finding F-021).
// 3. A trailing slash is removed with a permanent redirect. The assets layer
//    (html_handling = "drop-trailing-slash") already sends /products/ to
//    /products, but with a temporary 307, which tells search engines to keep
//    the old address (SEO backlog item 25, 2026-12-08).

export const APEX_HOST = "aipremiumshop.com";
export const WWW_HOST = `www.${APEX_HOST}`;

/**
 * Returns a redirect Response to https://aipremiumshop.com when the request is
 * for the www host, or for the apex over plain http; otherwise null. Path and
 * query string are kept. GET and HEAD get 301; other methods get 308 so a POST
 * is never turned into a GET. Other hosts (localhost, previews) are untouched.
 */
export function wwwRedirect(request) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const isWww = host === WWW_HOST;
  const isPlainHttpApex = host === APEX_HOST && url.protocol === "http:";
  if (!isWww && !isPlainHttpApex) return null;
  url.protocol = "https:";
  url.hostname = APEX_HOST;
  url.port = "";
  const safeMethod = request.method === "GET" || request.method === "HEAD";
  return new Response(null, {
    status: safeMethod ? 301 : 308,
    headers: { Location: url.toString(), "Cache-Control": "public, max-age=3600" },
  });
}

/**
 * Returns a 301 to the same URL without its trailing slash(es) for a GET or
 * HEAD page request, otherwise null. The root path, /api/* and other methods
 * are untouched; the query string is kept. The Location is always an absolute
 * URL on the request's own origin, so a path such as //example.com/ cannot
 * send the visitor to another site.
 */
export function trailingSlashRedirect(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  const { pathname } = url;
  if (pathname.length < 2 || !pathname.endsWith("/")) return null;
  if (pathname === "/api/" || pathname.startsWith("/api/")) return null;
  const trimmed = pathname.replace(/\/+$/, "");
  // A path made only of slashes ("//") is left to the assets layer.
  if (!trimmed) return null;
  return new Response(null, {
    status: 301,
    headers: { Location: `${url.origin}${trimmed}${url.search}`, "Cache-Control": "public, max-age=3600" },
  });
}

/**
 * Returns the response unchanged unless it is a 404; a 404 gets
 * `Cache-Control: no-store` so no browser or CDN keeps it.
 */
export function noStoreOnNotFound(response) {
  if (response.status !== 404) return response;
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
