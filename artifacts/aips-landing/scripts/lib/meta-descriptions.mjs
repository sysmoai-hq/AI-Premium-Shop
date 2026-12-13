// Reviewed meta-description overrides for product and brand pages.
//
// One source file (data/meta-descriptions.json) feeds the React pages, the crawler HTML
// and the validator, so the three can never disagree. A route listed there gets that
// meta description instead of the generic "plans start from ..." template; its title,
// heading and body are unchanged.
//
// Every entry must pass validateMetaDescription() against the PUBLIC catalog records the
// page is built from. The build runs that check (validate-meta-descriptions.mjs) and
// fails, so a price change can never leave a stale number in a published description.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOCKED_PHRASES, approvedPaymentMethods, proseErrors } from "./product-guides.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

// Search results cut descriptions after about 155 characters.
export const META_MAX = 155;

export function loadMetaDescriptions() {
  const file = path.join(APP, "data/meta-descriptions.json");
  if (!fs.existsSync(file)) return {};
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  if (data.schema_version !== 1) throw new Error("[meta-descriptions] unsupported schema_version");
  return data.routes ?? {};
}

export function brandPageSlugs() {
  const src = fs.readFileSync(path.join(APP, "src/lib/productRoutes.ts"), "utf8");
  const block = src.match(/BRAND_PAGE_SLUGS\s*=\s*\[([\s\S]*?)\]\s*as const/);
  if (!block) throw new Error("[meta-descriptions] cannot parse BRAND_PAGE_SLUGS");
  return new Set([...block[1].matchAll(/"([a-z0-9-]+)"/g)].map((match) => match[1]));
}

// The catalog records a route is rendered from. Mirrors recordsFor() in
// sanitize-brand-prerender.mjs and the slug grouping in sanitize-product-prerender.mjs.
// Pages with their own governed offer file keep its description (see sanitize-product-prerender.mjs).
export const SPECIAL_ROUTES = new Set(["/product/higgsfield-ai-bangladesh"]);

export function recordsForRoute(route, products, brandSlugs = brandPageSlugs()) {
  if (SPECIAL_ROUTES.has(route)) return [];
  const live = products.filter((record) => record.publicStatus !== "retired");
  const product = /^\/product\/([a-z0-9-]+)$/.exec(route);
  if (product) return brandSlugs.has(product[1]) ? [] : live.filter((record) => record.slug === product[1]);
  const brand = /^\/([a-z0-9-]+)$/.exec(route);
  if (!brand || !brandSlugs.has(brand[1])) return [];
  const direct = live.filter((record) => record.slug === brand[1]);
  if (direct.length) return direct;
  if (brand[1] === "chatgpt-plans-bangladesh") return live.filter((record) => String(record.slug).startsWith("chatgpt-") && record.slug !== "chatgpt-plans-bangladesh");
  return [];
}

// "3,490" and "2.5" are one number each; a comma after a number ("5990, then") is not part of it.
const NUMBER = /\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g;
const bnDigits = (value) => String(value).replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
const numberValue = (raw) => raw.replace(/,/g, "").replace(/\.0+$/, "");

// Published prices of the route (fixed-price records only, as the page shows them).
export function publishedPrices(records) {
  return new Set(records
    .filter((record) => !record.requestPrice && typeof record.price === "number" && Number.isFinite(record.price) && record.price > 0)
    .map((record) => record.price));
}

// Every number the page's own catalog fields state: prices plus numbers inside the name,
// tier, brand, provider and description (for example "GPT-5.4" or "2,000 credits").
// FAQ, BN copy and marketing fields are left out on purpose: they hold old figures the
// sanitizers already refuse to publish.
export function sourceNumbers(records) {
  const out = new Set([...publishedPrices(records)].map(String));
  for (const record of records) {
    for (const field of [record.name, record.tier, record.brand, record.familyName, record.provider, record.description]) {
      if (typeof field !== "string") continue;
      for (const match of bnDigits(field).matchAll(NUMBER)) out.add(numberValue(match[0]));
    }
  }
  return out;
}

const CURRENCY_BEFORE = /(?:BDT|৳|Tk\.?|taka|\$|USD)\s*$/i;
const CURRENCY_AFTER = /^\s*(?:BDT|টাকা|taka|Tk\b|\/\s*mo|a month|per month)/i;

// Numbers in a description, each marked as a price when written next to a currency.
export function numbersIn(text) {
  const normal = bnDigits(text);
  return [...normal.matchAll(NUMBER)].map((match) => {
    const before = normal.slice(Math.max(0, match.index - 6), match.index);
    const after = normal.slice(match.index + match[0].length, match.index + match[0].length + 12);
    return { raw: match[0], value: numberValue(match[0]), price: CURRENCY_BEFORE.test(before) || CURRENCY_AFTER.test(after) };
  });
}

// Wording a meta description may never carry, on top of the site-wide claim rules.
const META_BANS = [
  [/\bshar(?:e|ed|es|ing)\b|শেয়ার|শেয়ার/i, "shared/sharing wording"],
  [/[™®©]/, "trademark symbol"],
  [/\b(?:trademarks?|registered)\b/i, "trademark claim"],
  [/\bofficial(?:ly)?\b|অফিসিয়াল/i, "\"official\" claim"],
  [/\bauthori[sz]ed\b|\breseller\b|\bgenuine\b|\bauthentic\b|\bendorsed\b|\bpartner(?:ed)?\b|\baffiliated\b/i, "authorization/reseller claim"],
  [/\b(?:passwords?|log\s?-?ins?|sign\s?-?ins?|otp|pin)\b/i, "credential wording"],
  [/\bAIPS\b/, "\"AIPS\" (the build expands it to the full name and the text grows past the limit)"],
  [/\b(?:discount|lowest|cheapest|best price|save)\b/i, "discount or superlative wording"],
  [/\bno\s+(?:intl|int'l|international)\.?\s+card/i, "\"no international card\" wording (banned site-wide)"],
  [/…|\.\.\./, "truncation marker"],
  [/[\r\n]/, "line break"],
];

export function validateMetaDescription(route, text, records) {
  const errors = [];
  const fail = (message) => errors.push(`${route}: ${message}`);
  if (typeof text !== "string" || !text.trim()) {
    fail("description missing");
    return errors;
  }
  if (text !== text.trim()) fail("leading or trailing whitespace");
  if (text.length > META_MAX) fail(`over ${META_MAX} characters (${text.length})`);
  if (!records.length) fail("no public catalog record renders this route");
  const lower = text.toLowerCase();
  for (const phrase of BLOCKED_PHRASES) if (lower.includes(phrase)) fail(`blocked phrase "${phrase}"`);
  for (const [pattern, label] of META_BANS) if (pattern.test(text)) fail(label);

  // "Your own account" is only said where the page sells personal access and nothing else.
  if (/\bown\b[^.]{0,20}\baccount\b/i.test(text) && !records.every((record) => record.accessType === "personal")) fail("\"own account\" wording on a page that is not personal-access only");

  const prices = publishedPrices(records);
  const allowed = sourceNumbers(records);
  for (const number of numbersIn(text)) {
    if (number.price && !prices.has(Number(number.value))) fail(`price ${number.raw} is not a published price of this page`);
    else if (!number.price && !allowed.has(number.value)) fail(`number ${number.raw} is not in this page's catalog data`);
  }
  for (const problem of proseErrors(text, prices, approvedPaymentMethods())) fail(problem);
  return [...new Set(errors)];
}

// The generic template the sanitizers and React pages fall back to. A description that
// matches it is "generic" for the purpose of choosing which routes need an override.
export function isGenericTemplate(description) {
  return /Compare (?:published )?access(?: options)? and confirm availability, provider limits, delivery ETA and terms before payment|Compare current AI Premium Shop access options for/i.test(description ?? "");
}
