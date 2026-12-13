// Reviewed meta descriptions for product and brand routes (data/meta-descriptions.json).
// The build validates every entry against the public catalog (scripts/validate-meta-descriptions.mjs)
// and the crawler HTML reads the same file, so the description after hydration matches view-source.
import metaDescriptionsData from "../../data/meta-descriptions.json";

const ROUTES: Record<string, string> = metaDescriptionsData.routes;

export function metaDescriptionFor(route: string): string | null {
  return ROUTES[route] ?? null;
}
