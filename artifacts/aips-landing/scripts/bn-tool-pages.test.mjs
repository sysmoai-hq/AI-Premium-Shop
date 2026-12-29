import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildPages, buildToolIndex, bnTaka, DESCRIPTION_MAX, pairTableErrors } from "./generate-bn-tool-pages.mjs";
import { renderHubToolLinks, renderPage } from "./prerender-bn-tool-pages.mjs";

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

test("descriptions fit the build limit, so none is cut off with an ellipsis", () => {
  const products = [{ slug: "x-bangladesh", tier: "Pro", price: 123490, requestPrice: false }];
  for (const tool of ["X", "ChatGPT", "Google Gemini (Google AI Pro)", "Semrush AI Writing Assistant and Content Toolkit"]) {
    const { pages } = buildPages({ pages: [{ ...source.pages[0], tool }] }, products, sitemap);
    const { description } = pages[0];
    assert.ok(description.length <= DESCRIPTION_MAX, `${description.length}: ${description}`);
    assert.ok(description.startsWith(`${tool} বাংলাদেশে টাকায় কিনুন, ${bnTaka(123490)} থেকে।`), description);
    assert.doesNotMatch(description, /…|\.\.\./);
  }
  const unpriced = buildPages(source, [{ slug: "x-bangladesh", tier: "Pro", price: 5, requestPrice: true }], sitemap).pages[0].description;
  assert.ok(unpriced.length <= DESCRIPTION_MAX && unpriced.includes("দাম WhatsApp-এ জানুন"), unpriced);
});

const rows = [{ slug: "x-bangladesh", tier: "Pro", price: 1390, requestPrice: false, accessType: "personal" }];
const retired = [{ source: "/x-bangladesh", destination: "/products", permanent: true }];
const unpairedSource = { pages: [{ ...source.pages[0], enRoute: null }] };

test("an English page that redirects fails, even while the sitemap still lists it", () => {
  const { errors } = buildPages(source, rows, sitemap, retired);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /English page \/x-bangladesh redirects to \/products/);
});

test("enRoute null publishes the Bangla page without an English pair", () => {
  const { pages, errors } = buildPages(unpairedSource, rows, "", retired);
  assert.deepEqual(errors, []);
  assert.equal(pages[0].enRoute, null);
});

test("the hreflang table has to match the Bangla pages", () => {
  const paired = { key: "x", route: "/x-bangladesh-bn", enRoute: "/x-bangladesh" };
  const unpaired = { key: "y", route: "/y-bangladesh-bn", enRoute: null };
  const table = { "/x-bangladesh": "/x-bangladesh-bn", "/x-bangladesh-bn": "/x-bangladesh" };
  assert.deepEqual(pairTableErrors([paired, unpaired], table), []);
  assert.equal(pairTableErrors([paired], { "/x-bangladesh-bn": "/x-bangladesh" }).length, 1, "one direction missing");
  assert.equal(
    pairTableErrors([unpaired], { "/y-bangladesh": "/y-bangladesh-bn", "/y-bangladesh-bn": "/y-bangladesh" }).length,
    1,
    "a page without a pair is still listed",
  );
  assert.equal(pairTableErrors([paired], table, [{ source: "/x-bangladesh/", destination: "/products" }]).length, 1, "a listed route redirects");
});

const template =
  '<html lang="en"><head><title>t</title><meta name="description" content="d" /><meta property="og:locale" content="en_BD" />' +
  '<link rel="canonical" href="https://aipremiumshop.com/" /><link rel="alternate" hreflang="en-BD" href="https://aipremiumshop.com/" />' +
  '</head><body><div id="root"></div></body></html>';

test("a paired page links its English page and declares the three hreflang tags", () => {
  const html = renderPage(template, buildPages(source, rows, sitemap).pages[0]);
  assert.equal(html.match(/<link rel="alternate" hreflang=/g).length, 3);
  assert.ok(html.includes('<link rel="alternate" hreflang="bn-BD" href="https://aipremiumshop.com/x-bangladesh-bn" />'));
  assert.ok(html.includes('<link rel="alternate" hreflang="en-BD" href="https://aipremiumshop.com/x-bangladesh" />'));
  assert.ok(html.includes('<link rel="alternate" hreflang="x-default" href="https://aipremiumshop.com/x-bangladesh" />'));
  assert.ok(html.includes('<a href="/x-bangladesh" hreflang="en">English page</a>'));
});

test("a page without an English pair has no hreflang tag and no English link", () => {
  const html = renderPage(template, buildPages(unpairedSource, rows, sitemap).pages[0]);
  assert.ok(!html.includes("hreflang"));
  assert.ok(!html.includes("English page"));
  assert.ok(!html.includes("null"));
  assert.ok(html.includes('<link rel="canonical" href="https://aipremiumshop.com/x-bangladesh-bn" />'));
  assert.ok(html.includes('<html lang="bn-BD"'));
});

test("a page named after one plan does not claim its price as the brand's lowest", () => {
  const { pages } = JSON.parse(readFileSync(new URL("../data/bn-tool-pages.json", import.meta.url), "utf8"));
  // ChatGPT Go costs less than Plus, so this page has to say which plan it sells.
  assert.equal(pages.find((page) => page.productSlug === "chatgpt-plus-bangladesh").tool, "ChatGPT Plus");
});

test("the /bn list carries each Bangla page's route and name, in page order, and nothing else", () => {
  const two = { pages: [source.pages[0], { ...source.pages[0], key: "y", tool: "Y", route: "/y-bangladesh-bn" }] };
  const { pages, errors } = buildPages(two, [{ slug: "x-bangladesh", tier: "Pro", price: 1 }], sitemap);
  assert.deepEqual(errors, []);
  assert.deepEqual(buildToolIndex(pages), [
    { route: "/x-bangladesh-bn", tool: "X" },
    { route: "/y-bangladesh-bn", tool: "Y" },
  ]);
});

test("the static /bn list links every Bangla page and escapes its text", () => {
  const html = renderHubToolLinks({ h2: "ক & খ", intro: "গ <ঘ>" }, [
    { route: "/x-bangladesh-bn", tool: "X & Y" },
    { route: "/y-bangladesh-bn", tool: "Y" },
  ]);
  assert.ok(html.includes("<h2>ক &amp; খ</h2>"));
  assert.ok(html.includes("<p>গ &lt;ঘ&gt;</p>"));
  assert.ok(html.includes('<li><a href="/x-bangladesh-bn">X &amp; Y</a></li>'));
  assert.ok(html.includes('<li><a href="/y-bangladesh-bn">Y</a></li>'));
  assert.equal(html.match(/<a /g).length, 2);
});

test("the /bn copy file has the heading, intro and fold label of the list", () => {
  const home = JSON.parse(readFileSync(new URL("../data/bn-homepage.json", import.meta.url), "utf8"));
  for (const key of ["h2", "intro", "more"]) assert.ok(home.toolPages[key].trim(), key);
});
