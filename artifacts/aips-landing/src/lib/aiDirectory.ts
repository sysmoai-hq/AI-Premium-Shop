// Browser side of the AI tools directory. The data is exported from the shared
// catalog into data/ai-directory/; tool lists load only when a page needs them.
import { useEffect, useState } from "react";
import metaData from "../../data/ai-directory/meta.json";
import mapData from "../../data/ai-directory/aips-map.json";
import catalogData from "../../data/catalog-lite.json";
import informationalData from "../../data/informational-products.json";
import { groupCatalog, offerRank, shopOffer, type CatalogRecord, type MapEntry, type ShopOffer } from "./aiDirectoryShop";

export interface Bilingual {
  en: string;
  bn: string;
}

export interface BilingualList {
  en: string[];
  bn: string[];
}

export interface ToolSummary {
  slug: string;
  name: string;
  category: string;
  needs: string[];
  demand: number;
  status: string;
  free: boolean;
  what: Bilingual;
}

export interface ToolRecord extends ToolSummary {
  provider: string;
  uses: BilingualList;
  limits: BilingualList;
  officialUrl: string;
  checkedOn: string;
}

export const DIRECTORY = metaData;
export type DirectoryCategory = (typeof metaData.categories)[number];
export type DirectoryNeed = (typeof metaData.needs)[number];

export const categoryByKey = (key: string) => DIRECTORY.categories.find((category) => category.key === key);
export const needByKey = (key: string) => DIRECTORY.needs.find((need) => need.key === key);

const MAP = mapData.tools as Record<string, MapEntry>;
const CATALOG = groupCatalog(catalogData.products as CatalogRecord[]);
const INFORMATIONAL = new Map(
  ((informationalData as { products?: Array<{ slug: string; name: string }> }).products ?? []).map(
    (product) => [product.slug, product.name] as const,
  ),
);

export const offerFor = (slug: string): ShopOffer => shopOffer(MAP[slug], CATALOG, INFORMATIONAL);

/** Tools in a category that have an AI Premium Shop price, counted without loading the tool lists. */
export const PRICED_PER_CATEGORY: Record<string, number> = {};
export let PRICED_TOTAL = 0;
for (const [slug, entry] of Object.entries(MAP)) {
  if (offerFor(slug).kind !== "priced") continue;
  PRICED_PER_CATEGORY[entry.category] = (PRICED_PER_CATEGORY[entry.category] ?? 0) + 1;
  PRICED_TOTAL += 1;
}

export function forReaders<T extends ToolSummary>(tools: readonly T[]): T[] {
  // The export already orders by demand; this stable sort only moves shop and closed items.
  return [...tools].sort(
    (a, b) =>
      offerRank(offerFor(a.slug).kind, a.status === "closed") - offerRank(offerFor(b.slug).kind, b.status === "closed"),
  );
}

export const matchesQuery = (tool: ToolSummary & { provider?: string }, query: string) =>
  `${tool.name} ${tool.provider ?? ""} ${tool.what.en} ${tool.what.bn}`.toLowerCase().includes(query);

const categoryFiles = import.meta.glob<{ tools: ToolRecord[] }>("../../data/ai-directory/categories/*.json", {
  import: "default",
});

export async function loadCategory(key: string): Promise<ToolRecord[]> {
  const file = categoryFiles[`../../data/ai-directory/categories/${key}.json`];
  if (!file) throw new Error(`Unknown directory category: ${key}`);
  return (await file()).tools;
}

export async function loadIndex(): Promise<ToolSummary[]> {
  const index = await import("../../data/ai-directory/tools-index.json");
  return index.default.tools;
}

export type Loaded<T> = { state: "loading" } | { state: "ready"; value: T } | { state: "failed" };

/** Load once per key; a stale answer for an earlier key is ignored. */
export function useLoaded<T>(key: string, load: () => Promise<T>): Loaded<T> {
  const [result, setResult] = useState<{ key: string; data: Loaded<T> }>({ key, data: { state: "loading" } });
  useEffect(() => {
    let current = true;
    load().then(
      (value) => current && setResult({ key, data: { state: "ready", value } }),
      () => current && setResult({ key, data: { state: "failed" } }),
    );
    return () => {
      current = false;
    };
    // `load` is rebuilt on every render; the key says when the answer changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return result.key === key ? result.data : { state: "loading" };
}

export type DirectoryLang = "en" | "bn";
const LANG_KEY = "aips.directory.lang";

export function useDirectoryLang(): [DirectoryLang, (lang: DirectoryLang) => void] {
  const [lang, setLang] = useState<DirectoryLang>(() => {
    try {
      return window.localStorage.getItem(LANG_KEY) === "bn" ? "bn" : "en";
    } catch {
      return "en";
    }
  });
  const choose = (next: DirectoryLang) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Private browsing: the choice simply lasts until the page closes.
    }
  };
  return [lang, choose];
}

/** Bangla when asked for and available; English otherwise. */
export const textIn = (value: Bilingual, lang: DirectoryLang) => (lang === "bn" && value.bn ? value.bn : value.en);
export const listIn = (value: BilingualList, lang: DirectoryLang) => (lang === "bn" && value.bn.length ? value.bn : value.en);
