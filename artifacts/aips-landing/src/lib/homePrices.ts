import catalog from "../../data/catalog-lite.json";
import { formatBDT } from "@/lib/format";

type Row = { slug: string; name: string; price: number | null; requestPrice?: boolean };
const rows = (catalog as { products: Row[] }).products;

/** Plans on the buyer's own account. The public build names ChatGPT Business by its seat: "… Access (per user)". */
const OWN_ACCOUNT = /— (?:Personal|.*\(per user\))$/;

/** Lowest published monthly price of such a plan, for example "৳3,490" or "৳5,190/user"; null when none is published. */
export function ownAccountPriceLabel(path: string): string | null {
  const slug = path.replace(/^\/+/, "");
  const plans = rows.filter((row) => row.slug === slug && OWN_ACCOUNT.test(row.name) && !row.requestPrice && row.price != null);
  if (!plans.length) return null;
  const cheapest = plans.reduce((low, plan) => (Number(plan.price) < Number(low.price) ? plan : low));
  return `${formatBDT(Number(cheapest.price))}${cheapest.name.endsWith("(per user)") ? "/user" : ""}`;
}
