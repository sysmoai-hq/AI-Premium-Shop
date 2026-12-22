/**
 * Pricing Safety Layer — Master Pricing v2 (approved 2026-09-17)
 *
 * Public prices are governed by ops/ssot/pricing-v2.json and injected by the
 * governed public projection at build time. UI components must not invent or
 * silently recalculate a live selling price from this helper alone.
 *
 * This module is for cost sanity checks and comparison math only.
 */

// These mirror ops/ssot/pricing-v2.json (working_fx_bdt_per_usd, vat_planning_rate,
// bank_charge_rate, bank_charge_fixed_bdt, profit_floor). scripts/profit-floor.test.mjs
// fails if they drift apart.
export const EXCHANGE_RATE = 124;
export const VAT = 0.15;
/** Card/bank charge on the provider payment (owner assumption 2026-12-11, D8). */
export const BANK_CHARGE_RATE = 0.02;
export const BANK_CHARGE_FIXED_BDT = 0;
export const MINIMUM_PROFIT_BDT = 500;
export const PROFIT_PER_OFFICIAL_USD_BDT = 25;
/** Owner exception 2026-12-22: plans at or under this USD price need only LOW_PRICE_MIN_PROFIT_BDT. */
export const LOW_PRICE_MAX_USD = 10;
export const LOW_PRICE_MIN_PROFIT_BDT = 100;

/** Estimated Bangladesh landed subscription cost before AIPS profit: USD x FX x (1 + VAT) x (1 + bank) + fixed fee. */
export function landedCostBDT(officialUSD: number): number {
  return Math.round(officialUSD * EXCHANGE_RATE * (1 + VAT) * (1 + BANK_CHARGE_RATE) + BANK_CHARGE_FIXED_BDT);
}

/**
 * Required true net profit under the approved proportional rule.
 * $20 -> at least BDT 500 target threshold; $40 -> BDT 1,000; $100 -> BDT 2,500.
 * Final governed prices are rounded upward so estimated profit exceeds the
 * threshold rather than merely touching it.
 */
export function requiredNetProfitBDT(officialUSD: number): number {
  if (officialUSD > 0 && officialUSD <= LOW_PRICE_MAX_USD) return LOW_PRICE_MIN_PROFIT_BDT;
  return Math.max(MINIMUM_PROFIT_BDT, officialUSD * PROFIT_PER_OFFICIAL_USD_BDT);
}

/** Minimum unrounded customer-price floor before commercial upward rounding. */
export function minimumSellingFloorBDT(officialUSD: number): number {
  return landedCostBDT(officialUSD) + requiredNetProfitBDT(officialUSD);
}

/** Lowest allowed public price: the floor rounded up to the next number ending in 90 (D9). */
export function roundedSellingFloorBDT(officialUSD: number): number {
  const floor = officialUSD * EXCHANGE_RATE * (1 + VAT) * (1 + BANK_CHARGE_RATE) + BANK_CHARGE_FIXED_BDT + requiredNetProfitBDT(officialUSD);
  return Math.ceil((floor - 90) / 100 - 1e-9) * 100 + 90;
}

/** Backward-compatible alias for existing direct-cost comparison surfaces. */
export function formulaPrice(usd: number): number {
  return landedCostBDT(usd);
}

/** Same as landedCostBDT but rounded to the nearest 10 BDT for explanatory display. */
export function formulaPriceNearest10(usd: number): number {
  return Math.round(landedCostBDT(usd) / 10) * 10;
}

/** Savings vs estimated direct landed cost. Null means no supported saving claim. */
export function savingsVsDirect(priceBDT: number, officialUSD?: number): number | null {
  if (!officialUSD || officialUSD <= 0) return null;
  const direct = landedCostBDT(officialUSD);
  return direct > priceBDT ? direct - priceBDT : null;
}
