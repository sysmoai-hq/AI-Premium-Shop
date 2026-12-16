import test from "node:test";
import assert from "node:assert/strict";
import { buildPages, bnTaka } from "./generate-bn-tool-pages.mjs";

const sitemap = "<loc>https://aipremiumshop.com/x-bangladesh</loc>";
const source = { pages: [{ key: "x", rank: 1, tool: "X", productSlug: "x-bangladesh", enRoute: "/x-bangladesh", route: "/x-bangladesh-bn", what: "w", uses: ["u"], limits: ["l"] }] };

test("prices come only from the projection rows of that product", () => {
  const products = [
    { slug: "x-bangladesh", tier: "Pro", price: 1390, requestPrice: false, accessType: "personal" },
    { slug: "other-bangladesh", tier: "Pro", price: 9, requestPrice: false },
  ];
  const { pages, errors } = buildPages(source, products, sitemap);
  assert.deepEqual(errors, []);
  assert.deepEqual(pages[0].plans, [{ tier: "Pro", priceText: `${bnTaka(1390)}/মাস` }]);
  assert.match(pages[0].faq[0].a, /৳১,৩৯০/);
});

test("a request-price plan shows no number", () => {
  const { pages } = buildPages(source, [{ slug: "x-bangladesh", tier: "Pro", price: 500, requestPrice: true }], sitemap);
  assert.equal(pages[0].plans[0].priceText, "দাম WhatsApp-এ");
});

test("a product the projection does not publish fails the build", () => {
  const { errors } = buildPages(source, [], sitemap);
  assert.equal(errors.length, 1);
});

test("a route without -bn or an English page outside the sitemap fails", () => {
  const bad = { pages: [{ ...source.pages[0], route: "/x-bn-page", enRoute: "/missing" }] };
  const { errors } = buildPages(bad, [{ slug: "x-bangladesh", tier: "Pro", price: 1 }], sitemap);
  assert.equal(errors.length, 2);
});

test("titles fit the 68-character site limit", () => {
  const long = { pages: [{ ...source.pages[0], tool: "Google Gemini (Google AI Pro)" }] };
  const { pages } = buildPages(long, [{ slug: "x-bangladesh", tier: "Pro", price: 1 }], sitemap);
  assert.ok(pages[0].title.length <= 68, pages[0].title);
});
