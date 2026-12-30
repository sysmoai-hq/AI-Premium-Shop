import catalog from "../../data/catalog-lite.json";
import { formatBDT } from "@/lib/format";

type Row = { slug: string; name: string; price: number | null; requestPrice?: boolean };
const rows = (catalog as { products: Row[] }).products;

/** Lowest published monthly price of a plan on the buyer's own account, for example "৳3,490"; null when none is published. */
export function ownAccountPriceLabel(path: string): string | null {
  const slug = path.replace(/^\/+/, "");
  const prices = rows
    .filter((row) => row.slug === slug && /—\s*Personal$/.test(row.name) && !row.requestPrice && row.price != null)
    .map((row) => Number(row.price));
  return prices.length ? formatBDT(Math.min(...prices)) : null;
}
