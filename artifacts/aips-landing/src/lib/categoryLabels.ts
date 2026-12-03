// Visitor-facing names for the catalog category keys ("ai-workspace" -> "AI Workspace").
// Used where a page used to show the raw key as text. Structured data keeps using the key, so it is not changed by this.
export const CATEGORY_LABELS: Record<string, string> = {
  "ai-assistant": "AI Chat & Assistants",
  "ai-image": "AI Image & Design",
  "ai-video": "AI Video",
  "ai-voice-music": "AI Voice & Music",
  "ai-code": "AI Code & Development",
  "ai-workspace": "AI Workspace",
  "ai-writing": "AI Writing & SEO",
  "ai-design": "AI Design & Creative",
  bundles: "Bundles & Services",
};

/** The visitor-facing name for a category key; an unknown key becomes readable words instead of a raw slug. */
export function categoryLabel(key: string): string {
  const known = CATEGORY_LABELS[key];
  if (known) return known;
  return key
    .split("-")
    .filter(Boolean)
    .map((part) => (part.toLowerCase() === "ai" ? "AI" : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(" ");
}
