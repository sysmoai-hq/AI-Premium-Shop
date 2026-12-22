// Net-profit floor for every public AIPS price (owner decisions D8-D13, 2026-12-11).
//
//   cost  = official USD x working FX x (1 + VAT planning) x (1 + bank charge) + fixed bank fee
//           (provider priced in BDT: BDT x (1 + VAT planning) x (1 + bank charge) + fixed bank fee)
//   floor = cost + max(500, USD x 25), rounded UP to the next number ending in 90
//
// Every number comes from ops/ssot/pricing-v2.json. Nothing here is a selling
// price on its own: the SSOT holds the prices, this module only checks them.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(HERE, "../../../..");
export const PRICING_PATH = join(REPO_ROOT, "ops/ssot/pricing-v2.json");

export const loadPricing = (path = PRICING_PATH) => JSON.parse(readFileSync(path, "utf8"));

const num = (value) => typeof value === "number" && Number.isFinite(value);

/** Pull the cost inputs out of pricing-v2.json and refuse to run on missing ones. */
export function floorParams(pricing) {
  const params = {
    fx: pricing?.working_fx_bdt_per_usd,
    vat: pricing?.vat_planning_rate,
    bankRate: pricing?.bank_charge_rate,
    bankFixed: pricing?.bank_charge_fixed_bdt,
    minProfit: pricing?.profit_floor?.min_profit_bdt,
    profitPerUsd: pricing?.profit_floor?.profit_per_official_usd_bdt,
  };
  for (const [key, value] of Object.entries(params)) {
    if (!num(value) || value < 0) throw new Error(`[profit-floor] pricing-v2.json is missing a valid ${key}`);
  }
  // Owner exception 2026-12-22: plans of about USD 10 or less may earn under the BDT 500 minimum.
  const low = pricing?.profit_floor?.low_price_exception;
  if (low != null) {
    if (!num(low.max_official_usd) || !num(low.min_profit_bdt) || low.min_profit_bdt <= 0 || low.min_profit_bdt > params.minProfit) {
      throw new Error("[profit-floor] pricing-v2.json low_price_exception needs max_official_usd and a min_profit_bdt between 0 and min_profit_bdt");
    }
    params.lowPriceMaxUsd = low.max_official_usd;
    params.lowPriceMinProfit = low.min_profit_bdt;
  }
  return params;
}

/** Smallest number ending in 90 that is >= value (1227.3 -> 1290, 3409 -> 3490, 3490 -> 3490). */
export function roundUpTo90(value) {
  if (!num(value)) throw new Error(`[profit-floor] cannot round ${value}`);
  return Math.ceil((value - 90) / 100 - 1e-9) * 100 + 90;
}

/**
 * The provider price a record is costed from.
 * "provider BDT price N ..." in priceBasis wins (the provider bills Bangladesh in BDT);
 * otherwise officialUSD; otherwise "provider USD N per month" in priceBasis.
 */
export function costBasis(record) {
  const basisText = String(record?.priceBasis ?? "");
  const usd = num(record?.officialUSD) && record.officialUSD > 0 ? record.officialUSD : null;
  const bdtMatch = basisText.match(/provider BDT price ([0-9]+(?:\.[0-9]+)?)/i);
  if (bdtMatch) return { kind: "bdt", bdt: Number(bdtMatch[1]), usd };
  if (usd != null) return { kind: "usd", usd };
  const usdMatch = basisText.match(/provider USD ([0-9]+(?:\.[0-9]+)?)/i);
  if (usdMatch) return { kind: "usd", usd: Number(usdMatch[1]) };
  return null;
}

export const describeBasis = (basis) => {
  if (!basis) return "UNKNOWN";
  return basis.kind === "bdt" ? `BDT ${basis.bdt}` : `USD ${basis.usd}`;
};

/** Monthly cost in BDT before AIPS profit, unrounded. */
export function costBDT(basis, params) {
  if (!basis) return null;
  const base = basis.kind === "bdt" ? basis.bdt : basis.usd * params.fx;
  return base * (1 + params.vat) * (1 + params.bankRate) + params.bankFixed;
}

/** Required net profit in BDT. A BDT-priced provider with no USD price gets the BDT 500 minimum. */
export function requiredProfitBDT(basis, params) {
  if (!basis) return null;
  const usd = num(basis.usd) ? basis.usd : 0;
  if (isLowPricePlan(basis, params)) return params.lowPriceMinProfit;
  return Math.max(params.minProfit, usd * params.profitPerUsd);
}

/**
 * Low-price exception (owner, 2026-12-22): a plan whose provider price is at or under
 * low_price_exception.max_official_usd (USD, or a BDT provider price converted at working FX)
 * needs only low_price_exception.min_profit_bdt. It still may never sell at a loss.
 */
export function isLowPricePlan(basis, params) {
  if (!basis || !num(params?.lowPriceMaxUsd)) return false;
  const usd = num(basis.usd) && basis.usd > 0 ? basis.usd
    : (basis.kind === "bdt" && num(basis.bdt) ? basis.bdt / params.fx : null);
  return usd != null && usd <= params.lowPriceMaxUsd + 1e-9;
}

/** Lowest allowed public price, already rounded up to ...90. */
export function floorBDT(basis, params) {
  if (!basis) return null;
  return roundUpTo90(costBDT(basis, params) + requiredProfitBDT(basis, params));
}

/**
 * Re-price one listing under D9/D10:
 *  - floor more than double the listed price -> REQUEST (price on request)
 *  - below the floor -> raised to the floor
 *  - otherwise unchanged (never lowered)
 */
export function repriceListing(listedBDT, basis, params) {
  const floor = floorBDT(basis, params);
  if (floor == null || !num(listedBDT)) return { action: "no-basis", floor, price: listedBDT };
  if (floor > 2 * listedBDT) return { action: "request", floor, price: null };
  if (listedBDT < floor) return { action: "raise", floor, price: floor };
  return { action: "unchanged", floor, price: listedBDT };
}

/** Shared tier (D11): below cost per seat -> request price. Seats unknown -> left alone and listed. */
export function checkSharedTier(priceBDT, basis, seats, params) {
  const cost = costBDT(basis, params);
  if (cost == null || !num(priceBDT)) return { action: "no-basis", costPerSeat: null };
  if (!num(seats) || seats <= 0) return { action: "seats-unknown", costPerSeat: null };
  const costPerSeat = cost / seats;
  return { action: priceBDT < costPerSeat ? "request" : "unchanged", costPerSeat };
}

/** Seat count of a shared tier: a matching shared plan's `seats`, else a stated "N users max" / "N-seat" / "(N max)". */
export function sharedSeats(record) {
  const plans = Array.isArray(record?.plans) ? record.plans : [];
  const plan = plans.find((item) => String(item?.deliveryType ?? "").toLowerCase() === "shared"
    && num(item?.seats) && num(item?.priceBDT) && item.priceBDT === record?.price);
  if (plan) return plan.seats;
  const text = [record?.description, record?.whatsIncluded, record?.limitations]
    .flat().filter((value) => typeof value === "string").join(" ");
  const patterns = [/(\d+)-seat shared pool/i, /shared with (\d+) users/i, /(?:\d+-)?(\d+) users max/i, /\((\d+) max\)/i];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return Number(match[1]);
  }
  return null;
}

const isShared = (value) => String(value ?? "").toLowerCase() === "shared";
const isService = (value) => String(value ?? "").toLowerCase() === "service";
const TAKA_IN_MESSAGE = /৳\s?([0-9][0-9,]*)/;

/**
 * Every reason a price breaks the net-profit floor. An empty list means the gate passes.
 * `projected` is data/public-products.json (optional: SSOT and raw checks run without it).
 */
export function findViolations({ pricing, rawProducts, projectedProducts = null }) {
  const params = floorParams(pricing);
  const violations = [];
  const rawById = new Map(rawProducts.map((record) => [record?.id, record]));

  for (const [usdKey, bdt] of Object.entries(pricing.approved_price_by_usd ?? {})) {
    const floor = floorBDT({ kind: "usd", usd: Number(usdKey) }, params);
    if (!(Number(bdt) >= floor)) violations.push(`pricing-v2 approved_price_by_usd["${usdKey}"] = ${bdt} is below the floor ${floor}`);
  }
  for (const rule of pricing.rules ?? []) {
    if (rule?.annual_fixed_bdt == null) continue;
    const floor = floorBDT({ kind: "usd", usd: Number(rule.annual_usd_per_month) * 12 }, params);
    if (!(Number(rule.annual_fixed_bdt) >= floor)) violations.push(`pricing-v2 rule ${rule.id} annual_fixed_bdt ${rule.annual_fixed_bdt} is below the yearly floor ${floor}`);
  }

  const requestIds = new Set();
  for (const item of pricing.profit_floor?.request_price_products ?? []) {
    requestIds.add(item?.id);
    const record = rawById.get(item?.id);
    if (!record) { violations.push(`profit_floor.request_price_products lists unknown product ${item?.id}`); continue; }
    if (record.requestPrice !== true || record.price != null) violations.push(`${item.id}: listed as price-on-request in pricing-v2 but data/products.json still shows a fixed price`);
  }

  for (const record of rawProducts) {
    if (!isShared(record?.accessType) || record?.requestPrice === true || !num(record?.price)) continue;
    const seats = sharedSeats(record);
    const result = checkSharedTier(record.price, costBasis(record), seats, params);
    if (result.action === "request") violations.push(`${record.id}: shared price ${record.price} is below cost per seat ${Math.ceil(result.costPerSeat)} (${seats} seats) and must be price-on-request`);
  }

  if (!projectedProducts) return violations;

  for (const listing of projectedProducts) {
    if (isService(listing?.accessType) || isShared(listing?.accessType)) continue;
    const record = rawById.get(listing?.id);
    if (num(listing?.price) && listing.requestPrice !== true) {
      if (requestIds.has(listing.id)) violations.push(`${listing.id}: must be price-on-request (D10) but shows ${listing.price}`);
      const basis = costBasis(record);
      const floor = floorBDT(basis, params);
      if (floor == null) violations.push(`${listing.id}: public price ${listing.price} has no provider cost basis (officialUSD or priceBasis)`);
      else if (listing.price < floor) violations.push(`${listing.id}: public price ${listing.price} is below the floor ${floor} (${describeBasis(basis)})`);
      if (record && num(record.price) && record.price < listing.price) violations.push(`${listing.id}: data/products.json price ${record.price} is lower than the public price ${listing.price}`);
      const message = typeof record?.whatsappMsg === "string" ? record.whatsappMsg.match(TAKA_IN_MESSAGE) : null;
      if (message && Number(message[1].replace(/,/g, "")) !== record.price) violations.push(`${listing.id}: whatsappMsg says ৳${message[1]} but the catalog price is ${record.price}`);
    }
    for (const plan of Array.isArray(listing?.plans) ? listing.plans : []) {
      if (!num(plan?.priceBDT) || plan.requestPrice === true || isShared(plan?.deliveryType)) continue;
      const basis = costBasis(plan) ?? costBasis(record);
      const floor = floorBDT(basis, params);
      if (floor == null || plan.priceBDT < floor) violations.push(`${listing.id} plan ${plan.planName ?? "?"}: public plan price ${plan.priceBDT} is below the floor ${floor ?? "(no cost basis)"}`);
    }
  }
  return violations;
}
