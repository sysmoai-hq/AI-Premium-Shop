import catalogLite from "../../../data/catalog-lite.json";
import { productPath } from "@/lib/productRoutes";
import { SERVICES, type Service } from "@/lib/services";

/**
 * Read-only adapters over the governed data files. v2 never edits or restates
 * a price: it formats the number the catalog already carries, or shows the
 * "ask for the current price" label when the record has none.
 *
 * Owner decision of 2 Dec 2026: no shared, family or seat-splitting plan may
 * appear. The generated public projection already excludes them; this filter
 * is a second, fail-closed guard for the raw committed file.
 */
type LiteRecord = { slug: string; name: string; brand: string; category: string; tier: string; price: number | null; requestPrice: boolean };

const BLOCKED_PLAN = /shared|family|seat/i;

export type V2Plan = { key: string; label: string; price: number | null };
export type V2Family = { slug: string; name: string; brand: string; category: string; href: string; plans: V2Plan[]; fromPrice: number | null };

const records = ((catalogLite as { products?: LiteRecord[] }).products ?? []).filter(
  (record) => !BLOCKED_PLAN.test(record.tier ?? "") && !BLOCKED_PLAN.test(record.name ?? ""),
);

function build(): V2Family[] {
  const bySlug = new Map<string, V2Family>();
  for (const record of records) {
    let family = bySlug.get(record.slug);
    if (!family) {
      family = { slug: record.slug, name: (record.name || record.brand).split(" — ")[0].trim() || record.brand, brand: record.brand, category: record.category, href: productPath(record.slug), plans: [], fromPrice: null };
      bySlug.set(record.slug, family);
    }
    const price = record.requestPrice || typeof record.price !== "number" ? null : record.price;
    family.plans.push({ key: `${record.slug}:${record.tier}`, label: record.tier || record.name, price });
    if (price !== null && (family.fromPrice === null || price < family.fromPrice)) family.fromPrice = price;
  }
  return [...bySlug.values()];
}

export const V2_FAMILIES: V2Family[] = build();

export function familyBySlug(slug: string): V2Family | undefined {
  return V2_FAMILIES.find((family) => family.slug === slug);
}

/** Formats a catalog amount. Digits follow the page language; the amount is never changed. */
export function formatTaka(amount: number, locale: string): string {
  return `BDT ${amount.toLocaleString(locale === "bn" ? "bn-BD" : "en-US")}`;
}

export const V2_SERVICES: Service[] = SERVICES;

export function serviceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const V2_CATEGORIES = ["ai-assistant", "ai-image", "ai-video", "ai-voice-music", "ai-code", "ai-workspace", "ai-writing", "ai-design", "bundles"] as const;

export const V2_SEGMENTS = [
  { key: "students", title: "segStudents", text: "segStudentsText", en: "/best-ai-for-students", bn: "/students-bn" },
  { key: "freelancers", title: "segFreelancers", text: "segFreelancersText", en: "/best-ai-for-freelancers", bn: "/freelancers-bn" },
  { key: "smb", title: "segSmb", text: "segSmbText", en: "/best-ai-for-business", bn: "/smb-bn" },
  { key: "creators", title: "segCreators", text: "segCreatorsText", en: "/best-ai-for-creators", bn: "/creators-bn" },
  { key: "developers", title: "segDevelopers", text: "segDevelopersText", en: "/best-ai-for-developers", bn: "/developers-bn" },
  { key: "educators", title: "segEducators", text: "segEducatorsText", en: "/guides/educators", bn: "/educators-bn" },
] as const;
