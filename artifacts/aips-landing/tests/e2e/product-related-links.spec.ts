import { test, expect } from "@playwright/test";

// The static copy of each generic /product/ page (what a crawler or a reader without JavaScript gets) links to other tools
// of the same category, names the category in words, and keeps its head exactly as before.

const PAGES = ["/product/clickup-ai-bangladesh", "/product/airtable-ai-bangladesh", "/product/copy-ai-pro-bangladesh"];

for (const path of PAGES) {
  test(`${path}: static page lists other tools of its category, and every link has a page`, async ({ request }) => {
    const response = await request.get(`${path}/index.html`);
    expect(response.status()).toBe(200);
    const html = await response.text();

    expect(html).toMatch(new RegExp(`<link rel="canonical" href="https://aipremiumshop.com${path}"`));
    expect(html.match(/<h1>/g)?.length).toBe(1);
    expect(html).not.toMatch(/<a href="\/ai-[a-z-]+">ai-[a-z-]+<\/a>/); // no raw category key as link text

    const section = html.match(/<h2>More [^<]+ tools<\/h2><ul>([\s\S]*?)<\/ul>/);
    expect(section, "related section present").not.toBeNull();
    const hrefs = [...section![1].matchAll(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g)].map((m) => m[1]);
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs).not.toContain(path);

    for (const href of hrefs) {
      const target = await request.get(`${href}/index.html`);
      expect(target.status(), `${href} has a built page`).toBe(200);
    }
  });
}
