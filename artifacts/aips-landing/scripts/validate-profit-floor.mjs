#!/usr/bin/env node
// D13 build gate (owner decision 2026-12-11): fail if any public price is below
// its net-profit floor. Formula and inputs live in ops/ssot/pricing-v2.json;
// the checks live in scripts/lib/profit-floor.mjs.
//
//   node scripts/validate-profit-floor.mjs                  SSOT + raw catalog (+ projection if present)
//   node scripts/validate-profit-floor.mjs --require-projection   also requires data/public-products.json
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { findViolations, loadPricing } from "./lib/profit-floor.mjs";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const rawPath = join(APP, "data/products.json");
const projectionPath = join(APP, "data/public-products.json");
const requireProjection = process.argv.includes("--require-projection");

const pricing = loadPricing();
const raw = JSON.parse(readFileSync(rawPath, "utf8"));
const rawProducts = Array.isArray(raw) ? raw : raw.products ?? [];

let projectedProducts = null;
if (existsSync(projectionPath)) {
  const projected = JSON.parse(readFileSync(projectionPath, "utf8"));
  if (projected?.projection?.mode === "approved-commerce") projectedProducts = projected.products ?? [];
}
if (requireProjection && !projectedProducts) {
  console.error("[profit-floor] FAIL: data/public-products.json (approved-commerce) is required; run scripts/generate-public-projection.mjs first");
  process.exit(1);
}

const violations = findViolations({ pricing, rawProducts, projectedProducts });
if (violations.length) {
  console.error(`[profit-floor] FAIL: ${violations.length} price(s) break the net-profit floor (ops/ssot/pricing-v2.json profit_floor):`);
  for (const line of violations) console.error(`  - ${line}`);
  process.exit(1);
}
const priced = projectedProducts ? projectedProducts.filter((item) => typeof item?.price === "number" && item.requestPrice !== true).length : 0;
console.log(`[profit-floor] PASS: every public price is at or above cost + max(500, USD x 25) (BDT ${pricing.profit_floor?.low_price_exception?.min_profit_bdt ?? 500} for plans of USD ${pricing.profit_floor?.low_price_exception?.max_official_usd ?? 0} or less), rounded up to ...90 (bank ${pricing.bank_charge_rate}, fixed BDT ${pricing.bank_charge_fixed_bdt}); ${projectedProducts ? `${priced} public prices checked` : "projection not present, SSOT and raw catalog checked"}; ${(pricing.profit_floor?.request_price_products ?? []).length} listings on request`);
