// Per-family product data, loaded on demand.
//
// scripts/generate-product-families.mjs writes one JSON file per product family
// from the governed public projection. A product page loads only its own family
// (a few kB) instead of the whole catalog. Vite turns every file matched here
// into its own lazily loaded chunk.
const loaders = import.meta.glob<unknown[]>("../generated/product-families/*.json", { import: "default" });

const cache = new Map<string, Promise<unknown[]>>();
const EMPTY: Promise<unknown[]> = Promise.resolve([]);

/** True when the public catalog has at least one record for this family. Known without loading anything. */
export function hasProductFamily(slug: string): boolean {
  return `../generated/product-families/${slug}.json` in loaders;
}

/**
 * Records of one product family, in catalog order. Resolves to an empty list for
 * a family that is not in the public catalog. The same promise is returned for
 * the same slug, so it can be passed to React's `use()`.
 */
export function loadProductFamily<T>(slug: string): Promise<T[]> {
  const loader = loaders[`../generated/product-families/${slug}.json`];
  if (!loader) return EMPTY as Promise<T[]>;
  let pending = cache.get(slug);
  if (!pending) {
    // A failed download must not be remembered, or the family could never be retried.
    pending = loader().catch((error: unknown) => {
      cache.delete(slug);
      throw error;
    });
    cache.set(slug, pending);
  }
  return pending as Promise<T[]>;
}
