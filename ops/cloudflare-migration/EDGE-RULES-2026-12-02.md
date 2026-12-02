# Edge rules: www redirect, 404 caching, favicon (2026-12-02)

Findings F-020 (www answers 200), F-021 (a missing `/assets/*` file returns a 404 marked `immutable`), F-066 (no `/favicon.ico`). Code: `worker/edge.mjs`, wired in `worker/index.js`; tests: `worker/edge.test.mjs` (run by the `ssot` CI job).

## What this change does on its own (no Cloudflare setting changes)
| Item | Result | Proof |
|---|---|---|
| `/favicon.ico` | New file in `public/`: a standard ICO that wraps the two existing favicon PNGs (16 and 32 px) byte for byte. No new artwork. | local `wrangler dev`: 200, `image/vnd.microsoft.icon` |
| www redirect and 404 `no-store` logic | Written and unit-tested in `worker/edge.mjs` (8 tests). Ready, but **not reached** with today's routing, see below. | `node --test worker/edge.test.mjs` |

## Why the Worker code is not enough by itself
`wrangler.toml` has `run_worker_first = ["/api/*"]` and `not_found_handling = "404-page"`. Cloudflare answers every static file, every page and every missing file (with the 404 page) from the assets layer and never calls `worker/index.js` for them. A local run of the built site under `wrangler dev` (workerd, no Cloudflare login) confirmed it: a missing `/assets/nope.js` still returned `404` with `cache-control: public, max-age=31536000, immutable`, and a `www` request is not redirected. So proposal 08's "5 lines at the top of the Worker" does nothing until the Worker runs for those requests.

## Options (owner decision; nothing here is switched on by this pull request)
1. **www redirect, recommended: a Cloudflare Redirect Rule in the dashboard** (Rules, Redirect Rules): if host equals `www.aipremiumshop.com`, dynamic redirect to `concat("https://aipremiumshop.com", http.request.uri.path)`, status 301, preserve query string. Costs no Worker request, no deploy, can be switched off in one click.
2. **404 `no-store`: a Response Header Transform Rule** in the dashboard: when the response status is 404, set `Cache-Control: no-store`. Same properties as above. (Check the rule editor accepts the response status field before relying on it.)
3. **Repo only: widen `run_worker_first`** so the code in this pull request runs. Locally verified with scratch configs, not merged here:
   - `["/api/*", "/assets/*"]`: missing asset gives `404` + `no-store`; existing asset still `200` + `immutable`. Every hashed file request then runs the Worker (about 25 per page view).
   - `true` (everything): adds the www redirect (`301` to the apex with path and query kept; a POST gets `308`) and `no-store` on every 404 page. Every request runs the Worker.
   Worker requests are billed and, on the free plan, limited (requests over the limit get a 429). Choose this only after checking the plan and expected traffic.

## Not done, with reasons
- Trailing-slash `307` to `301`/`308` (F-066): the redirect comes from Cloudflare's `html_handling = "drop-trailing-slash"`; the setting has no status option. It could only be changed by the Worker running first (option 3) or a dashboard rule.
- "Keep the previous release's hashed files for one deploy": a Workers static-assets deploy replaces the whole asset set; keeping old files means copying them into the next build output and is a separate design change.

## Checks to run after any of the options goes live (GET only)
```
curl -s -o /dev/null -D - https://www.aipremiumshop.com/about | grep -i -E "^HTTP|^location"   # 301, Location https://aipremiumshop.com/about
curl -s -o /dev/null -D - https://aipremiumshop.com/assets/nope.js | grep -i -E "^HTTP|^cache-control"   # 404, no-store
curl -s -o /dev/null -D - https://aipremiumshop.com/favicon.ico | grep -i -E "^HTTP|^content-type"      # 200, image
curl -s -o /dev/null -D - https://aipremiumshop.com/about | grep -i "^HTTP"                              # 200: no redirect loop
```
Rollback: delete the dashboard rule, or `wrangler rollback`.

## Applied (2 Dec 2026, later): option 3, narrowed
`wrangler.toml` now has `run_worker_first = ["/*", "!/assets/*", "!/images/*", "!/generated/*", "!/*.png", "!/*.jpg", "!/*.svg", "!/*.ico", "!/*.webp", "!/*.txt", "!/*.xml", "!/*.webmanifest"]`: pages and /api/* go through the Worker; static files do not (so hashed assets are not billed as Worker requests). Result: www redirects to the apex (301; 308 for non-GET), 404 pages are `no-store`. A missing `/assets/*` file is still served by the assets layer as an immutable 404: that one still needs the dashboard Response Header rule (option 2) or accepting it (the hashed name never comes back).
Local proof (wrangler dev, same build, old vs new config, 34 paths x GET/HEAD, bodies for 8): status, CSP, security headers, legacy redirects and the trailing-slash 307 identical; the only difference is `no-store` on 404 pages.
Rollback: revert the commit that changed run_worker_first (or `wrangler rollback`).
