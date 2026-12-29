// Run with: node --test worker/edge.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { wwwRedirect, trailingSlashRedirect, noStoreOnNotFound, APEX_HOST, WWW_HOST } from "./edge.mjs";

const req = (url, method = "GET") => new Request(url, { method });

test("www host redirects to the apex with 301 and keeps path and query", () => {
  const res = wwwRedirect(req("https://www.aipremiumshop.com/about?x=1&y=2"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/about?x=1&y=2");
});

test("www root and HEAD", () => {
  const res = wwwRedirect(req("https://www.aipremiumshop.com/", "HEAD"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/");
});

test("host name case does not matter", () => {
  const res = wwwRedirect(req("https://WWW.AIPremiumShop.com/bn"));
  assert.equal(res?.headers.get("location"), "https://aipremiumshop.com/bn");
});

test("a POST is redirected with 308 so the method is kept", () => {
  const res = wwwRedirect(req("https://www.aipremiumshop.com/api/feedback", "POST"));
  assert.equal(res.status, 308);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/api/feedback");
});

test("an http www request goes straight to https on the apex", () => {
  const res = wwwRedirect(req("http://www.aipremiumshop.com:8080/x"));
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/x");
});

test("plain http on the apex redirects to https with 301 and keeps path and query", () => {
  const res = wwwRedirect(req("http://aipremiumshop.com/products?tab=ai&x=1"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/products?tab=ai&x=1");
});

test("plain http POST on the apex gets 308", () => {
  const res = wwwRedirect(req("http://aipremiumshop.com/api/feedback", "POST"));
  assert.equal(res.status, 308);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/api/feedback");
});

test("the https target of an http redirect is not redirected again", () => {
  const target = wwwRedirect(req("http://aipremiumshop.com/bn")).headers.get("location");
  assert.equal(target, "https://aipremiumshop.com/bn");
  assert.equal(wwwRedirect(req(target)), null);
});

test("the apex and other hosts are never redirected (no loop)", () => {
  assert.equal(wwwRedirect(req(`https://${APEX_HOST}/about`)), null);
  assert.equal(wwwRedirect(req("https://example.com/about")), null);
  assert.equal(wwwRedirect(req("https://www.aipremiumshop.com.evil.example/about")), null);
  assert.equal(wwwRedirect(req("http://localhost:8787/about")), null);
  // the redirect target must itself pass through without another redirect
  const target = wwwRedirect(req(`https://${WWW_HOST}/p`)).headers.get("location");
  assert.equal(wwwRedirect(req(target)), null);
});

test("a 404 becomes no-store even when it was immutable", () => {
  const upstream = new Response("not found", {
    status: 404,
    headers: { "Cache-Control": "public, max-age=31536000, immutable", "Content-Type": "text/html" },
  });
  const res = noStoreOnNotFound(upstream);
  assert.equal(res.status, 404);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(res.headers.get("content-type"), "text/html");
});

test("200 and 304 responses are left exactly as they were", async () => {
  const ok = new Response("body", { status: 200, headers: { "Cache-Control": "public, max-age=31536000, immutable" } });
  assert.equal(noStoreOnNotFound(ok), ok);
  assert.equal(ok.headers.get("cache-control"), "public, max-age=31536000, immutable");
  const notModified = new Response(null, { status: 304, headers: { "Cache-Control": "public, max-age=0, must-revalidate" } });
  assert.equal(noStoreOnNotFound(notModified), notModified);
});

test("a trailing slash is removed with 301 and the query is kept", () => {
  const res = trailingSlashRedirect(req("https://aipremiumshop.com/products/?q=chatgpt&x=1"));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://aipremiumshop.com/products?q=chatgpt&x=1");
  const head = trailingSlashRedirect(req("https://aipremiumshop.com/blog/cartesia-ai-bangladesh-guide/", "HEAD"));
  assert.equal(head.status, 301);
  assert.equal(head.headers.get("location"), "https://aipremiumshop.com/blog/cartesia-ai-bangladesh-guide");
});

test("several trailing slashes collapse in one hop and the target is not redirected again", () => {
  const target = trailingSlashRedirect(req("https://aipremiumshop.com/bn///")).headers.get("location");
  assert.equal(target, "https://aipremiumshop.com/bn");
  assert.equal(trailingSlashRedirect(req(target)), null);
});

test("the root, pages without a slash, /api/* and non-GET requests are left alone", () => {
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com/")), null);
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com/?utm_source=x")), null);
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com/products")), null);
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com/api/feedback/")), null);
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com/products/", "POST")), null);
  assert.equal(trailingSlashRedirect(req("https://aipremiumshop.com//")), null);
});

test("a trailing-slash redirect never leaves the site", () => {
  const res = trailingSlashRedirect(req("https://aipremiumshop.com//example.com/"));
  assert.equal(new URL(res.headers.get("location")).hostname, "aipremiumshop.com");
  // previews and localhost keep their own origin
  assert.equal(trailingSlashRedirect(req("http://localhost:8787/about/")).headers.get("location"), "http://localhost:8787/about");
});

test("a WhatsApp press is answered with an empty 204 and the press count keeps nothing", async () => {
  const { onRequest } = await import("../functions/api/wa-click.js");
  const url = "https://aipremiumshop.com/api/wa-click/chatgpt-go-bangladesh";
  const res = onRequest({ request: req(url, "POST") });
  assert.equal(res.status, 204);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(await res.text(), "");
  assert.equal(onRequest({ request: req(url) }).status, 405);
});
