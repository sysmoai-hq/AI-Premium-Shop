import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const APP = process.cwd();
const definitions = JSON.parse(fs.readFileSync(path.join(APP, "data/blog-guides.json"), "utf8"));
const PUBLIC_NAME = "AI Premium Shop";
const BLOCKED = [
  "replit",
  "unlimited",
  "5-30 min",
  "5–30 min",
  "instant delivery",
  "30-day warranty",
  "pay for themselves",
  "earn in 7 days",
  "44% more",
  "gpt-5.4",
  "200k token",
  "no international card required",
];

const htmlEscape = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const publicTitle = (sourceTitle: string) => {
  const value = sourceTitle.replace(/\bAIPS\b/g, PUBLIC_NAME);
  if (value.length <= 68) return value;
  const suffix = ` | ${PUBLIC_NAME}`;
  if (value.endsWith(suffix)) {
    const available = 67 - suffix.length;
    return `${value.slice(0, Math.max(20, available)).trimEnd()}…${suffix}`;
  }
  return `${value.slice(0, 67).trimEnd()}…`;
};

test("all governed blog definitions are unique, concise and free of legacy claim phrases", async () => {
  // 19 short decision guides + 5 long-form Cartesia articles (2026-11-27) + the student Google AI Plus guide (2026-12-02)
  // + the ChatGPT mod APK safety guide and the Bangla text to speech guide (2026-12-04)
  // + three Bangla tutorials: ChatGPT, Gemini, Canva background remover (2026-12-04)
  // + eight Bangla AI-service guides that lead to /services packages (2026-12-11)
  // + the Bangla Claude Pro/Max/Ultra/API price guide (2026-12-16)
  // + the Claude Code price guide (2026-12-29).
  expect(definitions.posts).toHaveLength(40);
  expect(new Set(definitions.posts.map((post: { slug: string }) => post.slug)).size).toBe(40);
  for (const post of definitions.posts) {
    expect(post.title.length, `${post.slug} title length`).toBeLessThanOrEqual(70);
    expect(post.description.length, `${post.slug} description length`).toBeLessThanOrEqual(170);
    expect(post.checks.length).toBeGreaterThanOrEqual(3);
    const text = JSON.stringify(post).toLowerCase();
    for (const phrase of BLOCKED) expect(text, `${post.slug}: ${phrase}`).not.toContain(phrase.toLowerCase());
  }
});

test("service guides point their call to action at a real service package", async ({ page, request }) => {
  const services = JSON.parse(fs.readFileSync(path.join(APP, "data/services.json"), "utf8")).services as { slug: string; name: string }[];
  const guides = definitions.posts.filter((post: { serviceSlugs?: string[] }) => post.serviceSlugs?.length);
  // 8 service guides plus the English and Bangla Claude price guides (Claude API Setup).
  expect(guides).toHaveLength(10);
  for (const guide of guides) {
    for (const slug of guide.serviceSlugs) expect(services.some((service) => service.slug === slug), `${guide.slug}: ${slug}`).toBe(true);
    const html = await (await request.get(`/blog/${guide.slug}/index.html`)).text();
    for (const slug of guide.serviceSlugs) expect(html, `${guide.slug} crawler HTML links ${slug}`).toContain(`href="/services/${slug}"`);
  }
  const first = guides[0];
  await page.goto(`/blog/${first.slug}`, { waitUntil: "networkidle" });
  await expect(page.getByTestId("blog_intro_service")).toHaveAttribute("href", `/services/${first.serviceSlugs[0]}`);
  await expect(page.getByTestId("blog-services")).toBeVisible();
});

test("blog index and representative articles use the governed editorial renderer", async ({ page }) => {
  await page.goto("/blog", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "AI Guides for Bangladesh" })).toBeVisible();
  await expect(page.getByText("Verification-first editorial")).toBeVisible();
  await expect(page.getByRole("link", { name: "Read decision guide" }).first()).toBeVisible();
  await expect(page.getByRole("main")).toHaveCount(1);

  for (const route of [
    "/blog/openai-codex-vs-claude-code-bangladesh-2026",
    "/blog/ai-tools-for-freelancers-bangladesh",
    "/blog/midjourney-bangladesh-guide",
  ]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.getByText("Verification-first editorial")).toBeVisible();
    await expect(page.getByRole("heading", { name: "What to verify first" })).toBeVisible();
    await expect(page.getByRole("main")).toHaveCount(1);
    const text = (await page.locator("body").innerText()).toLowerCase();
    for (const phrase of BLOCKED) expect(text, `${route}: ${phrase}`).not.toContain(phrase.toLowerCase());
    expect(text).toContain("provider facts and ai premium shop commercial facts are different");
  }
});

test("guide index uses decision language and includes educators", async ({ page }) => {
  await page.goto("/guides", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Choose an AI Tool by the Decision You Need to Make" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Educators/ })).toHaveAttribute("href", "/guides/educators");
  const text = (await page.locator("body").innerText()).toLowerCase();
  expect(text).not.toContain("perfect ai tool");
  expect(text).not.toContain("2 minutes");
  expect(text).not.toContain("best value tier");
  expect(text).toContain("confirm current price");
});

test("long-form article shows its sections, FAQ and a link to the product page", async ({ page, request }) => {
  const post = definitions.posts.find((item: { slug: string }) => item.slug === "cartesia-voiceover-freelancing-bangladesh");
  await page.goto(`/blog/${post.slug}`, { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: post.h1 })).toBeVisible();
  await expect(page.getByText("Updated 27 Nov 2026")).toBeVisible();
  const article = page.getByTestId("blog-article");
  for (const section of post.sections) await expect(article.getByRole("heading", { level: 2, name: section.heading })).toBeVisible();
  await expect(article.locator('a[href="/product/cartesia-bangladesh"]')).toBeVisible();
  await expect(page.locator("details")).toHaveCount(post.faq.length);
  const text = (await page.locator("#main-content").innerText()).toLowerCase();
  expect(text).toContain("no income promises");
  expect(text).not.toMatch(/guarantee|warranty|usdt|crypto|credit card/);

  const html = await (await request.get(`/blog/${post.slug}/index.html`)).text();
  expect(html).toContain('"@type":"FAQPage"');
  expect(html).toContain("2026-11-27");
  expect(html).toContain(`<h2>${post.sections[1].heading.replace(/&/g, "&amp;")}</h2>`);
  expect(html).toContain('href="/product/cartesia-bangladesh"');
});

test("all 25 blog crawler pages are self-canonical and sanitized", async ({ request }) => {
  for (const post of definitions.posts) {
    const response = await request.get(`/blog/${post.slug}/index.html`);
    expect(response.ok(), post.slug).toBeTruthy();
    const html = await response.text();
    const lower = html.toLowerCase();
    expect(html).toContain(`<title>${htmlEscape(publicTitle(post.title))}</title>`);
    expect(html).toContain(`rel="canonical" href="https://aipremiumshop.com/blog/${post.slug}"`);
    expect(lower).toContain('"@type":"blogposting"');
    expect(lower).toContain("separate provider facts from ai premium shop commercial facts");
    for (const phrase of BLOCKED) expect(lower, `${post.slug}: ${phrase}`).not.toContain(phrase.toLowerCase());
  }
});
