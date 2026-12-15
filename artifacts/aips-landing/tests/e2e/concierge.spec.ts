import { test, expect, type Page } from "@playwright/test";
import { CONCIERGE_AI_ENABLED } from "../../src/lib/conciergeAvailability";

// Covers the AI Concierge widget's client-side contract: accessibility
// (dialog semantics, focus management, keyboard), the always-visible
// credential-safety notice, and graceful degradation when the backend is
// unreachable.
//
// Deliberately does NOT exercise real model replies: `webServer` here is
// `vite preview`, which has no /api/*. The tests answer /api/concierge in the
// browser (mockApi), so nothing spends real provider quota. Server behaviour is
// covered by scripts/concierge-*.test.mjs. The "offered" group runs only in a
// build with CONCIERGE_AI_ENABLED = true (see docs/concierge-claude-launch.md).

function collectPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

type Done = Record<string, unknown>;
const CHATGPT = { name: "ChatGPT Plus", path: "/chatgpt-plus-bangladesh", category: "ai-assistant", fromPrice: 3490, tierName: "Personal", accessType: "personal", deliverySLA: null, badge: null, tierCount: 1 };

/** Answers /api/concierge in the browser: no server, no model, no cost. */
async function mockApi(page: Page, { ready = true, done = {} as Done, deleteOk = true } = {}) {
  const seen = { posts: [] as Record<string, unknown>[], deletes: [] as Record<string, unknown>[] };
  await page.route("**/api/concierge", async (route) => {
    const req = route.request();
    if (req.method() === "GET") return route.fulfill({ json: { ok: true, ready } });
    if (req.method() === "DELETE") {
      seen.deletes.push(req.postDataJSON());
      return route.fulfill({ status: deleteOk ? 200 : 502, json: { ok: deleteOk } });
    }
    seen.posts.push(req.postDataJSON());
    const events = [
      { type: "delta", v: "লেখালেখির জন্য ChatGPT Plus (/chatgpt-plus-bangladesh) মানাবে।" },
      { type: "done", products: [CHATGPT], suggestions: ["অর্ডার করুন"], whatsapp: "https://wa.me/8801865385348?text=x", facts: { tasks: ["writing"], scope: "personal" }, turnId: null, ...done },
    ];
    return route.fulfill({ contentType: "text/event-stream", body: events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("") });
  });
  return seen;
}

const launcherOf = (page: Page) => page.locator('[aria-controls="concierge-panel"]');
async function ask(page: Page, text: string) {
  await page.getByRole("textbox", { name: /ask the ai assistant/i }).fill(text);
  await page.getByRole("button", { name: /^send$/i }).click();
}

test.describe("AI assistant offered", () => {
test.skip(!CONCIERGE_AI_ENABLED, "AI assistant is switched off (WhatsApp only)");

for (const [name, setup] of [
  ["the server says it is not ready", (page: Page) => mockApi(page, { ready: false })],
  ["there is no API", async () => {}],
] as const) {
  test(`stays quiet when ${name}: WhatsApp button only, chat code not downloaded`, async ({ page }) => {
    const chunks: string[] = [];
    page.on("request", (r) => { if (/ConciergeWidget/.test(r.url())) chunks.push(r.url()); });
    await setup(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForFunction(() => sessionStorage.getItem("aips.concierge.ready"));
    await expect(page.getByTestId("floating-whatsapp")).toBeVisible();
    await expect(launcherOf(page)).toHaveCount(0);
    expect(chunks).toEqual([]);
  });
}

test("says it is an AI and keeps a person one tap away, next to the normal WhatsApp button", async ({ page }) => {
  await mockApi(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByTestId("floating-whatsapp")).toBeVisible();
  await launcherOf(page).click();
  await expect(page.getByText("আমি AI, মানুষ নই", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /মানুষের সাথে কথা বলুন/ })).toHaveAttribute("href", /^https:\/\/wa\.me\/8801865385348/);
});

test("memory: nothing is kept or sent before a yes; after a yes only labels; delete clears everything", async ({ page }) => {
  const seen = await mockApi(page);
  const stored = () => page.evaluate(() => localStorage.getItem("aips.concierge.memory"));
  await page.goto("/", { waitUntil: "networkidle" });
  await launcherOf(page).click();
  await ask(page, "আমার নাম রহিম, লেখালেখির জন্য AI লাগবে");
  await expect(page.getByRole("group", { name: /remember for next time/i })).toBeVisible();
  expect(await stored()).toBeNull();

  await page.getByRole("button", { name: "মনে রাখুন" }).click();
  expect(JSON.parse((await stored())!).facts).toEqual({ tasks: ["writing"], scope: "personal", products: ["/chatgpt-plus-bangladesh"] });
  expect(await stored()).not.toContain("রহিম");
  await ask(page, "আরেকটা প্রশ্ন");
  await expect.poll(() => seen.posts.length).toBe(2);
  expect(seen.posts[0].memory).toBeUndefined();
  expect(seen.posts[1].memory).toEqual({ tasks: ["writing"], scope: "personal", products: ["/chatgpt-plus-bangladesh"] });

  await page.getByRole("button", { name: /your data/i }).click();
  await expect(page.getByTestId("concierge-remembered")).toContainText("লেখালেখি");
  await page.getByRole("button", { name: /মুছুন/ }).click();
  await expect(page.getByText(/মুছে ফেলা হয়েছে/)).toBeVisible();
  expect(await stored()).toBeNull();
  expect(seen.deletes).toEqual([{ sessionId: seen.posts[0].sessionId }]);
  expect(await page.evaluate(() => Object.keys(sessionStorage).filter((k) => /concierge\.(v2|sid)/.test(k)))).toEqual([]);
});

test("memory: a no is respected, and a failed delete is reported honestly", async ({ page }) => {
  const seen = await mockApi(page, { deleteOk: false });
  await page.goto("/", { waitUntil: "networkidle" });
  await launcherOf(page).click();
  await ask(page, "লেখার জন্য AI");
  await page.getByRole("button", { name: "না, দরকার নেই" }).click();
  await ask(page, "আরেকটা");
  await expect.poll(() => seen.posts.length).toBe(2);
  expect(seen.posts[1].memory).toBeUndefined();
  await expect(page.getByRole("group", { name: /remember for next time/i })).toHaveCount(0);
  await page.getByRole("button", { name: /your data/i }).click();
  await page.getByRole("button", { name: /মুছুন/ }).click();
  await expect(page.getByText(/এখন মোছা গেল না/)).toBeVisible();
});

test("phone: the chat fills the screen, nothing overflows, every control is at least 44px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await mockApi(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await launcherOf(page).click();
  await ask(page, "লেখার জন্য AI");
  const dialog = page.getByRole("dialog", { name: /ai premium shop ai assistant/i });
  await expect(dialog.getByRole("group", { name: /remember for next time/i })).toBeVisible();
  const box = (await dialog.boundingBox())!;
  expect([box.x, box.y, box.width, box.height].map(Math.round)).toEqual([0, 0, 360, 640]);
  const small = await dialog.evaluate((el) =>
    [...el.querySelectorAll<HTMLElement>("button, input, a")]
      .map((c) => ({ name: c.getAttribute("aria-label") ?? c.textContent, inline: getComputedStyle(c).display === "inline" || !!c.closest(".whitespace-pre-wrap"), box: c.getBoundingClientRect() }))
      .filter((c) => !c.inline && (c.box.height < 44 || c.box.width < 44 || c.box.right > 360))
      .map((c) => `${c.name} ${c.box.width}x${c.box.height}`));
  expect(small).toEqual([]);
  expect(await page.getByRole("textbox", { name: /ask the ai assistant/i }).evaluate((el) => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
});

test("launcher is visible and closed by default, with an accessible name", async ({ page }) => {
  await mockApi(page);
  const errors = collectPageErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });

  const launcher = page.getByRole("button", { name: /open ai assistant/i });
  await expect(launcher).toBeVisible();
  await expect(launcher).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("dialog", { name: /ai premium shop ai assistant/i })).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("opens as an accessible dialog, focuses the input, and Escape returns focus to the launcher", async ({ page }) => {
  await mockApi(page);
  await page.goto("/", { waitUntil: "networkidle" });

  // aria-controls is stable across open/close; the accessible NAME is not
  // (it flips between "Open AI assistant" and "Close AI assistant"), so a
  // name-based locator stops matching the instant the button is clicked.
  const launcher = page.locator('[aria-controls="concierge-panel"]');
  await launcher.click();

  const dialog = page.getByRole("dialog", { name: /ai premium shop ai assistant/i });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  await expect(launcher).toHaveAttribute("aria-expanded", "true");

  const input = page.getByRole("textbox", { name: /ask the ai assistant/i });
  await expect(input).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(launcher).toBeFocused();
});

test("the PIN/OTP safety notice is always visible while the dialog is open", async ({ page }) => {
  await mockApi(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /open ai assistant/i }).click();
  await expect(page.getByText(/never share a pin or otp/i)).toBeVisible();
});

test("a failed backend call degrades gracefully: no crash, a WhatsApp fallback appears, retry is offered", async ({ page }) => {
  await page.route("**/api/concierge", (route) =>
    route.request().method() === "GET" ? route.fulfill({ json: { ok: true, ready: true } }) : route.fulfill({ status: 404, body: "" }));
  const errors = collectPageErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /open ai assistant/i }).click();

  const input = page.getByRole("textbox", { name: /ask the ai assistant/i });
  await input.fill("Best AI for coding?");
  await page.getByRole("button", { name: /^send$/i }).click();

  // The user's own message still renders even though the reply will fail.
  await expect(page.getByText("Best AI for coding?")).toBeVisible();

  // The mocked POST answers 404 -> the client's own error path renders, not an unhandled exception.
  const whatsappFallback = page.getByRole("link", { name: /whatsapp-এ মেসেজ করুন/i });
  await expect(whatsappFallback).toBeVisible({ timeout: 10_000 });
  await expect(whatsappFallback).toHaveAttribute("href", /^https:\/\/wa\.me\//);

  await expect(page.getByRole("button", { name: /আবার চেষ্টা করুন/i })).toBeVisible();

  // The dialog itself must still be usable afterwards -- the app did not crash.
  await expect(page.getByRole("dialog", { name: /ai premium shop ai assistant/i })).toBeVisible();

  // Chrome itself logs "Failed to load resource: ... 404" as a console.error
  // for ANY failed HTTP request -- that's the browser reporting the request
  // this test intentionally triggers, not the app doing something wrong.
  // Everything else (an uncaught exception, an app-level console.error) must
  // still be zero.
  const unexpected = errors.filter((e) => !/Failed to load resource.*404/.test(e));
  expect(unexpected, `unexpected console/page errors after a failed concierge call:\n${unexpected.join("\n")}`).toEqual([]);
});
});

test.describe("WhatsApp only", () => {
  test.skip(CONCIERGE_AI_ENABLED, "AI assistant is on");

  for (const route of ["/", "/pricing", "/products", "/bn", "/students-bn", "/chatgpt-plus-bangladesh", "/blog"]) {
    test(`${route} offers one floating WhatsApp button and no AI assistant`, async ({ page }) => {
      const errors = collectPageErrors(page);
      const calls: string[] = [];
      page.on("request", (r) => { if (r.url().includes("/api/concierge")) calls.push(r.url()); });
      await page.goto(route, { waitUntil: "networkidle" });
      const button = page.getByTestId("floating-whatsapp");
      await expect(button).toHaveCount(1);
      await expect(button).toBeVisible();
      await expect(button).toHaveAttribute("href", /^https:\/\/wa\.me\/8801865385348\?text=/);
      await expect(page.locator('[aria-controls="concierge-panel"]')).toHaveCount(0);
      await page.keyboard.press("/");
      await expect(page.locator("#concierge-panel")).toHaveCount(0);
      expect(calls).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});
