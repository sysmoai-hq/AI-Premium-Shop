import HREFLANG_PAIRS from "./hreflang-pairs.json";

/**
 * English <-> Bangla page pairs. Single source of truth for hreflang: the
 * prerender (scripts/prerender-products.mjs) reads the same JSON file, so the
 * tags crawlers get in the static HTML and the tags after hydration match.
 * A route with no entry gets NO hreflang tags at all.
 */
export const hreflangPairs: Readonly<Record<string, string>> = HREFLANG_PAIRS;

const isBangla = (route: string) => route === "/bn" || route.endsWith("-bn");

/** The hreflang set for a route, or null when the route has no language pair. */
export function hreflangFor(route: string): Record<string, string> | null {
  const path = route !== "/" ? route.replace(/\/+$/, "") : route;
  const other = hreflangPairs[path];
  if (!other) return null;
  const en = isBangla(path) ? other : path;
  const bn = isBangla(path) ? path : other;
  return { "en-BD": en, "bn-BD": bn, "x-default": en };
}
