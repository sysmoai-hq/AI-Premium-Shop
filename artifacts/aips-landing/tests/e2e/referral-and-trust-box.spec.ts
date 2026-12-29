import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

// The referral page publishes the owner-approved rules (ops/ssot/commercial.json, 2026-12-11) and the
// "কেন AI Premium Shop" box repeats only facts the site already states. Both read their copy from data/,
// so these tests check the rendered page and the crawler HTML against the same files.

const APP = process.cwd();
const program = JSON.parse(fs.readFileSync(path.join(APP, "data/referral-program.json"), "utf8")) as {
  path: string; title: string; description: string; h1: string; steps: string[]; rules: string[]; whatsappText: string;
};
const trustBox = JSON.parse(fs.readFileSync(path.join(APP, "data/trust-box.json"), "utf8")) as {
  title: string; items: { id: string; heading: string; text: string; link?: { href: string; label: string } }[];
  referral: { href: string; label: string };
};

// Claims the site may not make: blanket warranty or refund periods, fixed delivery times, review counts,
// ratings, provider authorization or the internal acronym.
const BLOCKED = [
  /warranty/i, /guarantee/i, /money[ -]?back/i, /instant/i, /\b\d+\s*(?:days?|দিন|min|minutes|hours?|ঘণ্টা)/i,
  /[০-৯\d][০-৯\d,]*\+?\s*(?:customers|গ্রাহক|reviews?|রিভিউ)/i, /rating/i, /★/, /authorized/i, /official reseller/i,
  /\bAIPS\b/, /discount codes/i,
];

function assertClean(text: string, where: string) {
  for (const pattern of BLOCKED) expect(text, `${where}: ${pattern}`).not.toMatch(pattern);
}

test.describe("referral page", () => {
  test("shows the approved rules, a tracked WhatsApp button and Bangla language", async ({ page }) => {
    await page.goto(program.path, { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(program.title);
    expect(program.title.length).toBeLessThanOrEqual(68);
    expect(program.title.endsWith(" | AI Premium Shop")).toBe(true);
    await expect(page.locator("html")).toHaveAttribute("lang", "bn-BD");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(program.h1);

    const rules = page.getByTestId("referral-rules");
    for (const rule of program.rules) await expect(rules).toContainText(rule);
    for (const step of program.steps) await expect(page.getByRole("main")).toContainText(step);
    // The three approved conditions, spelled out.
    await expect(rules).toContainText("৳১,০০০");
    await expect(rules).toContainText("এক order-এ একটাই ছাড়");
    await expect(rules).toContainText("অন্য কোনো ছাড় বা অফারের সাথে মিলবে না");
    await expect(page.getByRole("main")).toContainText("WhatsApp");

    const button = page.getByTestId("referral-whatsapp");
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute("data-wa-tracked", "");
    const href = new URL((await button.getAttribute("href")) as string);
    expect(href.hostname).toBe("wa.me");
    expect(href.pathname).toBe("/8801865385348");
    expect(href.searchParams.get("text")).toBe(program.whatsappText);

    assertClean(await page.getByRole("main").innerText(), program.path);
  });

  test("the WhatsApp button reports one lead per click", async ({ page }) => {
    await page.goto(program.path);
    await expect(page.getByTestId("referral-whatsapp")).toBeVisible();
    const calls = await page.evaluate(() => {
      const seen: { gtag: unknown[][]; fbq: unknown[][] } = { gtag: [], fbq: [] };
      const target = window as unknown as { gtag: (...args: unknown[]) => void; fbq: (...args: unknown[]) => void };
      target.gtag = (...args) => seen.gtag.push(args);
      target.fbq = (...args) => seen.fbq.push(args);
      document.addEventListener("click", (event) => event.preventDefault(), { capture: true });
      document.querySelector<HTMLAnchorElement>('[data-testid="referral-whatsapp"]')?.click();
      return seen;
    });
    expect(calls.gtag).toEqual([["event", "whatsapp_click", { product_name: "referral", page_path: "/referral", button_location: "referral_page" }]]);
    expect(calls.fbq).toEqual([["track", "Lead", { content_name: "referral" }]]);
  });

  test("crawler HTML carries the rules, one canonical, one h1, Bangla lang, and the sitemap lists it", async ({ request }) => {
    const html = await (await request.get(`${program.path}/index.html`)).text();
    expect(html).toContain(`<title>${program.title}</title>`);
    expect(html).toMatch(/<html lang="bn-BD"/);
    expect((html.match(/rel="canonical"/g) ?? []).length).toBe(1);
    expect(html).toContain(`rel="canonical" href="https://aipremiumshop.com${program.path}"`);
    expect((html.match(/<h1[\s>]/g) ?? []).length).toBe(1);
    for (const rule of program.rules) expect(html).toContain(rule);
    assertClean(html.replace(/<script[\s\S]*?<\/script>/g, ""), `${program.path} crawler HTML`);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("<loc>https://aipremiumshop.com/referral</loc>");
  });

  test("the footer and the FAQ link to the referral page", async ({ page, request }) => {
    await page.goto("/faq", { waitUntil: "networkidle" });
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /Referral/ })).toHaveAttribute("href", "/referral");
    await page.getByRole("button", { name: "Is there a referral offer?" }).click();
    await expect(page.getByRole("link", { name: "Read the referral rules" })).toHaveAttribute("href", "/referral");

    const faqHtml = await (await request.get("/faq/index.html")).text();
    expect(faqHtml).toContain('<a href="/referral">');
  });
});

// Every sellable product template: a generic product page, the ChatGPT money pages (including the plan hub),
// the Tier-A money pages and a plain brand page.
const TRUST_PAGES = [
  "/product/cartesia-bangladesh",
  "/chatgpt-go-bangladesh",
  "/chatgpt-plus-bangladesh",
  "/chatgpt-business-bangladesh",
  "/chatgpt-plans-bangladesh",
  "/claude-pro-bangladesh",
  "/gemini-advanced-bangladesh",
  "/elevenlabs-bangladesh",
];

test.describe("কেন AI Premium Shop box", () => {
  test("the copy repeats only the refund-policy outcomes and makes no blanket promise", () => {
    const resolution = trustBox.items.find((item) => item.id === "resolution");
    expect(resolution?.link?.href).toBe("/refund-policy");
    // /refund-policy lists these outcomes and says no single outcome is guaranteed.
    for (const outcome of ["access ঠিক করা", "replacement", "credit", "refund", "নিশ্চিত নয়"]) expect(resolution?.text).toContain(outcome);
    expect(trustBox.items.map((item) => item.id)).toEqual(["own-account", "payment", "support", "resolution", "price"]);
    const payment = trustBox.items.find((item) => item.id === "payment")!.text;
    for (const method of ["bKash", "Nagad", "Rocket", "Upay", "bank transfer"]) expect(payment).toContain(method);
    // The public copy only; the file's _note names the forbidden claims on purpose.
    assertClean(JSON.stringify({ title: trustBox.title, items: trustBox.items, referral: trustBox.referral }), "data/trust-box.json");
  });

  for (const route of TRUST_PAGES) {
    test(`${route}: one box with the five lines and a refund-policy link`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      const box = page.getByTestId("why-shop-trust-box");
      await expect(box).toHaveCount(1);
      await expect(box).toBeVisible();
      await expect(box.getByRole("heading", { level: 2 })).toHaveText(trustBox.title);
      for (const item of trustBox.items) await expect(box.locator(`[data-trust-item="${item.id}"]`)).toContainText(item.heading);
      await expect(box.getByRole("link", { name: trustBox.items.find((item) => item.id === "resolution")!.link!.label })).toHaveAttribute("href", "/refund-policy");
      await expect(box.getByRole("link", { name: trustBox.referral.label })).toHaveAttribute("href", "/referral");
      assertClean(await box.innerText(), route);
    });

    test(`${route}: the box is in the prerendered HTML`, async ({ request }) => {
      const html = await (await request.get(`${route}/index.html`)).text();
      const start = html.indexOf('data-testid="why-shop-trust-box"');
      expect(start, `${route} crawler HTML has the box`).toBeGreaterThan(-1);
      expect(html.indexOf('data-testid="why-shop-trust-box"', start + 1)).toBe(-1);
      const section = html.slice(start, html.indexOf("</section>", start));
      for (const item of trustBox.items) expect(section).toContain(item.heading);
      expect(section).toContain('href="/refund-policy"');
      expect(section).toContain('href="/referral"');
    });
  }
});
