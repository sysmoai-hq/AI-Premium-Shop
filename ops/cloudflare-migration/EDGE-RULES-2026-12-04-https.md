# Edge rule: http -> https on the apex (2026-12-04)

Finding: an SEO audit on 2026-12-04 found `http://aipremiumshop.com/` (and every page) answering **200** over plain http, with no redirect. HSTS is sent, but browsers ignore it over http and the domain is not preloaded, so search engines could reach two copies of every page.

Change: `wwwRedirect()` in `worker/edge.mjs` now also redirects the apex over plain http to `https://aipremiumshop.com` (path and query kept; 301 for GET/HEAD, 308 for other methods). The www rule is unchanged. Other hosts (localhost, previews) are untouched. Tests: `node --test worker/edge.test.mjs` (11 pass).

Reach: pages and /api/* run through the Worker (`run_worker_first` since 2026-12-02), so they redirect. Static files excluded from `run_worker_first` (/assets/*, images, .txt, .xml…) are still served over http by the assets layer; for those, Cloudflare's "Always Use HTTPS" zone setting is the complete fix. That is a dashboard change and needs Emon's approval; this pull request does not change any Cloudflare setting.

Checks after deploy (GET only):
```
curl -s -o /dev/null -D - http://aipremiumshop.com/products | grep -i -E "^HTTP|^location"   # 301, https://aipremiumshop.com/products
curl -s -o /dev/null -D - https://aipremiumshop.com/products | grep -i "^HTTP"              # 200, no loop
curl -s -o /dev/null -D - http://www.aipremiumshop.com/bn | grep -i -E "^HTTP|^location"     # 301, https://aipremiumshop.com/bn
```
Rollback: revert the commit (or `wrangler rollback`).
