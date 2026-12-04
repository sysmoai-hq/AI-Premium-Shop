#!/usr/bin/env node
// Splits the governed public projection into one small file per product family.
//
// The product page used to import the whole catalog (data/products.json, about 670 kB
// raw in December 2026) to show one family. It now loads only
// src/generated/product-families/<slug>.json for the page being viewed. These files
// are build output: they are written from data/public-products.json, the same governed
// projection every other public surface uses, and are not kept in Git.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(APP, "src/generated/product-families");

const projected = JSON.parse(readFileSync(join(APP, "data/public-products.json"), "utf8"));
const products = projected.products ?? [];

const families = new Map();
for (const record of products) {
  const slug = record?.slug;
  if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`[product-families] record ${record?.id ?? "?"} has a slug that cannot be a file name: ${slug}`);
  }
  // Record order inside a family is kept: the page treats the first record as the main one.
  if (!families.has(slug)) families.set(slug, []);
  families.get(slug).push(record);
}

mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(OUT)) {
  if (file.endsWith(".json")) rmSync(join(OUT, file));
}

let largest = { slug: "", bytes: 0 };
let total = 0;
for (const [slug, records] of families) {
  const body = JSON.stringify(records);
  writeFileSync(join(OUT, `${slug}.json`), body, "utf8");
  total += body.length;
  if (body.length > largest.bytes) largest = { slug, bytes: body.length };
}

const kb = (bytes) => (bytes / 1024).toFixed(1);
console.log(`[product-families] ${families.size} family files from ${products.length} records, ${kb(total)} kB in all, largest ${largest.slug} ${kb(largest.bytes)} kB`);
