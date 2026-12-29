import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const blogGuides = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/blog-guides.json"), "utf8")) as { posts: { slug: string; publishedOn: string }[] };

// Every blog post tells search engines when it was published, when it last changed
// and which image represents it. The crawler HTML (scripts/sanitize-blog-prerender.mjs)
// and the hydrated page (BlogPostPage) must agree.

const IMAGE = "https://aipremiumshop.com/images/og/default-og.png";
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

type Posting = { datePublished?: string; dateModified?: string; image?: string };

function postingFrom(html: string): Posting {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  return blocks.find((data) => data["@type"] === "BlogPosting") ?? {};
}

// The crawler's script stays in <head> after hydration; the page's own copy is the one
// SEOHead adds with data-seo, so only that one is read here.
async function hydratedPosting(page: Page): Promise<Posting> {
  await page.waitForSelector('script[type="application/ld+json"][data-seo]', { state: "attached" });
  return page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"][data-seo]')]
      .map((el) => JSON.parse(el.textContent || "{}"))
      .find((data) => data["@type"] === "BlogPosting") ?? {},
  );
}

test("every post's crawler HTML has datePublished, a dateModified that is not earlier, and the image", async ({ request }) => {
  expect((await request.get("/images/og/default-og.png")).ok()).toBe(true);
  for (const post of blogGuides.posts) {
    const posting = postingFrom(await (await request.get(`/blog/${post.slug}/index.html`)).text());
    expect(posting.datePublished, post.slug).toBe(post.publishedOn);
    expect(posting.datePublished, post.slug).toMatch(ISO_DAY);
    expect(posting.dateModified, post.slug).toMatch(ISO_DAY);
    expect(posting.dateModified! >= posting.datePublished!, `${post.slug}: modified ${posting.dateModified} before published ${posting.datePublished}`).toBe(true);
    expect(posting.image, post.slug).toBe(IMAGE);
  }
});

// One post written before it went live (updatedOn earlier than publishedOn) and one older short guide.
for (const slug of ["gemini-bangla-guide", "chatgpt-plus-vs-free-bangladesh"]) {
  test(`/blog/${slug} keeps the same dates and image after hydration`, async ({ page, request }) => {
    const crawler = postingFrom(await (await request.get(`/blog/${slug}/index.html`)).text());
    await page.goto(`/blog/${slug}`, { waitUntil: "networkidle" });
    const hydrated = await hydratedPosting(page);
    expect({ datePublished: hydrated.datePublished, dateModified: hydrated.dateModified, image: hydrated.image }).toEqual({
      datePublished: crawler.datePublished,
      dateModified: crawler.dateModified,
      image: IMAGE,
    });
  });
}
