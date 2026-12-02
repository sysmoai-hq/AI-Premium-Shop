// Run with: node --test scripts/apply-media-slots.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { filledSlots, candidateSlots, applyAsset } from "./apply-media-slots.mjs";

const slotsFile = JSON.parse(readFileSync(new URL("../data/media/slots.json", import.meta.url), "utf8"));
const manifestFile = JSON.parse(readFileSync(new URL("../data/media/manifest.json", import.meta.url), "utf8"));

const asset = (over = {}) => ({
  id: "cat-ai-voice-header-v1", kind: "CATEGORY_HERO", publicationStatus: "APPROVED", mimeType: "image/webp", width: 1200, height: 630,
  publicUri: "https://media.aipremiumshop.com/v2/category/ai-voice-music/header-1200.3f9a1c2b.webp", altEn: "Headphones and a drawn sound wave on a desk.", ...over,
});
const link = (over = {}) => ({ mediaId: "cat-ai-voice-header-v1", entityType: "category", entityKey: "ai-voice-music", placement: "header", ...over });
const manifest = (a, l) => ({ assets: [a], links: [l] });

const PRODUCT = `<html><head>
    <meta property="og:image" content="https://aipremiumshop.com/images/og/default-og.png" />
    <meta name="twitter:image" content="https://aipremiumshop.com/images/og/default-og.png" />
    <script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Cartesia","url":"https://aipremiumshop.com/product/cartesia-bangladesh"}</script>
    <script type="application/ld+json">{"@type":"BreadcrumbList"}</script>
  </head><body><div id="root"><div id="prerender-shell"><main><nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/ai-voice-music">ai-voice-music</a> › Cartesia</nav></main></div></div></body></html>`;

test("the real registry has no filled slot yet, and the slot file lists 15 slots", () => {
  assert.equal(filledSlots(manifestFile, slotsFile).size, 0);
  assert.equal(slotsFile.slots.length, 15);
  assert.equal(new Set(slotsFile.slots.map((s) => s.id)).size, 15);
});

test("a product page falls back to its category slot, then the product template", () => {
  assert.deepEqual(candidateSlots("/product/cartesia-bangladesh", PRODUCT), [
    "product:cartesia-bangladesh:hero", "category:ai-voice-music:header", "template:product:share",
  ]);
  assert.deepEqual(candidateSlots("/", ""), ["template:home:share"]);
  assert.deepEqual(candidateSlots("/ai-voice-music", ""), ["category:ai-voice-music:header"]);
  assert.deepEqual(candidateSlots("/pricing", ""), []);
});

test("a filled slot sets og:image, twitter:image, size, alt and the Product image", () => {
  const filled = filledSlots(manifest(asset(), link()), slotsFile);
  const out = applyAsset(PRODUCT, filled.get("category:ai-voice-music:header"));
  assert.match(out, /og:image" content="https:\/\/media\.aipremiumshop\.com\/v2\/category\/ai-voice-music\/header-1200\.3f9a1c2b\.webp"/);
  assert.match(out, /twitter:image" content="https:\/\/media\.aipremiumshop\.com\/v2\//);
  assert.match(out, /og:image:width" content="1200"/);
  assert.match(out, /og:image:alt" content="Headphones/);
  const blocks = [...out.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const product = blocks.find((block) => block["@type"] === "Product");
  assert.equal(product.image, "https://media.aipremiumshop.com/v2/category/ai-voice-music/header-1200.3f9a1c2b.webp");
  assert.equal(product.name, "Cartesia");
  assert.ok(!out.includes("default-og.png"));
});

test("a draft asset never reaches a page", () => {
  const filled = filledSlots(manifest(asset({ publicationStatus: "DRAFT" }), link()), slotsFile);
  assert.equal(filled.size, 0);
});

test("bad slots fail the build: typo, wrong kind, AVIF, placeholder in alt, no size, two assets", () => {
  assert.throws(() => filledSlots(manifest(asset(), link({ entityKey: "ai-voice-musik" })), slotsFile), /matches no slot/);
  assert.throws(() => filledSlots(manifest(asset({ kind: "LOGO" }), link()), slotsFile), /cannot fill slot/);
  assert.throws(() => filledSlots(manifest(asset({ mimeType: "image/avif" }), link()), slotsFile), /image\/jpeg, image\/png or image\/webp/);
  assert.throws(() => filledSlots(manifest(asset({ altEn: "AI Premium Shop: {{TITLE}}." }), link()), slotsFile), /placeholder/);
  assert.throws(() => filledSlots(manifest(asset({ width: undefined }), link()), slotsFile), /width and height/);
  assert.throws(() => filledSlots({ assets: [asset(), asset({ id: "b" })], links: [link(), link({ mediaId: "b" })] }, slotsFile), /more than one approved asset/);
});

test("a page without og:image is left alone", () => {
  assert.equal(applyAsset("<html><head></head></html>", asset()), null);
});
