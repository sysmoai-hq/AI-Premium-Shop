// Tests for the D8-D13 net-profit floor (owner decisions 2026-12-11).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkSharedTier, costBasis, costBDT, findViolations, floorBDT, floorParams, loadPricing, repriceListing, roundUpTo90, sharedSeats,
} from "./lib/profit-floor.mjs";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const pricing = loadPricing();
const params = floorParams(pricing);
const usd = (value) => ({ kind: "usd", usd: value });

test("SSOT carries the D8 bank charge and floor inputs", () => {
  assert.equal(pricing.working_fx_bdt_per_usd, 124);
  assert.equal(pricing.vat_planning_rate, 0.15);
  assert.equal(pricing.bank_charge_rate, 0.02);
  assert.equal(pricing.bank_charge_fixed_bdt, 0);
  assert.equal(pricing.profit_floor.min_profit_bdt, 500);
  assert.equal(pricing.profit_floor.profit_per_official_usd_bdt, 25);
});

test("src/lib/pricing.ts constants match the SSOT", () => {
  const source = readFileSync(join(APP, "src/lib/pricing.ts"), "utf8");
  const constant = (name) => Number(source.match(new RegExp(`export const ${name} = ([0-9.]+);`))?.[1]);
  assert.equal(constant("EXCHANGE_RATE"), pricing.working_fx_bdt_per_usd);
  assert.equal(constant("VAT"), pricing.vat_planning_rate);
  assert.equal(constant("BANK_CHARGE_RATE"), pricing.bank_charge_rate);
  assert.equal(constant("BANK_CHARGE_FIXED_BDT"), pricing.bank_charge_fixed_bdt);
  assert.equal(constant("MINIMUM_PROFIT_BDT"), pricing.profit_floor.min_profit_bdt);
  assert.equal(constant("PROFIT_PER_OFFICIAL_USD_BDT"), pricing.profit_floor.profit_per_official_usd_bdt);
  assert.equal(constant("LOW_PRICE_MAX_USD"), pricing.profit_floor.low_price_exception.max_official_usd);
  assert.equal(constant("LOW_PRICE_MIN_PROFIT_BDT"), pricing.profit_floor.low_price_exception.min_profit_bdt);
});

test("rounds up to the next number ending in 90", () => {
  assert.equal(roundUpTo90(1227.26), 1290);
  assert.equal(roundUpTo90(3409.04), 3490);
  assert.equal(roundUpTo90(3490), 3490);
  assert.equal(roundUpTo90(3490.01), 3590);
  assert.equal(roundUpTo90(85), 90);
});

test("cost and floor follow D8/D9", () => {
  assert.equal(Math.round(costBDT(usd(20), params) * 100) / 100, 2909.04); // 20 x 124 x 1.15 x 1.02
  assert.equal(floorBDT(usd(20), params), 3490); // ChatGPT Plus: 2909 + 500 -> 3490
  assert.equal(floorBDT(usd(5), params), 890); // USD 5 is under the low-price exception: 727 + 100 -> 890
  assert.equal(floorBDT(usd(200), params), 34190); // profit = 200 x 25 = 5000
  // Provider billed in BDT (Google AI Plus BDT 600, USD 9.99): 600 x 1.15 x 1.02 + 100 (low-price exception) -> 890
  assert.equal(floorBDT({ kind: "bdt", bdt: 600, usd: 9.99 }, params), 890);
  assert.equal(floorBDT({ kind: "bdt", bdt: 600, usd: null }, params), 890);
  // Above the low-price ceiling the BDT 500 rule stands: BDT 2,500 provider price (about USD 20)
  assert.equal(floorBDT({ kind: "bdt", bdt: 2500, usd: null }, params), 3490);
});

test("cost basis prefers a provider BDT price, then officialUSD, then a USD priceBasis", () => {
  assert.deepEqual(costBasis({ officialUSD: 9.99, priceBasis: "provider BDT price 600 (read 2026-12-02)" }), { kind: "bdt", bdt: 600, usd: 9.99 });
  assert.deepEqual(costBasis({ officialUSD: 20 }), { kind: "usd", usd: 20 });
  assert.deepEqual(costBasis({ priceBasis: "provider USD 10.49 per month, monthly billing" }), { kind: "usd", usd: 10.49 });
  assert.equal(costBasis({ price: 999 }), null);
});

test("repricing only raises, and sends >2x jumps to price on request", () => {
  assert.deepEqual(repriceListing(3390, usd(20), params), { action: "raise", floor: 3490, price: 3490 });
  assert.deepEqual(repriceListing(4990, usd(10), params), { action: "unchanged", floor: 1590, price: 4990 });
  assert.deepEqual(repriceListing(10990, usd(200), params), { action: "request", floor: 34190, price: null });
});

test("shared tiers below cost per seat go to request; unknown seats stay", () => {
  assert.equal(checkSharedTier(399, usd(12.99), 4, params).action, "request");
  assert.equal(checkSharedTier(499, usd(20), 8, params).action, "unchanged");
  assert.equal(checkSharedTier(499, usd(20), null, params).action, "seats-unknown");
  assert.equal(sharedSeats({ price: 399, plans: [{ deliveryType: "shared", priceBDT: 399, seats: 4 }] }), 4);
  assert.equal(sharedSeats({ price: 999, description: "Premium shared. 2-3 users max." }), 3);
});

test("the gate fails a public price below its floor and passes the real catalog", () => {
  const rawProducts = [{ id: "x", accessType: "personal", officialUSD: 20, price: 3390, whatsappMsg: "Hi (৳3390/mo)" }];
  const projectedProducts = [{ id: "x", accessType: "personal", price: 3390, requestPrice: false }];
  const bad = findViolations({ pricing, rawProducts, projectedProducts });
  assert.ok(bad.some((line) => line.includes("below the floor 3490")), bad.join("\n"));

  const ok = findViolations({
    pricing,
    rawProducts: [{ ...rawProducts[0], price: 3490, whatsappMsg: "Hi (৳3490/mo)" }],
    projectedProducts: [{ ...projectedProducts[0], price: 3490 }],
  }).filter((line) => !line.startsWith("profit_floor.request_price_products"));
  assert.deepEqual(ok, []);

  const noBasis = findViolations({ pricing, rawProducts: [{ id: "y", accessType: "personal", price: 999 }], projectedProducts: [{ id: "y", accessType: "personal", price: 999 }] });
  assert.ok(noBasis.some((line) => line.includes("no provider cost basis")));

  const stale = findViolations({ pricing, rawProducts: [{ ...rawProducts[0], price: 3490, whatsappMsg: "Hi (৳2990/mo)" }], projectedProducts: [{ ...projectedProducts[0], price: 3490 }] });
  assert.ok(stale.some((line) => line.includes("whatsappMsg")));

  const lowTable = { ...pricing, approved_price_by_usd: { ...pricing.approved_price_by_usd, 20: 3390 } };
  assert.ok(findViolations({ pricing: lowTable, rawProducts: [] }).some((line) => line.includes('approved_price_by_usd["20"]')));

  const raw = JSON.parse(readFileSync(join(APP, "data/products.json"), "utf8")).products;
  assert.deepEqual(findViolations({ pricing, rawProducts: raw }), []);
});

test("low-price exception: USD 10 and under need BDT 100 profit, above USD 10 the BDT 500 rule stands, no loss is ever allowed", () => {
  // Suno Pro USD 10: cost 1,454.52 + 100 -> 1,590, so BDT 1,690 passes and BDT 1,490 (a loss) fails.
  assert.equal(floorBDT(usd(10), params), 1590);
  assert.equal(floorBDT(usd(10.01), params), 1990); // just above the ceiling: 1,456 + 500 -> 1,990
  assert.equal(floorBDT(usd(12), params), 2290);
  const raw = (price) => [{ id: "s", accessType: "personal", officialUSD: 10, price, whatsappMsg: `Hi (৳${price}/mo)` }];
  const pub = (price) => [{ id: "s", accessType: "personal", price, requestPrice: false }];
  const only = (lines) => lines.filter((line) => !line.startsWith("profit_floor.request_price_products"));
  assert.deepEqual(only(findViolations({ pricing, rawProducts: raw(1690), projectedProducts: pub(1690) })), []);
  assert.ok(only(findViolations({ pricing, rawProducts: raw(1490), projectedProducts: pub(1490) })).some((line) => line.includes("below the floor 1590")));
  const over = [{ id: "t", accessType: "personal", officialUSD: 20, price: 3190, whatsappMsg: "Hi (৳3190/mo)" }];
  assert.ok(only(findViolations({ pricing, rawProducts: over, projectedProducts: [{ id: "t", accessType: "personal", price: 3190, requestPrice: false }] })).some((line) => line.includes("below the floor 3490")));
  const noException = { ...pricing, profit_floor: { ...pricing.profit_floor, low_price_exception: undefined } };
  assert.equal(floorBDT(usd(10), floorParams(noException)), 1990);
});
