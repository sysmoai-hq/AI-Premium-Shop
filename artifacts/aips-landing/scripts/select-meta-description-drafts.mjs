#!/usr/bin/env node
// Choose which drafted English meta descriptions may replace the current ones.
//
// Usage (after a normal `pnpm run build`, so dist/public holds the CURRENT descriptions
// and data/public-products.json holds the public catalog projection):
//   node scripts/select-meta-description-drafts.mjs <drafts.json> [--write] [--report <file>]
//
// A draft is applied only when ALL of these hold:
//   (a) the draft carries no FLAGS from the drafting run;
//   (b) every price and number in it matches the page's public catalog data
//       (validateMetaDescription in scripts/lib/meta-descriptions.mjs);
//   (c) it is at most 155 characters with no shared/sharing, trademark, "official",
//       authorization, reseller or credential wording (same validator);
//   (d) the page's current description is weaker: missing, the generic template,
//       duplicated on another page, or over 155 characters.
// Only product (/product/<slug>) and brand (/<slug>) routes are eligible: those are the
// routes whose renderers read data/meta-descriptions.json.
// --write replaces data/meta-descriptions.json with the applied set (merged with entries
// already there). Bangla descriptions and FAQ drafts are never written by this script.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { META_MAX, brandPageSlugs, isGenericTemplate, loadMetaDescriptions, recordsForRoute, validateMetaDescription } from "./lib/meta-descriptions.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(APP, "dist/public");
const SITE = "https://aipremiumshop.com";

const args = process.argv.slice(2);
const draftsFile = args.find((arg) => !arg.startsWith("--") && args[args.indexOf(arg) - 1] !== "--report");
const write = args.includes("--write");
const reportFile = args.includes("--report") ? args[args.indexOf("--report") + 1] : null;
if (!draftsFile) throw new Error("usage: select-meta-description-drafts.mjs <drafts.json> [--write] [--report <file>]");
if (!fs.existsSync(DIST)) throw new Error("dist/public missing: run `pnpm run build` first");
const projectionFile = path.join(APP, "data/public-products.json");
if (!fs.existsSync(projectionFile)) throw new Error("data/public-products.json missing: run `pnpm run build` first");

const products = JSON.parse(fs.readFileSync(projectionFile, "utf8")).products;
const brandSlugs = brandPageSlugs();
const drafts = JSON.parse(fs.readFileSync(draftsFile, "utf8"));

const unescape = (value) => value.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
function currentDescription(route) {
  const file = path.join(DIST, route.replace(/^\//, ""), "index.html");
  if (!fs.existsSync(file)) return { exists: false, description: null };
  const match = fs.readFileSync(file, "utf8").match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  return { exists: true, description: match ? unescape(match[1]) : null };
}

// How many built pages carry each description (for the "duplicated" test).
const seen = new Map();
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name === "index.html") {
      const match = fs.readFileSync(file, "utf8").match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      if (match) seen.set(match[1], (seen.get(match[1]) ?? 0) + 1);
    }
  }
})(DIST);

const applied = {};
const rows = [];
for (const page of drafts.pages ?? []) {
  const route = page.page_url.replace(SITE, "").replace(/\/$/, "") || "/";
  const text = page.draft?.meta_description_en;
  const row = { route, draft: text, current: null, decision: "skip", reasons: [] };
  rows.push(row);
  if (page.status !== "succeeded" || !page.draft) { row.reasons.push("draft run did not succeed"); continue; }
  if ((page.flags ?? []).length) row.reasons.push(`flagged: ${page.flags.join("; ")}`);

  const eligibleRoute = /^\/product\/[a-z0-9-]+$/.test(route) || (/^\/[a-z0-9-]+$/.test(route) && brandSlugs.has(route.slice(1)));
  if (!eligibleRoute) row.reasons.push("not a product or brand route (service, category or other page)");
  const records = eligibleRoute ? recordsForRoute(route, products, brandSlugs) : [];
  if (eligibleRoute && !records.length) row.reasons.push("no public catalog record for this route (retired, unpublished, or governed by its own offer file)");
  if (eligibleRoute && records.length) for (const problem of validateMetaDescription(route, text, records)) row.reasons.push(`validator: ${problem.replace(`${route}: `, "")}`);

  const current = currentDescription(route);
  row.current = current.description;
  const weaker = !current.exists || !current.description ? "missing"
    : isGenericTemplate(current.description) ? "generic template"
      : (seen.get(current.description) ?? 0) > 1 ? "duplicated"
        : current.description.length > META_MAX ? `over ${META_MAX} characters` : null;
  if (!weaker) row.reasons.push("current description is specific, unique and within the limit");
  row.weakness = weaker;

  if (!row.reasons.length) {
    row.decision = "apply";
    applied[route] = text;
  }
}

const summary = {
  drafts: rows.length,
  applied: rows.filter((row) => row.decision === "apply").length,
  skipped: rows.filter((row) => row.decision === "skip").length,
};
console.log(`[meta-drafts] ${summary.applied} applied, ${summary.skipped} skipped of ${summary.drafts}`);
if (reportFile) fs.writeFileSync(reportFile, `${JSON.stringify({ summary, rows }, null, 2)}\n`, "utf8");

if (write) {
  const routes = { ...loadMetaDescriptions(), ...applied };
  const sorted = Object.fromEntries(Object.entries(routes).sort(([a], [b]) => a.localeCompare(b)));
  const file = path.join(APP, "data/meta-descriptions.json");
  const data = {
    schema_version: 1,
    note: "Reviewed English meta descriptions for product and brand routes. Each must pass scripts/lib/meta-descriptions.mjs against the public catalog; the build fails otherwise. Edit a description here, never in the renderers.",
    routes: sorted,
  };
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`[meta-drafts] wrote ${Object.keys(sorted).length} routes to data/meta-descriptions.json`);
}
