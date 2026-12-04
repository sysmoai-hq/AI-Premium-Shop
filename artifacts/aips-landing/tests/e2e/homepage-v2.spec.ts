import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

const PREVIEW = "/__preview/homepage-v2";

test("Homepage V2 finder selects matching Personal plans inside the chosen budget", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  await page.getByTestId("finder-intent-content-video").click();
  await page.getByTestId("finder-access-personal").click();
  await page.getByTestId("finder-budget-1001-3000").click();

  const results = page.locator('[data-testid^="finder-result-"]');
  // Since 2026-12-04 the governed public projection has exactly two
  // content/video Personal recommendations in this budget range:
  // Runway Standard at BDT 2,740 and Midjourney Basic at BDT 1,990.
  // The empty state is covered by the under-1,000 test below.
  await expect(results).toHaveCount(2);
  await expect(page.getByTestId("finder-result-runway-bangladesh")).toContainText("BDT 2,740");
  await expect(page.getByTestId("finder-result-midjourney-bangladesh")).toContainText("BDT 1,990");
  await expect(page.getByTestId("finder-results")).not.toContainText(
    "No governed recommendation matches all selected filters.",
  );
});

test("Homepage V2 finder fails closed when no governed plan matches filters", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  await page.getByTestId("finder-intent-content-video").click();
  await page.getByTestId("finder-access-personal").click();
  await page.getByTestId("finder-budget-under-1000").click();

  await expect(page.getByTestId("finder-results")).toContainText(
    "No governed recommendation matches all selected filters.",
  );
  await expect(page.locator('[data-testid^="finder-result-"]')).toHaveCount(0);
  // Truthful empty state, and customers can recover by clearing filters
  // (moved here from the BDT 1,001–3,000 test, which now has a result).
  await expect(page.getByTestId("finder-results")).toContainText(
    "The finder will not invent a plan",
  );
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator('[data-testid^="finder-result-"]').first()).toBeVisible();
});

test("Homepage V2 renders the full decision-support path", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  await expect(page.getByTestId("homepage-v2-access-models")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-browse-universe")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-buying-flow")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-why-aips")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-learning-hub")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-faq")).toBeVisible();
  await expect(page.getByTestId("homepage-v2-final-cta")).toBeVisible();

  const paymentQuestion = page.getByText("Which local payment methods are currently shown by AI Premium Shop?", { exact: true });
  await paymentQuestion.click();
  await expect(page.getByTestId("homepage-v2-faq")).toContainText("bKash");
  await expect(page.getByTestId("homepage-v2-faq")).toContainText("Nagad");
});

test("Homepage V2 renders only in-window governed editorial and no unapproved campaign", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  const editorial = page.getByTestId("homepage-v2-editorial-spotlight");
  // The only approved editorial in ops/ssot/homepage.json expired its
  // review window on 2026-09-10. Expired editorial must NOT be displayed
  // or disguised as an in-window campaign on 2026-10-15.
  await expect(editorial).toHaveCount(0);
  await expect(page.getByTestId("homepage-v2-campaigns")).toHaveCount(0);
});

test("Homepage V2 emits only controlled non-PII analytics payloads for guided discovery", async ({ page }) => {
  await page.addInitScript(() => {
    const events: unknown[] = [];
    Object.defineProperty(window, "__aipsHomepageEvents", {
      value: events,
      configurable: false,
      writable: false,
    });
    window.addEventListener("aips:homepage-analytics", (event) => {
      events.push((event as CustomEvent).detail);
    });
  });

  await page.goto(PREVIEW, { waitUntil: "networkidle" });
  await page.getByTestId("finder-intent-content-video").click();
  await page.getByTestId("finder-access-personal").click();
  await page.getByTestId("finder-budget-1001-3000").click();

  const events = await page.evaluate(() => (window as typeof window & { __aipsHomepageEvents: Array<Record<string, unknown>> }).__aipsHomepageEvents);
  expect(events.map((event) => event.name)).toEqual([
    "homepage_view",
    "homepage_finder_start",
    "homepage_finder_select_intent",
    "homepage_finder_filter",
    "homepage_finder_filter",
  ]);
  expect(events[0]).toMatchObject({ publication_mode: "approved-commerce", commerce_enabled: true });
  expect(events[2]).toMatchObject({ intent_id: "content-video" });
  expect(events[3]).toMatchObject({ filter_type: "access", filter_id: "personal" });
  expect(events[4]).toMatchObject({ filter_type: "budget", filter_id: "1001-3000" });

  const serialized = JSON.stringify(events);
  for (const forbiddenFreeFormValue of [
    "Content & video",
    "Monthly budget preference",
    "What do you want AI to help you do?",
    "wa.me",
    "@",
  ]) {
    expect(serialized).not.toContain(forbiddenFreeFormValue);
  }
});

test("Homepage V2 forwards controlled analytics only after cookie consent", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.removeItem("cookie_consent");
    const calls: unknown[] = [];
    Object.defineProperty(window, "__aipsGtagCalls", {
      value: calls,
      configurable: false,
      writable: false,
    });
    (window as typeof window & { gtag: (...args: unknown[]) => void }).gtag = (...args: unknown[]) => calls.push(args);
  });

  await page.goto(PREVIEW, { waitUntil: "networkidle" });
  await page.getByTestId("finder-intent-study-research").click();

  let calls = await page.evaluate(() => (window as typeof window & { __aipsGtagCalls: unknown[] }).__aipsGtagCalls);
  expect(calls).toEqual([]);

  await page.getByRole("button", { name: "Accept" }).click();
  await expect(page.getByRole("button", { name: "Accept" })).toHaveCount(0);

  await page.getByTestId("finder-intent-content-video").click();
  calls = await page.evaluate(() => (window as typeof window & { __aipsGtagCalls: unknown[] }).__aipsGtagCalls);
  expect(calls).toContainEqual([
    "event",
    "homepage_finder_select_intent",
    { intent_id: "content-video" },
  ]);

  const serialized = JSON.stringify(calls);
  expect(serialized).not.toContain("Study & research");
  expect(serialized).not.toContain("Content & video");
});

test("Homepage V2 does not reintroduce banned universal marketing claims", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });
  const bodyText = (await page.locator("body").innerText()).toLowerCase();

  for (const prohibited of [
    "30-day warranty",
    "30 day warranty",
    "5–30 min delivery",
    "5-30 min delivery",
    "under 5 min response",
    "official subscription",
    "limited time offer",
    "top rated",
  ]) {
    expect(bodyText).not.toContain(prohibited);
  }
});

test("Homepage V2 exposes a visible keyboard skip link with a governed focus ring", async ({ page }) => {
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();

  const focusStyle = await skipLink.evaluate((element) => {
    const style = getComputedStyle(element);
    return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
  });
  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThanOrEqual(2);

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator("#main-content")).toBeVisible();
});

test("Homepage V2 honors reduced-motion preference systemically", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  const motionState = await page.getByTestId("finder-intent-study-research").evaluate((element) => {
    const elementStyle = getComputedStyle(element);
    const htmlStyle = getComputedStyle(document.documentElement);
    const maxDurationSeconds = (value: string) => Math.max(
      ...value.split(",").map((part) => {
        const token = part.trim();
        if (token.endsWith("ms")) return Number.parseFloat(token) / 1000;
        return Number.parseFloat(token) || 0;
      }),
    );
    return {
      transitionSeconds: maxDurationSeconds(elementStyle.transitionDuration),
      animationSeconds: maxDurationSeconds(elementStyle.animationDuration),
      scrollBehavior: htmlStyle.scrollBehavior,
    };
  });

  expect(motionState.transitionSeconds).toBeLessThanOrEqual(0.001);
  expect(motionState.animationSeconds).toBeLessThanOrEqual(0.001);
  expect(motionState.scrollBehavior).toBe("auto");
});

test("Homepage V2 guided finder remains usable on a 390px mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PREVIEW, { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByTestId("finder-intent-study-research").click();
  await expect(page.getByTestId("finder-panel")).toBeVisible();
  await expect(page.getByTestId("finder-results")).toBeVisible();

  const bodyWidth = await page.locator("body").evaluate((el) => el.scrollWidth);
  expect(bodyWidth).toBeLessThanOrEqual(390);
});

// Owner decisions D4 and D6 (2026-12-02): the retired plan type and internal maintainer or policy text must not
// appear on the home page. The finder must not offer a filter for it either.
for (const route of ["/", PREVIEW]) {
  test(`Homepage V2 at ${route} shows no retired plan wording or internal maintainer text`, async ({ page }) => {
    await page.goto(route, { waitUntil: "networkidle" });

    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/\bshared\b/i);
    expect(text).not.toMatch(/CEO-attested|Owner-attested|fabricated review|must not be rendered/i);
    expect(text).not.toContain("governed public projection");
    expect(text).not.toContain("first-class buying fact");

    // The access filters appear once an intent is chosen.
    await page.getByTestId("finder-intent-content-video").click();
    await expect(page.getByTestId("finder-access-personal")).toBeVisible();
    await expect(page.getByTestId("finder-access-shared")).toHaveCount(0);
  });
}

// Owner question (2026-12-04): the shop lists 177 orderable tool families while the AI Directory holds 825 tools.
// The home page must say both, take the directory size from the exported data (never typed by hand) and link to /ai-tools.
test("Homepage shows the AI Directory size next to the shop catalog size", async ({ page }) => {
  const meta = JSON.parse(fs.readFileSync(path.join(APP, "data/ai-directory/meta.json"), "utf8"));
  await page.goto("/", { waitUntil: "networkidle" });

  const block = page.getByTestId("home-directory-bridge");
  await expect(block).toContainText(`${meta.toolCount} AI tools explained`);
  await expect(block).toContainText("You can order");
  await expect(page.getByTestId("home-directory-cta")).toHaveAttribute("href", "/ai-tools");
  await expect(page.getByTestId("hero-directory-link")).toContainText(`${meta.toolCount} tools explained`);
  await expect(page.getByTestId("hero-directory-link")).toHaveAttribute("href", "/ai-tools");
  await expect(page.getByTestId("topbar-directory-link")).toHaveText(`${meta.toolCount} tools in the AI Directory`);
});
