import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Tools that closed to new customers keep their page as a reference: no price, no order link,
// and a way on to tools the shop still sells.
type Entry = { note: string; links: Array<{ label: string; slug: string }> };
const pages = JSON.parse(readFileSync(new URL("../../data/informational-alternatives.json", import.meta.url), "utf8")).pages as Record<string, Entry>;
const ROUTES: Record<string, string> = {
  "cursor-bangladesh": "/cursor-bangladesh",
  "amazon-q-developer-bangladesh": "/product/amazon-q-developer-bangladesh",
  "flowise-ai-bangladesh": "/product/flowise-ai-bangladesh",
};

test("every closed tool with alternatives is covered here", () => {
  expect(Object.keys(pages).sort()).toEqual(Object.keys(ROUTES).sort());
});

for (const [slug, route] of Object.entries(ROUTES)) {
  test(`${route} offers no plan and leads to current alternatives`, async ({ page, request }) => {
    const served = await (await request.get(`${route}/index.html`)).text();
    expect(served).toContain("No current purchasable AI Premium Shop plan is published");
    expect(served).toContain("Current alternatives");
    expect(served).not.toMatch(/"@type"\s*:\s*"(?:Product|Offer|AggregateOffer)"/);

    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator("#prerender-shell")).toHaveCount(0);
    const box = page.getByTestId("informational-alternatives");
    await expect(box).toContainText(pages[slug].note);
    for (const link of pages[slug].links) {
      const anchor = box.getByRole("link", { name: link.label, exact: true });
      const href = (await anchor.getAttribute("href")) as string;
      expect(href.endsWith(link.slug)).toBe(true);
      expect(served).toContain(`href="${href}"`);
    }
    expect(await page.locator("#main-content").innerText()).not.toMatch(/৳|BDT/);
  });
}

test("the Copilot vs Cursor page prices Copilot and offers no Cursor plan", async ({ page, request }) => {
  const served = await (await request.get("/copilot-vs-cursor/index.html")).text();
  expect(served).toContain('data-go6-not-sold="cursor-bangladesh"');

  await page.goto("/copilot-vs-cursor", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("GitHub Copilot vs Cursor");
  await expect(page.getByText("Not currently sold by AI Premium Shop")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "View listing status and alternatives" })).toHaveAttribute("href", "/cursor-bangladesh");
});
