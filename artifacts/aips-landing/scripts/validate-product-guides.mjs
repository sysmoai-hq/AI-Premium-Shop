#!/usr/bin/env node
// Gate for data/product-guides.json. Runs against the PUBLIC projection (data/public-products.json),
// because that is what visitors see: raw catalog rows can carry blocked shared-access records and
// prices that the projection replaces. The sanitizers re-check each guide against the same records,
// so a guide that passes here is the guide that renders. Run generate-public-projection.mjs first.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadGuides, validateGuide } from "./lib/product-guides.mjs";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectionFile = path.join(APP, "data/public-products.json");
if (!fs.existsSync(projectionFile)) {
  console.error("[product-guides] FAIL data/public-products.json is missing: run scripts/generate-public-projection.mjs first");
  process.exit(1);
}
const projection = JSON.parse(fs.readFileSync(projectionFile, "utf8"));
const products = (Array.isArray(projection) ? projection : projection.products ?? []).filter((record) => record.publicStatus !== "retired");
const guides = loadGuides();
const errors = [];
for (const [slug, guide] of Object.entries(guides)) {
  errors.push(...validateGuide(slug, guide, products.filter((record) => record.slug === slug)));
}
if (errors.length) {
  for (const error of errors) console.error(`[product-guides] FAIL ${error}`);
  process.exit(1);
}
console.log(`[product-guides] PASS: ${Object.keys(guides).length} guide(s) match public catalog prices, approved payment methods and claim rules`);
