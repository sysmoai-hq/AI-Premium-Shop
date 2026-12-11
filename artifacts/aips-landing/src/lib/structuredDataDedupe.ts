/**
 * One FAQPage and one Product node per rendered page.
 *
 * Prerendered HTML carries the page's FAQPage / Product JSON-LD in <head> for
 * crawlers that do not run JavaScript. Once React mounts, the page renders the
 * same nodes again (ProductGuide in the body, SEOHead in the head), so a
 * rendering crawler such as Googlebot saw every FAQPage, and on some routes the
 * Product node, twice.
 *
 * At boot every JSON-LD script already in the document is tagged as the
 * prerender copy. When React adds its own FAQPage or Product node, the prerender
 * copy is removed, but only when nothing is lost: every prerender FAQ question
 * must also be in a React-owned FAQPage, and a prerender Product is removed only
 * when a React-owned Product with the same name is at least as rich. React-owned
 * scripts are never touched (React must keep owning the nodes it rendered).
 * After a client-side navigation the prerender copies describe the previous URL,
 * so they are removed outright.
 */
const SELECTOR = 'script[type="application/ld+json"]';
const PRERENDER_ATTR = "data-prerender-schema";
const MANAGED_TYPES = ["FAQPage", "Product"] as const;

type SchemaNode = Record<string, unknown>;

function types(node: SchemaNode): string[] {
  const value = node["@type"];
  return Array.isArray(value) ? value.map(String) : value ? [String(value)] : [];
}

function nodesOf(script: Element): SchemaNode[] {
  try {
    const parsed: unknown = JSON.parse(script.textContent ?? "");
    const list = Array.isArray(parsed) ? parsed : [parsed];
    return list.flatMap((node) => {
      if (!node || typeof node !== "object") return [];
      const graph = (node as SchemaNode)["@graph"];
      return Array.isArray(graph) ? [node as SchemaNode, ...(graph as SchemaNode[])] : [node as SchemaNode];
    });
  } catch {
    return [];
  }
}

const questionName = (item: unknown) => String((item as SchemaNode | null)?.name ?? "").replace(/\s+/g, " ").trim().toLowerCase();
const questions = (node: SchemaNode) => (Array.isArray(node.mainEntity) ? node.mainEntity : []).map(questionName).filter(Boolean);
const productName = (node: SchemaNode) => String(node.name ?? "").trim().toLowerCase();
const richness = (node: SchemaNode) => JSON.stringify(node).length;

/** A prerender node is redundant when a React-owned node already carries everything in it. */
function isCovered(node: SchemaNode, live: SchemaNode[]): boolean {
  const nodeTypes = types(node);
  if (nodeTypes.includes("FAQPage")) {
    const liveQuestions = new Set(live.filter((other) => types(other).includes("FAQPage")).flatMap(questions));
    return liveQuestions.size > 0 && questions(node).every((question) => liveQuestions.has(question));
  }
  if (nodeTypes.includes("Product")) {
    return live.some((other) => types(other).includes("Product") && productName(other) === productName(node) && richness(other) >= richness(node));
  }
  return false;
}

const isManaged = (node: SchemaNode) => types(node).some((type) => (MANAGED_TYPES as readonly string[]).includes(type));

export function dedupeStructuredData(navigatedAway: boolean) {
  const scripts = [...document.querySelectorAll(SELECTOR)];
  const prerender = scripts.filter((script) => script.hasAttribute(PRERENDER_ATTR));
  const live = scripts.filter((script) => !script.hasAttribute(PRERENDER_ATTR)).flatMap(nodesOf);
  for (const script of prerender) {
    const managed = nodesOf(script).filter(isManaged);
    if (!managed.length) continue;
    if (navigatedAway || managed.every((node) => isCovered(node, live))) script.remove();
  }
}

export function installStructuredDataDedupe() {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return () => {};
  document.querySelectorAll(SELECTOR).forEach((script) => script.setAttribute(PRERENDER_ATTR, "true"));
  const landingPath = window.location.pathname;
  let queued = false;
  let navigationCleared = false;
  const run = () => {
    queued = false;
    const navigatedAway = window.location.pathname !== landingPath;
    dedupeStructuredData(navigatedAway);
    if (navigatedAway) navigationCleared = true;
  };
  const observer = new MutationObserver((records) => {
    if (queued) return;
    const pendingNavigation = !navigationCleared && window.location.pathname !== landingPath;
    const touchesSchema = pendingNavigation || records.some((record) => [...record.addedNodes].some((node) => node instanceof Element && (node.matches(SELECTOR) || node.querySelector(SELECTOR) !== null)));
    if (!touchesSchema) return;
    queued = true;
    queueMicrotask(run);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  return () => observer.disconnect();
}
