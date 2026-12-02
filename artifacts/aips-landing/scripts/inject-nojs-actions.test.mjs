// Run with: node --test scripts/inject-nojs-actions.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { inject, isBangla, isRestricted, nojsBlock, WHATSAPP_HREF, NAV_LINKS } from "./inject-nojs-actions.mjs";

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
