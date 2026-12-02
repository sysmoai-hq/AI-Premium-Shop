// Run with: node --test scripts/post-deploy-check.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { execFile } from "node:child_process";
import { checkBuildIdentity, checkRoutes, shaMatches, ROUTES } from "./post-deploy-check.mjs";

const SHA = "d773271fa6588243f17d95f4d63c88c1e35be4df";
const page = (title = "Home | AI Premium Shop") => `<!doctype html><html><head><title>${title}</title></head><body><div id="root"></div></body></html>`;

function startServer({ buildSha = SHA, pages = {}, defaults = {} } = {}) {
  const server = http.createServer((req, res) => {
    if (req.url === "/.well-known/aips-build.json") {
      res.setHeader("content-type", "application/json");
      return res.end(JSON.stringify({ git_sha: buildSha }));
    }
    const body = pages[req.url] ?? defaults.body ?? page();
    res.statusCode = defaults.status ?? 200;
    res.setHeader("content-type", defaults.type ?? "text/html; charset=utf-8");
    res.end(body);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ server, site: `http://127.0.0.1:${server.address().port}` })));
}
const stop = ({ server }) => new Promise((r) => server.close(r));
// async on purpose: the test server lives in this process, so a blocking spawn would hang it
const exec = (args) => new Promise((resolve) => execFile(process.execPath, ["scripts/post-deploy-check.mjs", ...args], { encoding: "utf8" }, (err, stdout, stderr) => resolve({ status: err ? err.code : 0, stdout, stderr })));
const run = (site, sha) => exec(["--site", site, "--sha", sha, "--attempts", "2", "--delay-ms", "10"]);

test("shaMatches: full, short, case, and mismatches", () => {
  assert.equal(shaMatches(SHA, SHA), true);
  assert.equal(shaMatches(SHA.toUpperCase(), SHA), true);
  assert.equal(shaMatches(SHA, "d773271"), true);
  assert.equal(shaMatches(SHA, "d773270"), false);
  assert.equal(shaMatches("", ""), false);
  assert.equal(shaMatches(undefined, SHA), false);
  assert.equal(shaMatches(SHA, "d77"), false);
});

test("good site passes: identity matches and all routes are fine", async () => {
  const s = await startServer();
  try {
    const out = await run(s.site, SHA);
    assert.equal(out.status, 0, out.stdout + out.stderr);
    assert.match(out.stdout, /PASS: 4 routes/);
  } finally { await stop(s); }
});

test("an old build is rejected after the retries (SHA differs)", async () => {
  const s = await startServer({ buildSha: "0".repeat(40) });
  try {
    const out = await run(s.site, SHA);
    assert.equal(out.status, 1);
    assert.match(out.stderr, /build identity check failed/);
    assert.match(out.stderr, /wrangler rollback/);
  } finally { await stop(s); }
});

test("identity retries until the new version appears", async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return new Response(JSON.stringify({ git_sha: calls < 3 ? "a".repeat(40) : SHA }), { status: 200 });
  };
  const build = await checkBuildIdentity({ site: "https://x.test", sha: SHA, fetchImpl, attempts: 5, delayMs: 0, sleep: async () => {} });
  assert.equal(build.git_sha, SHA);
  assert.equal(calls, 3);
});

test("a paused or disabled deployment page fails the route check", async () => {
  const s = await startServer({ defaults: { body: "<html><title>x</title>DEPLOYMENT_DISABLED</html>" } });
  try {
    const problems = await checkRoutes({ site: s.site });
    assert.ok(problems.some((p) => /disabled deployment marker/.test(p)), problems.join("\n"));
    assert.ok(problems.some((p) => /does not name AI Premium Shop/.test(p)));
  } finally { await stop(s); }
});

test("non-200, wrong type, missing root or wrong title are all reported", async () => {
  let s = await startServer({ defaults: { status: 402 } });
  try { assert.equal((await checkRoutes({ site: s.site })).length, ROUTES.length); } finally { await stop(s); }
  s = await startServer({ defaults: { type: "application/json" } });
  try { assert.ok((await checkRoutes({ site: s.site })).length >= ROUTES.length); } finally { await stop(s); }
  s = await startServer({ pages: { "/bn": "<html><title>AI Premium Shop</title><body></body></html>" } });
  try {
    const problems = await checkRoutes({ site: s.site });
    assert.deepEqual(problems, ["/bn: no app root element in the HTML"]);
  } finally { await stop(s); }
});

test("a missing --sha or a bad --site exits 2 without any request", async () => {
  assert.equal((await exec(["--site", "https://aipremiumshop.com"])).status, 2);
  assert.equal((await exec(["--site", "ftp://x", "--sha", SHA])).status, 2);
});
