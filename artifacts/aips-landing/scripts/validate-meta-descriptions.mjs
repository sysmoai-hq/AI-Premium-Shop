#!/usr/bin/env node
// Gate for data/meta-descriptions.json.
//
//   node scripts/validate-meta-descriptions.mjs
//     Every entry must pass validateMetaDescription() against the public catalog
//     projection (data/public-products.json, written by generate-public-projection.mjs):
//     at most 155 characters, every price a published price of that page, every other
//     number present in the page's catalog data, no sharing, trademark, "official",
//     authorization, reseller, credential or banned site-wide wording.
//
//   node scripts/validate-meta-descriptions.mjs --dist
//     After the crawler HTML is written: each listed route's built page must carry exactly
//     that description in <meta name="description"> and og:description.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { brandPageSlugs, loadMetaDescriptions, recordsForRoute, validateMetaDescription } from "./lib/meta-descriptions.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const routes = loadMetaDescriptions();
const entries = Object.entries(routes);
const errors = [];

if (process.argv.includes("--dist")) {
  const unescape = (value) => value.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  for (const [route, expected] of entries) {
    const file = path.join(APP, "dist/public", route.replace(/^\//, ""), "index.html");
    if (!fs.existsSync(file)) {
      errors.push(`${route}: no built page`);
      continue;
    }
    const html = fs.readFileSync(file, "utf8");
    const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1];
    const og = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i)?.[1];
    if (description === undefined || unescape(description) !== expected) errors.push(`${route}: built meta description differs: ${description}`);
    if (og !== undefined && unescape(og) !== expected) errors.push(`${route}: built og:description differs: ${og}`);
  }
} else {
  const projection = path.join(APP, "data/public-products.json");
  if (!fs.existsSync(projection)) throw new Error("[meta-descriptions] data/public-products.json missing: run generate-public-projection.mjs first");
  const products = JSON.parse(fs.readFileSync(projection, "utf8")).products;
  const brandSlugs = brandPageSlugs();
  for (const [route, text] of entries) errors.push(...validateMetaDescription(route, text, recordsForRoute(route, products, brandSlugs)));
}

if (errors.length) {
  for (const error of errors) console.error(`[meta-descriptions] ${error}`);
  console.error(`[meta-descriptions] ${errors.length} problem(s). Fix or remove the entry in data/meta-descriptions.json.`);
  process.exit(1);
}
console.log(`[meta-descriptions] ${entries.length} reviewed descriptions OK${process.argv.includes("--dist") ? " in the built HTML" : " against the public catalog"}`);
