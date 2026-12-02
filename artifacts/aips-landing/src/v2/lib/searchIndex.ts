import { V2_FAMILIES, V2_SEGMENTS, V2_SERVICES } from "./data";
import type { SearchDoc } from "./search";
import type { T, V2Locale } from "../i18n";

const SERVICE_TAGS: Array<[RegExp, string[]]> = [
  [/website|landing|e-?commerce|wordpress/i, ["website", "smb"]],
  [/training|workshop|setup/i, ["training", "setup", "freelancers", "students"]],
  [/content|video/i, ["content", "creators", "ai-video"]],
  [/seo|google business/i, ["seo", "smb"]],
  [/agent|automation|support assistant/i, ["agent", "smb"]],
  [/developer|api/i, ["developers", "ai-code"]],
];

/** Builds the search index for one language. Tool and service names stay as the data has them. */
export function buildSearchIndex(t: T, locale: V2Locale): SearchDoc[] {
  const docs: SearchDoc[] = [];
  for (const family of V2_FAMILIES) {
    docs.push({ id: `tool:${family.slug}`, kind: "tool", title: family.name, href: family.href, text: `${family.brand} ${family.category} ${family.plans.map((plan) => plan.label).join(" ")}`, tags: [family.category] });
  }
  for (const service of V2_SERVICES) {
    const tags = SERVICE_TAGS.filter(([pattern]) => pattern.test(service.name)).flatMap(([, list]) => list);
    docs.push({ id: `service:${service.slug}`, kind: "service", title: service.name, href: `/services/${service.slug}`, text: `${service.summary} ${service.audience ?? ""}`, tags });
  }
  for (const segment of V2_SEGMENTS) {
    docs.push({ id: `segment:${segment.key}`, kind: "segment", title: t(segment.title), href: locale === "bn" ? segment.bn : segment.en, text: t(segment.text), tags: [segment.key] });
  }
  return docs;
}
