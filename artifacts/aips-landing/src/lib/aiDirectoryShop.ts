// What AI Premium Shop can offer for a directory tool. Pure logic with no
// browser or bundler APIs: the React pages and scripts/prerender-ai-directory.mjs
// both import this file, so the static HTML and the live page cannot disagree.
//
// Prices come only from the governed public catalog that the caller passes in
// (data/catalog-lite.json in the browser, data/public-products.json at build).
// The directory data itself carries no price.
import { productPath } from "./productRoutes.ts";

export interface CatalogRecord {
  slug: string;
  name: string;
  price?: number | null;
  requestPrice?: boolean;
}

export interface MapEntry {
  category: string;
  closed: boolean;
  plan?: string[];
  service?: string[];
}

export interface ShopPlan {
  label: string;
  price: number;
  href: string;
}

export interface ShopLink {
  label: string;
  href: string;
}

export type OfferKind = "priced" | "ask" | "service" | "info" | "none";

export interface ShopOffer {
  kind: OfferKind;
  from: number | null;
  plans: ShopPlan[];
  /** Product pages to read when there is no fixed price to show. */
  links: ShopLink[];
}

// Kept in step with the retired product on /products and in the navigation.
const RETIRED = new Set(["replit-bangladesh"]);
const NOTHING: ShopOffer = { kind: "none", from: null, plans: [], links: [] };

export function groupCatalog(records: readonly CatalogRecord[]): Map<string, CatalogRecord[]> {
  const families = new Map<string, CatalogRecord[]>();
  for (const record of records) {
    if (RETIRED.has(record.slug)) continue;
    families.set(record.slug, [...(families.get(record.slug) ?? []), record]);
  }
  return families;
}

const familyName = (name: string) => name.split(/—\s*/)[0].split(/\s+-\s+/)[0].trim();

const isPriced = (record: CatalogRecord) =>
  !record.requestPrice && typeof record.price === "number" && record.price > 0;

export function shopOffer(
  entry: MapEntry | undefined,
  catalog: ReadonlyMap<string, CatalogRecord[]>,
  informational: ReadonlyMap<string, string>,
): ShopOffer {
  // A product its maker has closed is never offered, whatever the catalog still lists.
  if (!entry || entry.closed) return NOTHING;

  const linkTo = (slug: string, name: string): ShopLink => ({ label: familyName(name), href: productPath(slug) });
  const listed = (slugs: string[] = []) =>
    slugs.flatMap((slug) => {
      const records = catalog.get(slug);
      return records ? [{ slug, records }] : [];
    });

  const sold = listed(entry.plan);
  const plans = new Map<string, ShopPlan>();
  for (const { slug, records } of sold) {
    for (const record of records.filter(isPriced)) {
      const plan = { label: record.name, price: Number(record.price), href: productPath(slug) };
      plans.set(`${plan.label}|${plan.price}`, plan);
    }
  }
  if (plans.size) {
    const ordered = [...plans.values()].sort((a, b) => a.price - b.price || a.label.localeCompare(b.label));
    return { kind: "priced", from: ordered[0].price, plans: ordered, links: [] };
  }
  if (sold.length) {
    return { ...NOTHING, kind: "ask", links: sold.map(({ slug, records }) => linkTo(slug, records[0].name)) };
  }
  const services = listed(entry.service);
  if (services.length) {
    return { ...NOTHING, kind: "service", links: services.map(({ slug, records }) => linkTo(slug, records[0].name)) };
  }
  const pages = [...(entry.plan ?? []), ...(entry.service ?? [])].filter((slug) => informational.has(slug) && !RETIRED.has(slug));
  if (pages.length) {
    return { ...NOTHING, kind: "info", links: pages.map((slug) => linkTo(slug, informational.get(slug) ?? slug)) };
  }
  return NOTHING;
}

/** Something the shop sells now. An information page is a reference, not an offer. */
export const isOffered = (kind: OfferKind) => kind === "priced" || kind === "ask" || kind === "service";

/** Order tools for a reader: shop prices first, then other offers, then the rest, closed last. */
export function offerRank(kind: OfferKind, closed: boolean): number {
  if (closed) return 3;
  if (kind === "priced") return 0;
  return isOffered(kind) ? 1 : 2;
}

export const takaText = (amount: number) => `৳${amount.toLocaleString("en-US")}`;
