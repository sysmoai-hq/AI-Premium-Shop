#!/usr/bin/env node
// Post-deploy check for AI Premium Shop (finding F-008).
//
// After `wrangler deploy` this proves that the site people can reach is the
// build that was just pushed, not an older one and not an error page:
//   1. GET /.well-known/aips-build.json until its `git_sha` equals the commit
//      that was deployed (a new version needs a moment to reach every edge).
//   2. GET four representative routes; each must answer 200 with an HTML page
//      that has the app root, a title that names the shop, and none of the
//      "paused / disabled deployment" markers.
//
// GET only. It never calls /api/*. Exit 1 (loudly) on any failure.
//
// Usage:
//   node scripts/post-deploy-check.mjs --site https://aipremiumshop.com --sha <commit>
//   options: --attempts 12  --delay-ms 10000

export const ROUTES = ["/", "/services", "/bn", "/product/higgsfield-ai-bangladesh"];
export const BRAND = "AI Premium Shop";
const BAD_MARKERS = [/DEPLOYMENT_DISABLED/i, /deployment (is temporarily )?paused/i];

const sleepReal = (ms) => new Promise((r) => setTimeout(r, ms));

export function shaMatches(live, expected) {
  if (typeof live !== "string" || typeof expected !== "string" || expected.length < 7) return false;
  const a = live.trim().toLowerCase();
  const b = expected.trim().toLowerCase();
  return a.length > 0 && (a === b || (b.length < 40 && a.startsWith(b)));
}

/** Waits (retrying) until the live build file reports `sha`. Returns the build file. */
export async function checkBuildIdentity({ site, sha, fetchImpl = fetch, attempts = 12, delayMs = 10000, sleep = sleepReal, log = () => {} }) {
  let last = "no response";
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const res = await fetchImpl(`${site}/.well-known/aips-build.json`, { headers: { "Cache-Control": "no-cache" } });
      if (res.status !== 200) {
        last = `HTTP ${res.status}`;
      } else {
        const build = await res.json();
        if (shaMatches(build.git_sha, sha)) {
          log(`build identity OK on attempt ${i}: git_sha ${build.git_sha}`);
          return build;
        }
        last = `live git_sha is ${build.git_sha}, expected ${sha}`;
      }
    } catch (error) {
      last = `request failed: ${error.message}`;
    }
    log(`attempt ${i}/${attempts}: ${last}`);
    if (i < attempts) await sleep(delayMs);
  }
  throw new Error(`build identity check failed after ${attempts} attempts: ${last}`);
}

/** Fetches each route once and returns a list of problems (empty list = all good). */
export async function checkRoutes({ site, routes = ROUTES, fetchImpl = fetch }) {
  const problems = [];
  for (const route of routes) {
    try {
      const res = await fetchImpl(`${site}${route}`, { headers: { "Cache-Control": "no-cache" } });
      const html = await res.text();
      if (res.status !== 200) {
        problems.push(`${route}: HTTP ${res.status}`);
        continue;
      }
      if (!/text\/html/i.test(res.headers.get("content-type") ?? "")) problems.push(`${route}: content-type is not text/html`);
      if (!/id=["']root["']/.test(html)) problems.push(`${route}: no app root element in the HTML`);
      const title = /<title>([^<]*)<\/title>/i.exec(html)?.[1] ?? "";
      if (!title.includes(BRAND)) problems.push(`${route}: title "${title}" does not name ${BRAND}`);
      for (const bad of BAD_MARKERS) if (bad.test(html)) problems.push(`${route}: page carries a paused or disabled deployment marker`);
    } catch (error) {
      problems.push(`${route}: request failed: ${error.message}`);
    }
  }
  return problems;
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, "");
    out[key] = argv[i + 1];
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const site = (args.site ?? "").replace(/\/+$/, "");
  const sha = args.sha ?? "";
  if (!/^https:\/\/[^/]+$/.test(site) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(site)) {
    console.error("usage: post-deploy-check.mjs --site https://host --sha <commit> [--attempts N] [--delay-ms N]");
    process.exitCode = 2;
    return;
  }
  if (sha.length < 7) {
    console.error("post-deploy-check: --sha is required (the commit that was deployed)");
    process.exitCode = 2;
    return;
  }
  const log = (m) => console.log(`[post-deploy] ${m}`);
  try {
    await checkBuildIdentity({
      site, sha, log,
      attempts: Number(args.attempts ?? 12),
      delayMs: Number(args["delay-ms"] ?? 10000),
    });
    const problems = await checkRoutes({ site });
    if (problems.length) throw new Error(`route checks failed:\n  - ${problems.join("\n  - ")}`);
    log(`PASS: ${ROUTES.length} routes answer 200 on ${site}`);
  } catch (error) {
    console.error(`[post-deploy] FAIL: ${error.message}`);
    console.error("[post-deploy] The deploy went out but the live site does not look right. Roll back with `wrangler rollback` (see the header of aips-cloudflare-deploy.yml).");
    // exitCode, not process.exit(): lets open sockets close (process.exit can abort on Windows).
    process.exitCode = 1;
  }
}

// Run only when started directly, not when the test file imports the helpers.
if (process.argv[1]?.endsWith("post-deploy-check.mjs")) {
  await main();
}
