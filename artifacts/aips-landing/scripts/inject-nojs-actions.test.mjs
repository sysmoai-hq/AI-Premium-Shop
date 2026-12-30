// Run with: node --test scripts/inject-nojs-actions.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  banglaVersionOf, BANGLA_LABEL, inject, isBangla, isRestricted, nojsBlock, routeOf, WHATSAPP_HREF, NAV_LINKS,
} from "./inject-nojs-actions.mjs";

const page = (body) => `<html><body><div id="root"><div id="prerender-shell">${body}</div></div></body></html>`;

test("adds navigation and a real WhatsApp anchor at the top of the shell", () => {
  const out = inject(page("<main><h1>Pricing</h1></main>"));
  assert.ok(out.includes(`<div id="prerender-shell"><main>${nojsBlock()}<h1>Pricing</h1>`));
  assert.match(out, /<a href="https:\/\/wa\.me\/8801865385348\?text=[^"]+">Confirm current details on WhatsApp<\/a>/);
  for (const [href, label] of NAV_LINKS) assert.ok(out.includes(`<a href="${href}">${label}</a>`));
});

test("is idempotent: a page that already has the block is left alone", () => {
  const once = inject(page("<main><h1>x</h1></main>"));
  assert.equal(inject(once), null);
});

test("pages without a shell and Bangla pages are left alone", () => {
  assert.equal(inject("<html><body><div id=\"root\"></div></body></html>"), null);
  const bangla = page("<main><h1>বাংলাদেশে প্রিমিয়াম AI টুলস — কাজ অনুযায়ী সঠিক প্ল্যান বুঝে নিন</h1></main>");
  assert.equal(isBangla("বাংলাদেশে প্রিমিয়াম AI টুলস — কাজ অনুযায়ী সঠিক প্ল্যান বুঝে নিন"), true);
  assert.equal(inject(bangla), null);
});

test("the message is the one the footer already uses and carries no placeholder", () => {
  assert.ok(decodeURIComponent(WHATSAPP_HREF).includes("confirm the current details for an AI tool before payment"));
  assert.doesNotMatch(nojsBlock(), /\{\{|BDT ___|\[[A-Za-z /]+\]/);
});

test("a restricted informational page gets the navigation but never a direct order link", () => {
  const body = "<main><h1>Provider</h1><p>No current purchasable AI Premium Shop plan is published for this product.</p></main>";
  assert.equal(isRestricted(body), true);
  const out = inject(page(body));
  assert.ok(out.includes("data-nojs-nav"));
  assert.doesNotMatch(out, /wa.me/);
});

test("an English page with one Bangla paragraph is still English", () => {
  const english = "<main><h1>Cartesia</h1>" + "<p>Published plan prices start from the listed amount; confirm access and terms before payment.</p>".repeat(6) + "<p>বাংলাদেশে প্রিমিয়াম AI টুলস — কাজ অনুযায়ী সঠিক প্ল্যান বুঝে নিন</p></main>";
  assert.equal(isBangla(english), false);
  assert.ok(inject(page(english)).includes("data-nojs-nav"));
});

const langLink = (href) => `<p data-nojs-lang><a href="${href}" hreflang="bn-BD" lang="bn">${BANGLA_LABEL}</a></p>`;

test("an English page with a Bangla version links to it, between the navigation and the order link", () => {
  const out = inject(page("<main><h1>Figma</h1></main>"), "/figma-bangladesh-bn");
  assert.equal(out, page(`<main>${nojsBlock(false, "/figma-bangladesh-bn")}<h1>Figma</h1></main>`));
  assert.ok(out.includes(`</nav>${langLink("/figma-bangladesh-bn")}<p data-nojs-order>`));
  assert.equal(out.split("data-nojs-lang").length - 1, 1);
});

test("a page without a Bangla version gets no language link", () => {
  assert.doesNotMatch(nojsBlock(), /data-nojs-lang/);
  assert.doesNotMatch(inject(page("<main><h1>Pricing</h1></main>")), /data-nojs-lang/);
  assert.doesNotMatch(inject(page("<main><h1>Pricing</h1></main>"), null), /data-nojs-lang/);
});

test("a restricted page with a Bangla version gets the language link and still no order link", () => {
  const body = "<main><h1>Provider</h1><p>No current purchasable AI Premium Shop plan is published for this product.</p></main>";
  const out = inject(page(body), "/provider-bn");
  assert.ok(out.includes(`</nav>${langLink("/provider-bn")}<h1>Provider</h1>`));
  assert.doesNotMatch(out, /wa.me/);
});

test("a Bangla page is left alone even when a Bangla version is passed", () => {
  const bangla = page("<main><h1>বাংলাদেশে প্রিমিয়াম AI টুলস — কাজ অনুযায়ী সঠিক প্ল্যান বুঝে নিন</h1></main>");
  assert.equal(inject(bangla, "/x-bn"), null);
});

test("the Bangla version comes from the hreflang table, for English pages only", () => {
  const pairs = {
    "/": "/bn", "/bn": "/",
    "/product/figma-bangladesh": "/figma-bangladesh-bn", "/figma-bangladesh-bn": "/product/figma-bangladesh",
  };
  assert.equal(banglaVersionOf("/", pairs), "/bn");
  assert.equal(banglaVersionOf("/product/figma-bangladesh", pairs), "/figma-bangladesh-bn");
  assert.equal(banglaVersionOf("/bn", pairs), null);
  assert.equal(banglaVersionOf("/figma-bangladesh-bn", pairs), null);
  assert.equal(banglaVersionOf("/pricing", pairs), null);
});

test("in the real table every pair runs both ways, between one English and one Bangla page", () => {
  const pairs = JSON.parse(readFileSync(new URL("../src/lib/hreflang-pairs.json", import.meta.url), "utf8"));
  const english = Object.keys(pairs).filter((route) => banglaVersionOf(route) !== null);
  assert.ok(english.length > 0);
  assert.equal(english.length * 2, Object.keys(pairs).length);
  for (const route of english) {
    const bangla = banglaVersionOf(route);
    assert.ok(bangla === "/bn" || bangla.endsWith("-bn"), `${route} -> ${bangla}`);
    assert.equal(pairs[bangla], route, `${bangla} must pair back to ${route}`);
  }
});

test("a built file maps to the route it is served at", () => {
  assert.equal(routeOf("index.html"), "/");
  assert.equal(routeOf("bn/index.html"), "/bn");
  assert.equal(routeOf("product/figma-bangladesh/index.html"), "/product/figma-bangladesh");
  assert.equal(routeOf("product\\figma-bangladesh\\index.html"), "/product/figma-bangladesh");
});

test("the language link never turns an English page into a Bangla one", () => {
  assert.match(BANGLA_LABEL, /^[\u0980-\u09FF ]+$/);
  // The added block is mostly Latin letters, so it cannot lift a page over the 40% line.
  assert.equal(isBangla(nojsBlock(true, "/x-bn")), false);
  const shortest = inject(page("<main><h1>Figma</h1></main>"), "/x-bn");
  assert.equal(isBangla(shortest), false);
});
