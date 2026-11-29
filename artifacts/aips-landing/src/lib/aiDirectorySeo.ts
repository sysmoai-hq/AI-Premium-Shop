// Title, description and address of every directory page. The React pages and
// scripts/prerender-ai-directory.mjs both read this, so the two never differ.
// These pages answer "which tool does what"; the /ai-* category pages keep the
// "price in Bangladesh" searches, so the wording here stays away from them.
const SITE = "https://aipremiumshop.com";
const BRAND = "AI Premium Shop";
const TITLE_LIMIT = 70;

const fit = (...options: string[]) => options.find((title) => title.replace(/&/g, "&amp;").length <= TITLE_LIMIT) ?? options[options.length - 1];

export const directoryPageMeta = {
  hub: (tools: number, categories: number, needs: number) => ({
    path: "/ai-tools",
    canonical: `${SITE}/ai-tools`,
    heading: "AI Tools Directory",
    title: `AI Tools Directory: ${tools} Tools by Category and Need | ${BRAND}`.length <= TITLE_LIMIT
      ? `AI Tools Directory: ${tools} Tools by Category and Need | ${BRAND}`
      : `AI Tools Directory by Category and Need | ${BRAND}`,
    description: `Find the right AI tool: ${tools} tools in ${categories} categories and ${needs} needs, with uses, limits and AI Premium Shop plans in taka.`,
  }),
  category: (key: string, name: string, count: number) => ({
    path: `/ai-tools/category/${key}`,
    canonical: `${SITE}/ai-tools/category/${key}`,
    heading: name,
    title: fit(`${name}: AI Tool Directory | ${BRAND}`, `${name} Tool Directory | ${BRAND}`, `${name} | ${BRAND}`),
    description: `${name}: ${count} tools with what each one does, good uses, limits to know and AI Premium Shop plans where available.`,
  }),
  need: (key: string, name: string, count: number) => ({
    path: `/ai-tools/need/${key}`,
    canonical: `${SITE}/ai-tools/need/${key}`,
    heading: name,
    title: fit(`AI Tools for ${name} | ${BRAND}`, `Tools for ${name} | ${BRAND}`, `${name} | ${BRAND}`),
    description: `${count} AI tools that help with this need: ${name}. Compare what they do and open each one for uses and limits.`,
  }),
};
