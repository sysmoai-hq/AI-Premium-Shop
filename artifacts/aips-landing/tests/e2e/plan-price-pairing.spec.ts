import { test, expect } from "@playwright/test";

// The plan name shown beside "From BDT X" must be the plan that costs X.
// ElevenLabs: Starter is request-price, Creator is BDT 3,690. Cartesia: Pro is the BDT 990 plan, Scale is BDT 50,190.

test("static category page pairs each 'From' price with the plan that costs it", async ({ request }) => {
  // `/index.html` reads the built static page (what a crawler sees) instead of the single-page-app fallback.
  const response = await request.get("/ai-voice-music/index.html");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toMatch(/ElevenLabs Creator<\/a><\/strong> — From BDT 3,690/);
  expect(html).not.toMatch(/ElevenLabs Starter<\/a><\/strong> — From/);
});

test("rendered category page shows the same pairing", async ({ page }) => {
  await page.goto("/ai-voice-music", { waitUntil: "load" });
  await expect(page.locator("h1")).toHaveCount(1);
  const main = page.locator("#main-content");
  await expect(main.getByText("From ৳3,690").first()).toBeVisible();
  const text = await main.innerText();
  expect(text).toContain("ElevenLabs Creator");
  expect(text).not.toContain("ElevenLabs Starter");
});

test("static /products list names the plan that carries the 'from' price", async ({ request }) => {
  const response = await request.get("/products/index.html");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toMatch(/Cartesia Pro<\/a> — from ৳990\/month/);
  expect(html).not.toMatch(/Cartesia Scale<\/a> — from ৳990/);
});
