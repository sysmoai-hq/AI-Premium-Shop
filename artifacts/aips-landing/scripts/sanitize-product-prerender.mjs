#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { faqSchema, guideHtml, loadGuides, productSchema, validateGuide } from "./lib/product-guides.mjs";
import { trustBoxHtml } from "./lib/trust-box.mjs";
import { loadMetaDescriptions } from "./lib/meta-descriptions.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const PRODUCT_DIR = path.join(DIST, "product");
const SITE = "https://aipremiumshop.com";
const RETIRED = new Set(["replit-bangladesh"]);
const SPECIAL_COMPLIANCE = new Set(["higgsfield-ai-bangladesh"]);
const { products } = JSON.parse(fs.readFileSync(path.join(APP, "data/products.json"), "utf8"));
// Slugs with a validated guide (data/product-guides.json) get long-form content and FAQ schema.
const guides = loadGuides();
// Reviewed meta descriptions (data/meta-descriptions.json), validated against the public catalog earlier in the build.
const metaDescriptions = loadMetaDescriptions();
// Approved provider logos come only from the media registry (validated by validate-media-registry.mjs).
const media = JSON.parse(fs.readFileSync(path.join(APP, "data/media/manifest.json"), "utf8"));
const approvedMedia = new Map((media.assets ?? []).filter((asset) => asset.publicationStatus === "APPROVED").map((asset) => [asset.id, asset]));
function logoFor(slug) {
  const link = (media.links ?? []).find((entry) => entry.entityType === "product" && entry.entityKey === slug && entry.placement === "logo");
  const asset = link ? approvedMedia.get(link.mediaId) : null;
  if (!asset || !asset.width || !asset.height) return "";
  const height = 28;
  const width = Math.round((height * asset.width) / asset.height);
  return `<p><img src="${esc(asset.publicUri)}" alt="${esc(asset.altEn)}" width="${width}" height="${height}" decoding="async"></p>`;
}

const BLOCKED = [
  "30-day warranty",
  "30 day warranty",
  "replacement guarantee",
  "money-back",
  "instant delivery",
  "instant access",
  "fast delivery",
  "5-15 min",
  "5–15 min",
  "5-30 min",
  "5–30 min",
  "trusted by",
  "10,000+ customers",
  "best seller",
  "bestseller",
  "best value",
  "% off",
  "authorized reseller",
  "official reseller",
  "authentic subscription",
  "no international card",
  "nobody can see anyone else's",
  "not a bot",
];
const unsafeUnlimited = /\bunlimited\b/i;
const unlimitedScope = /\b(fair[ -]?use|provider\s+limit|subject\s+to|credit|usage\s+limit|rate\s+limit|limits?\s+apply)\b/i;

const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtBDT = (value) => `BDT ${Number(value).toLocaleString("en-BD")}`;
const cleanName = (value) => String(value ?? "AI tool").split(/—\s*/)[0].split(/\s+-\s+/)[0].trim();
const accessLabel = (value) => value === "shared" ? "Shared access" : value === "team" ? "Team access" : value === "bundle" ? "Bundle" : value === "setup-service" ? "Setup / service" : "Personal access";

// Search results cut titles after about 68 characters. Long product names first drop "Price",
// then the brand suffix, so the name and "Bangladesh" stay whole; "…" is only the last resort.
// Keep in sync with productTitle() in src/pages/ProductPage.tsx.
const TITLE_MAX = 68;
function productTitle(name) {
  const options = [
    `${name} Price in Bangladesh | AI Premium Shop`,
    `${name} in Bangladesh | AI Premium Shop`,
    `${name} Price in Bangladesh`,
  ];
  const fit = options.find((option) => option.length <= TITLE_MAX);
  if (fit) return fit;
  const suffix = " | AI Premium Shop";
  return `${name.slice(0, TITLE_MAX - 1 - suffix.length).trimEnd()}…${suffix}`;
}

function fitDescription(value) {
  return value.length <= 158 ? value : `${value.slice(0, 157).trimEnd()}…`;
}

// "Save ৳789" / "Save BDT 650": a savings claim on a listing that publishes no fixed price (same rule as ProductPage.tsx).
const unsafeSavings = /\bsave\s+(?:৳|bdt|tk\.?|taka)?\s*[\d০-৯]/i;

function unsafe(value) {
  const text = String(value ?? "").trim();
  if (!text) return false;
  const lower = text.toLowerCase();
  if (BLOCKED.some((phrase) => lower.includes(phrase))) return true;
  if (unsafeSavings.test(text)) return true;
  return unsafeUnlimited.test(text) && !unlimitedScope.test(text);
}

function sanitizeProse(value, fallback) {
  const sentences = String(value ?? "")
    .split(/(?<=[.!?।])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .filter((sentence) => !unsafe(sentence));
  return sentences.length ? sentences.join(" ") : fallback;
}

function replaceMeta(html, title, description, canonical) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${esc(description)}$2`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/i, `<meta property="og:title" content="${esc(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/i, `<meta property="og:description" content="${esc(description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/i, `<meta property="og:url" content="${esc(canonical)}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i, `<link rel="canonical" href="${esc(canonical)}" />`)
    .replace(/\s*<meta\s+http-equiv="last-modified"[^>]*>/gi, "");
}

function removeUnsafeStructuredData(html) {
  return html.replace(/\s*<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi, (block, json) => {
    const lower = json.toLowerCase();
    if (lower.includes('"faqpage"') || lower.includes('"product"') || lower.includes('"softwareapplication"')) return "";
    return block;
  });
}

if (!fs.existsSync(PRODUCT_DIR)) {
  console.log("[product-truth] no generated /product directory; nothing to sanitize");
  process.exit(0);
}

// Visitor-facing category names (the static page used to print the raw key, "ai-workspace").
const CATEGORY_NAMES = {
  "ai-assistant": "AI Chat & Assistants", "ai-image": "AI Image & Design", "ai-video": "AI Video",
  "ai-voice-music": "AI Voice & Music", "ai-code": "AI Code & Development", "ai-workspace": "AI Workspace",
  "ai-writing": "AI Writing & SEO", "ai-design": "AI Design & Creative", bundles: "Bundles & Services",
};
const categoryName = (key) => CATEGORY_NAMES[key] ?? String(key).split("-").map((part) => (part === "ai" ? "AI" : part.charAt(0).toUpperCase() + part.slice(1))).join(" ");

// Other tools of the same category, for crawlers and for readers without JavaScript: every generic product page used
// to link out to only a handful of pages. Only pages that exist in this build are linked; no price or claim is added.
const pageHref = (slug) =>
  fs.existsSync(path.join(DIST, slug, "index.html")) ? `/${slug}`
    : fs.existsSync(path.join(PRODUCT_DIR, slug, "index.html")) ? `/product/${slug}`
      : null;
const familiesByCategory = new Map();
for (const record of products) {
  if (RETIRED.has(record.slug) || !record.category) continue;
  if (!familiesByCategory.has(record.category)) familiesByCategory.set(record.category, new Map());
  const families = familiesByCategory.get(record.category);
  if (!families.has(record.slug)) families.set(record.slug, { slug: record.slug, name: cleanName(record.familyName ?? record.name), prices: [] });
  if (!record.requestPrice && typeof record.price === "number" && record.price > 0) families.get(record.slug).prices.push(record.price);
}
function relatedLinks(slug, category, limit = 6) {
  const families = [...(familiesByCategory.get(category)?.values() ?? [])]
    .filter((family) => family.slug !== slug && !unsafe(family.name) && pageHref(family.slug))
    .map((family) => ({ ...family, from: family.prices.length ? Math.min(...family.prices) : Infinity }))
    .sort((a, b) => a.from - b.from || a.name.localeCompare(b.name));
  return families.slice(0, limit).map((family) => `<li><a href="${esc(pageHref(family.slug))}">${esc(family.name)}</a></li>`).join("");
}

let rewritten = 0;
for (const entry of fs.readdirSync(PRODUCT_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  if (RETIRED.has(slug) || SPECIAL_COMPLIANCE.has(slug)) continue;
  const file = path.join(PRODUCT_DIR, slug, "index.html");
  if (!fs.existsSync(file)) continue;

  const records = products.filter((record) => record.slug === slug && !RETIRED.has(record.slug));
  if (!records.length) continue;
  const main = records[0];
  // A multi-plan product is headed by its family name, not by its first plan.
  const name = cleanName(main.familyName ?? main.name);
  const fixed = records
    .filter((record) => !record.requestPrice && typeof record.price === "number" && Number.isFinite(record.price) && record.price > 0)
    .sort((a, b) => a.price - b.price || String(a.tier ?? a.name).localeCompare(String(b.tier ?? b.name)));
  const fromPrice = fixed[0]?.price ?? null;
  const canonical = `${SITE}/product/${slug}`;
  // A guide is only used when it still passes validation against the projected (public) catalog,
  // so a price that fell back to request-price can never be quoted from guide prose.
  const guide = guides[slug] && fromPrice && validateGuide(slug, guides[slug], records).length === 0 ? guides[slug] : null;
  if (guides[slug] && !guide) console.warn(`[product-truth] ${slug}: guide skipped because it does not match the public catalog`);
  const title = guide ? guide.seoTitle : productTitle(name);
  const description = metaDescriptions[`/product/${slug}`] ?? (guide ? guide.seoDescription : fitDescription(fromPrice
    ? `${name} AIPS plans start from ${fmtBDT(fromPrice)}. Compare access and confirm availability, provider limits, delivery ETA and terms before payment.`
    : `${name} current AIPS price is confirmed on request. Compare access and confirm availability, provider limits, delivery ETA and terms before payment.`));
  const safeDescription = sanitizeProse(main.description, `${name} is listed in the current AI Premium Shop catalog. Review current plan and access details before purchase.`);

  const related = relatedLinks(slug, main.category);
  const planRows = fixed.map((record) => `<li><strong>${esc(record.tier ?? record.name ?? "Plan")}</strong> — ${fmtBDT(record.price)} · ${esc(accessLabel(record.accessType))}</li>`).join("");
  const body = `<main>
<nav aria-label="breadcrumb"><a href="/">Home</a> › <a href="/${esc(main.category)}">${esc(categoryName(main.category))}</a> › ${esc(guide ? guide.provider : name)}</nav>
${logoFor(slug)}
<h1>${esc(guide ? (guide.h1 ?? guide.provider) : name)}</h1>
<p>${esc(safeDescription)}</p>
<p>${fromPrice ? `Published AIPS plan prices start from <strong>${fmtBDT(fromPrice)}</strong>.` : "This listing does not publish a fixed price."}</p>
${planRows ? `<h2>Current public plans</h2><ul>${planRows}</ul>` : `<h2>Current plan details</h2><p>Confirm the current price and plan details before payment.</p>`}
${guide ? guideHtml(guide, records) : ""}
<h2>Provider-controlled details</h2>
<p>Models, credits, quotas, storage, export quality, integrations, licensing and other provider-controlled entitlements can change by plan or account. Verify the exact current entitlements for the plan you intend to use instead of inferring them from the product name or price.</p>
<h2>Before payment</h2>
<ul><li>Confirm the exact access model.</li><li>Confirm current availability and delivery ETA.</li><li>Check provider-controlled credits, quotas, storage and usage limits for the exact plan.</li><li>Confirm applicable order, refund and replacement terms.</li></ul>
${trustBoxHtml()}
${related ? `<h2>More ${esc(categoryName(main.category))} tools</h2><ul>${related}</ul>` : ""}
<p><a href="/${esc(main.category)}">All ${esc(categoryName(main.category))} tools</a> · <a href="/products">Browse all AI tools</a> · <a href="/pricing">Compare current pricing</a> · <a href="/how-to-order">How to order</a></p>
</main>`;

  let html = fs.readFileSync(file, "utf8");
  html = replaceMeta(html, title, description, canonical);
  html = removeUnsafeStructuredData(html);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<\/div>\s*<\/body>/i, `<div id="root"><div id="prerender-shell">${body}</div></div>\n  </body>`);
  if (guide) {
    const blocks = [faqSchema(guide), productSchema(guide, records, canonical)].filter(Boolean);
    html = html.replace(/<\/head>/i, `${blocks.map((block) => `  <script type="application/ld+json">${JSON.stringify(block).replace(/</g, "\\u003c")}</script>\n`).join("")}  </head>`);
  }

  const lower = html.toLowerCase();
  for (const phrase of BLOCKED) {
    if (lower.includes(phrase)) throw new Error(`[product-truth] ${slug} still contains blocked phrase: ${phrase}`);
  }
  if (unsafeUnlimited.test(html) && !unlimitedScope.test(html)) throw new Error(`[product-truth] ${slug} still contains unscoped unlimited`);
  if (/"availability"\s*:\s*"https:\/\/schema\.org\/instock"/i.test(html)) throw new Error(`[product-truth] ${slug} still contains synthetic InStock schema`);
  if (!guide && /"@type"\s*:\s*"FAQPage"/i.test(html)) throw new Error(`[product-truth] ${slug} still contains FAQPage schema`);
  if (title.length > TITLE_MAX) throw new Error(`[product-truth] ${slug} title exceeds ${TITLE_MAX} chars`);
  if (description.length > 158) throw new Error(`[product-truth] ${slug} description exceeds 158 chars`);

  fs.writeFileSync(file, html, "utf8");
  rewritten += 1;
}

console.log(`[product-truth] sanitized ${rewritten} generic product crawler pages`);
