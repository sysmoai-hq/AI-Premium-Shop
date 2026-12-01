import { expect, test } from "@playwright/test";

// The served (pre-JavaScript) page and the rendered page must name the tool being compared,
// not only its vendor: "Gemini", not "Google"; "GitHub Copilot", not "GitHub".
const PAGES = [
  { route: "/chatgpt-vs-gemini", name: "Gemini (Google AI Pro)", vendorOnly: /vs Google(?! AI)/ },
  { route: "/claude-vs-gemini", name: "Gemini (Google AI Pro)", vendorOnly: /vs Google(?! AI)/ },
  { route: "/copilot-vs-cursor", name: "GitHub Copilot", vendorOnly: /GitHub vs/ },
];

for (const { route, name, vendorOnly } of PAGES) {
  test(`${route} names ${name} before and after JavaScript runs`, async ({ page, request }) => {
    const served = await (await request.get(`${route}/`)).text();
    const title = served.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
    const heading = served.match(/<h1>([^<]*)<\/h1>/)?.[1] ?? "";
    expect(title).toContain(name);
    expect(title.length).toBeLessThanOrEqual(68);
    expect(title).not.toMatch(vendorOnly);
    expect(heading).toContain(name);
    expect(heading).not.toMatch(vendorOnly);

    await page.goto(route);
    await expect(page.locator("#prerender-shell")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(name);
    await expect(page).toHaveTitle(new RegExp(name.replace(/[()]/g, "\\$&")));
  });
}
