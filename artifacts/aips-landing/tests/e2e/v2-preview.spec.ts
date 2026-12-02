import { test, expect, type Page } from "@playwright/test";
import { en } from "../../src/v2/i18n/en";
import { bn } from "../../src/v2/i18n/bn";
import { missingKeys, placeholderMismatches, pseudo, V2_LOCALES } from "../../src/v2/i18n";
import { editDistance, normalize, searchDocs, type SearchDoc } from "../../src/v2/lib/search";

// v2 design preview. Additive and flag-gated: the browser tests run only when the
// build under test was made with VITE_V2_PREVIEW=1 (run them with the same
// variable set). The unit checks below always run and need no browser.

const PREVIEW = process.env.VITE_V2_PREVIEW === "1";
const BASE = "/__preview/v2";
const PAGES = ["", "/tools", "/product/chatgpt-plus-bangladesh", "/services", "/service/ai-workspace-setup-training", "/segment/freelancers", "/guide", "/styleguide"];
const LOCALES = [
  { code: "en", prefix: "" },
  { code: "bn", prefix: "/bn" },
  { code: "en-XA", prefix: "/en-XA" },
];
const BANNED = [/\bshared\b/i, /family plan/i, /seat[- ]shar/i, /শেয়ার্ড/, /guarantee/i, /unlimited/i, /\bofficial\b/i, /authori[sz]ed/i, /money[- ]back/i, /warranty/i, /\b\d+\s?(?:min|minutes|hours)\b/i];

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

test.describe("v2 dictionaries and search (no browser)", () => {
  test("Bangla dictionary is complete and keeps every placeholder", () => {
    expect(missingKeys(bn)).toEqual([]);
    expect(placeholderMismatches(bn)).toEqual([]);
  });

  test("pseudo-locale is complete, longer than English and keeps placeholders", () => {
    const xa = V2_LOCALES["en-XA"].dict;
    expect(missingKeys(xa)).toEqual([]);
    expect(placeholderMismatches(xa)).toEqual([]);
    expect(pseudo("Ask {item} now")).toContain("{item}");
    expect(xa.heroLead.length).toBeGreaterThan(en.heroLead.length * 1.3);
  });

  test("dictionaries carry no protected fact and no removed-plan wording", () => {
    for (const dict of [en, bn]) {
      for (const [key, value] of Object.entries(dict)) {
        if (!key.startsWith("styleGuide")) expect(value, key).not.toMatch(/[0-9০-৯]/); // no price, count, time or period can hide in a string
        for (const pattern of BANNED) expect(value, key).not.toMatch(pattern);
        expect(value, key).not.toMatch(/bkash|nagad|rocket|upay|visa|mastercard/i);
        expect(value, key).not.toMatch(/\bAIPS\b/);
      }
    }
  });

  test("search finds audience words in both languages and forgives small typos", () => {
    const docs: SearchDoc[] = [
      { id: "s1", kind: "segment", title: "Students", href: "/a", text: "", tags: ["students"] },
      { id: "s2", kind: "segment", title: "Freelancers", href: "/b", text: "", tags: ["freelancers"] },
      { id: "t1", kind: "tool", title: "ChatGPT Plus", href: "/c", text: "ChatGPT ai-assistant", tags: ["ai-assistant"] },
      { id: "v1", kind: "service", title: "Business Website Pro", href: "/d", text: "A website for a small business", tags: ["website", "smb"] },
      { id: "t2", kind: "tool", title: "Runway", href: "/e", text: "Runway ai-video", tags: ["ai-video"] },
    ];
    expect(searchDocs(docs, "student")[0].id).toBe("s1");
    expect(searchDocs(docs, "শিক্ষার্থী").map((hit) => hit.id)).toContain("s1");
    expect(searchDocs(docs, "ফ্রিল্যান্সার")[0].id).toBe("s2");
    expect(searchDocs(docs, "freelancr")[0].id).toBe("s2");
    expect(searchDocs(docs, "chatgtp")[0].id).toBe("t1");
    expect(searchDocs(docs, "দোকান")[0].id).toBe("v1");
    expect(searchDocs(docs, "ভিডিও")[0].id).toBe("t2");
    expect(searchDocs(docs, "zzzzzz")).toEqual([]);
    expect(normalize("  ChatGPT!! ")).toBe("chatgpt");
    expect(editDistance("freelancr", "freelancer", 2)).toBe(1);
  });
});

test.describe("v2 preview pages", () => {
  test.skip(!PREVIEW, "build was not made with VITE_V2_PREVIEW=1");

  for (const locale of LOCALES) {
    for (const sub of PAGES) {
      test(`${locale.code} ${sub || "/"} renders, is noindex, has one h1 and no errors`, async ({ page }) => {
        const errors = watchErrors(page);
        await page.goto(`${BASE}${locale.prefix}${sub}`);
        const root = page.locator(".v2-root");
        await expect(root).toBeVisible();
        await expect(root).toHaveAttribute("data-v2-locale", locale.code);
        await expect(page.locator(".v2-root h1")).toHaveCount(1);
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
        const text = await root.innerText();
        if (locale.code !== "en-XA") for (const pattern of BANNED.slice(0, 4)) expect(text).not.toMatch(pattern);
        expect(errors).toEqual([]);
      });

      test(`${locale.code} ${sub || "/"} has no horizontal scroll at 320 px and 44 px targets`, async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 720 });
        await page.goto(`${BASE}${locale.prefix}${sub}`);
        await expect(page.locator(".v2-root")).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        const small = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>(".v2-root a, .v2-root button, .v2-root summary")]
            .filter((el) => el.getBoundingClientRect().width > 0 && !el.closest("label"))
            .filter((el) => el.getBoundingClientRect().height < 43.5 || el.getBoundingClientRect().width < 43.5)
            .map((el) => el.textContent?.trim().slice(0, 30)),
        );
        expect(small).toEqual([]);
      });
    }
  }

  test("language switch goes to the same page in the other language", async ({ page }) => {
    await page.goto(`${BASE}/service/ai-workspace-setup-training`);
    const link = page.locator('[data-testid="v2-lang"] a').first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", `${BASE}/bn/service/ai-workspace-setup-training`);
    await link.click();
    await expect(page.locator(".v2-root")).toHaveAttribute("data-v2-locale", "bn");
    await expect(page.locator(".v2-root")).toHaveAttribute("lang", "bn-BD");
  });

  test("search answers plain words in Bangla and English and a typo", async ({ page }) => {
    await page.goto(BASE);
    const box = page.locator("#v2-q");
    const results = page.locator('[data-testid="v2-search-results"]');
    await box.fill("student");
    await expect(results.locator('[data-kind="segment"]').first()).toContainText("Students");
    await box.fill("chatgtp");
    await expect(results).toContainText("ChatGPT");
    await box.fill("ফ্রিল্যান্সার");
    await expect(results.locator("li").first()).toContainText("Freelancers");
    await box.fill("দোকান");
    await expect(results.locator('[data-kind="service"]').first()).toBeVisible();
    await box.fill("qqqqqqq");
    await expect(page.locator("#v2-q-status")).toContainText("Nothing matched");
  });

  test("keyboard: first Tab reaches the skip link, which moves focus to main", async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator(".v2-root")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator(".v2-skip")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#v2-main$/);
  });

  test("plan chooser updates the readable WhatsApp message and the link", async ({ page }) => {
    await page.goto(`${BASE}/product/claude-pro-bangladesh`);
    const preview = page.locator('[data-testid="v2-msg-preview"]');
    await expect(preview).toContainText("Claude");
    const radios = page.locator('[data-testid="v2-plan-chooser"] input[type="radio"]');
    const count = await radios.count();
    if (count > 1) {
      const label = (await page.locator('[data-testid="v2-plan-chooser"] label').nth(1).locator("span").first().innerText()).trim();
      await radios.nth(1).check();
      await expect(preview).toContainText(label);
    }
    const href = await page.locator('[data-testid="v2-wa-plan"]').getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(href ?? "")).toContain("/__preview/v2/product/claude-pro-bangladesh");
    expect(decodeURIComponent(href ?? "")).not.toMatch(/shared/i);
  });

  test("reduced motion switches the step animation off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(BASE);
    const name = await page.locator(".v2-steps li").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(name).toBe("none");
  });

  test("every story picture carries the visible Illustration label", async ({ page }) => {
    await page.goto(`${BASE}/styleguide`);
    const figures = page.locator(".v2-figure");
    const total = await figures.count();
    expect(total).toBeGreaterThan(0);
    for (let i = 0; i < total; i += 1) await expect(figures.nth(i).locator("figcaption")).toHaveText("Illustration");
  });
});
