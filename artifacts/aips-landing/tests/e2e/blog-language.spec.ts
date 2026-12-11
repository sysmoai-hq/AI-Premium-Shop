import { expect, test, type Page } from "@playwright/test";

// Blog posts written in Bangla carry "lang": "bn-BD" in data/blog-guides.json.
// Both the crawler HTML (scripts/sanitize-blog-prerender.mjs) and the hydrated
// page (BlogPostPage → SEOHead) must say so; English posts stay "en".

async function language(page: Page) {
  return page.evaluate(() => {
    const posting = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((el) => JSON.parse(el.textContent || "{}"))
      .find((data) => data["@type"] === "BlogPosting");
    return {
      html: document.documentElement.getAttribute("lang"),
      locale: document.querySelector('meta[property="og:locale"]')?.getAttribute("content") ?? null,
      inLanguage: posting?.inLanguage ?? null,
    };
  });
}

for (const slug of ["how-to-use-chatgpt-effectively-bangla", "google-ai-plus-free-for-students-bangladesh", "website-cost-in-bangladesh"]) {
  test(`/blog/${slug} crawler HTML is marked Bangla`, async ({ request }) => {
    const html = await (await request.get(`/blog/${slug}/index.html`)).text();
    expect(html).toContain('<html lang="bn-BD"');
    expect(html).toContain('<meta property="og:locale" content="bn_BD" />');
    expect(html).toContain('"inLanguage":"bn-BD"');
  });

  test(`/blog/${slug} stays Bangla after hydration`, async ({ page }) => {
    await page.goto(`/blog/${slug}`, { waitUntil: "networkidle" });
    expect(await language(page)).toEqual({ html: "bn-BD", locale: "bn_BD", inLanguage: "bn-BD" });
  });
}

test("an English post stays English after hydration", async ({ page }) => {
  await page.goto("/blog/cartesia-ai-bangladesh-guide", { waitUntil: "networkidle" });
  expect(await language(page)).toEqual({ html: "en", locale: "en_BD", inLanguage: "en" });
});
