import { test, expect } from "@playwright/test";

// The plan name shown beside "From BDT X" must be the plan that costs X.
// ElevenLabs: Starter is request-price, Creator is BDT 3,690. SuperGrok: Lite is request-price, the standard plan is BDT 5,090.

test("static category page pairs each 'From' price with the plan that costs it", async ({ request }) => {
  const html = await (await request.get("/ai-voice-music")).text();
  expect(html).toMatch(/ElevenLabs Creator<\/a><\/strong> — From BDT 3,690/);
  expect(html).not.toMatch(/ElevenLabs Starter<\/a><\/strong> — From/);
});

test("rendered category page shows the same pairing", async ({ page }) => {
  await page.goto("/ai-voice-music", { waitUntil: "load" });
  await expect(page.locator("h1")).toHaveCount(1);
  const main = page.locator("#main-content");
  await expect(main.getByText("From BDT 3,690").first()).toBeVisible();
  const text = await main.innerText();
  expect(text).toContain("ElevenLabs Creator");
  expect(text).not.toContain("ElevenLabs Starter");
});

test("static /products list does not put a plan name next to another plan's 'from' price", async ({ request }) => {
  const html = await (await request.get("/products")).text();
  // Cartesia: Pro is the BDT 990 plan; Scale (BDT 50,190) must never carry the 'from 990' line.
  expect(html).not.toMatch(/Cartesia Scale<\/a> — from ৳990/);
});
