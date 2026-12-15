// Builds the concierge's tool facts from the public AI directory
// (artifacts/aips-landing/data/ai-directory). Used by prepare-cloudflare.mjs.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
// Figures such as quotas and prices go out of date fastest, so lines with a digit are left out.
const plain = (list, max) => (list ?? []).filter((t) => !/[\d$]/.test(t)).slice(0, max);

/** @returns {Record<string, {what: string, uses: string[], limits: string[], free: boolean | null, checkedOn: string | null}>} keyed by catalog path */
export function buildToolFacts(dir, catalogPaths) {
  const { tools } = read(join(dir, "aips-map.json"));
  const categories = new Map();
  const toolsIn = (key) => {
    if (!categories.has(key)) {
      const data = read(join(dir, "categories", `${key}.json`));
      categories.set(key, new Map((Array.isArray(data) ? data : data.tools).map((t) => [t.slug, t])));
    }
    return categories.get(key);
  };
  const out = {};
  for (const [slug, entry] of Object.entries(tools)) {
    if (entry.closed) continue;
    const tool = toolsIn(entry.category).get(slug);
    if (!tool?.what?.en || /\d/.test(tool.what.en)) continue;
    for (const plan of entry.plan ?? []) {
      const path = [`/${plan}`, `/product/${plan}`].find((p) => catalogPaths.has(p));
      if (!path || out[path]) continue;
      out[path] = {
        what: tool.what.en,
        uses: plain(tool.uses?.en, 3),
        limits: plain(tool.limits?.en, 2),
        free: typeof tool.free === "boolean" ? tool.free : null,
        checkedOn: tool.checkedOn ?? null,
      };
    }
  }
  return out;
}
