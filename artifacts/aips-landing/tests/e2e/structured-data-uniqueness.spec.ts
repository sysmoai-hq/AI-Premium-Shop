import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

// Every prerendered route may carry at most ONE FAQPage and at most ONE Product node,
// both in the HTML a non-JS crawler reads and in the page Googlebot renders.
//
// `vite preview` answers /<route> with the SPA shell, not dist/public/<route>/index.html,
// so the other specs never see the prerendered <head> JSON-LD next to the copy React
// renders. Production serves the prerendered file; this spec does the same by
// fulfilling the document request with it. Without that, the duplicates shipped by
// #284 (FAQPage twice on brand pages, Product twice on guide pages) went unseen.

const DIST = path.join(process.cwd(), "dist/public");
const MANAGED = /"@type"\s*:\s*(?:"(?:FAQPage|Product)"|\[[^\]]*"(?:FAQPage|Product)")/;

type SchemaNode = Record<string, unknown>;

function types(node: SchemaNode): string[] {
  const value = node?.["@type"];
  return Array.isArray(value) ? value.map(String) : value ? [String(value)] : [];
}

function schemaNodes(raw: string[]): SchemaNode[] {
  return raw.flatMap((text) => {
    try {
      const parsed = JSON.parse(text);
      return (Array.isArray(parsed) ? parsed : [parsed]).flatMap((node: SchemaNode) =>
        Array.isArray(node?.["@graph"]) ? [node, ...(node["@graph"] as SchemaNode[])] : [node],
      );
    } catch {
      return [];
    }
  });
}

function staticSchema(html: string): SchemaNode[] {
  return schemaNodes([...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]));
}

const count = (nodes: SchemaNode[], type: string) => nodes.filter((node) => types(node).includes(type)).length;
const questionNames = (nodes: SchemaNode[]) =>
  nodes
    .filter((node) => types(node).includes("FAQPage"))
    .flatMap((node) => (Array.isArray(node.mainEntity) ? node.mainEntity : []))
    .map((item: SchemaNode) => String(item?.name ?? "").replace(/\s+/g, " ").trim().toLowerCase());

function prerenderedRoutes(): Array<{ route: string; file: string }> {
  if (!fs.existsSync(DIST)) return [];
  const routes: Array<{ route: string; file: string }> = [];
  (function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "assets") walk(full);
      } else if (entry.name === "index.html" && dir !== DIST && MANAGED.test(fs.readFileSync(full, "utf8"))) {
        routes.push({ route: `/${path.relative(DIST, dir).split(path.sep).join("/")}`, file: full });
      }
    }
  })(DIST);
  return routes.sort((a, b) => a.route.localeCompare(b.route));
}

async function renderedSchema(page: Page) {
  return schemaNodes(await page.locator('script[type="application/ld+json"]').allTextContents());
}

const ROUTES = prerenderedRoutes();

test("the build has prerendered routes with FAQPage or Product schema to check", () => {
  expect(ROUTES.length, "run `pnpm run build` first").toBeGreaterThan(0);
});

for (const { route, file } of ROUTES) {
  test(`${route} emits at most one FAQPage and one Product node, before and after React renders`, async ({ page }) => {
    const html = fs.readFileSync(file, "utf8");
    const prerendered = staticSchema(html);
    expect(count(prerendered, "FAQPage"), "FAQPage nodes in prerendered HTML").toBeLessThanOrEqual(1);
    expect(count(prerendered, "Product"), "Product nodes in prerendered HTML").toBeLessThanOrEqual(1);

    // Serve the document exactly as production does: the prerendered file for this route.
    // Third-party requests (analytics, media CDN) cannot change JSON-LD; skip them so the page settles fast.
    await page.route((url) => url.hostname !== "localhost", (request) => request.abort());
    await page.route((url) => url.hostname === "localhost" && url.pathname === route, (request) =>
      request.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html }),
    );
    await page.goto(route);
    await expect(page.locator("#root > *").first()).toBeAttached();
    await page.waitForLoadState("networkidle");

    // Schema arrives in steps (route chunk, SEOHead effect, then the Tier-A catalog fetch).
    // Give the last async step time to land before counting.
    await page.waitForTimeout(1_000);
    const nodes = await renderedSchema(page);
    expect(count(nodes, "FAQPage"), "FAQPage nodes after React renders").toBeLessThanOrEqual(1);
    expect(count(nodes, "Product"), "Product nodes after React renders").toBeLessThanOrEqual(1);
    if (count(prerendered, "FAQPage") > 0) expect(count(nodes, "FAQPage"), "the FAQPage is kept").toBe(1);

    // Nothing is lost: every prerendered FAQ question is still in the rendered FAQPage.
    const rendered = new Set(questionNames(nodes));
    for (const question of questionNames(prerendered)) expect(rendered, `FAQ question kept: ${question}`).toContain(question);
  });
}
