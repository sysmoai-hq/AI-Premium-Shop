import { expect, test } from "@playwright/test";

// Cookie notice (proposal 06): the sentence is readable on a phone, there are two
// equal choices, a refusal is remembered, and nothing measures a visitor who
// refuses or has not answered. The route is a plain content page.
const ROUTE = "/pricing";
const TAG_HOSTS = /googletagmanager\.com|google-analytics\.com|connect\.facebook\.net|facebook\.com\/tr/;

test.use({ viewport: { width: 320, height: 640 } });

async function watchTags(page: import("@playwright/test").Page) {
  const hits: string[] = [];
  page.on("request", (request) => { if (TAG_HOSTS.test(request.url())) hits.push(request.url()); });
  return hits;
}

test("the whole sentence is visible at 320 px and both buttons have the same size", async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem("cookie_consent"));
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  const notice = page.getByTestId("cookie-notice");
  await expect(notice).toBeVisible();
  await expect(notice).toHaveAttribute("aria-label", /.+/);

  const sentence = notice.locator("p");
  const truncated = await sentence.evaluate((el) => el.scrollWidth > el.clientWidth + 1 || getComputedStyle(el).textOverflow === "ellipsis" || getComputedStyle(el).whiteSpace === "nowrap");
  expect(truncated, "the notice text must wrap, not be cut off").toBe(false);
  await expect(sentence).toContainText("We use cookies to improve your experience.");

  const decline = await page.getByTestId("cookie-decline").boundingBox();
  const accept = await page.getByTestId("cookie-accept").boundingBox();
  expect(decline && accept).toBeTruthy();
  expect(Math.abs(decline!.height - accept!.height)).toBeLessThanOrEqual(1);
  expect(Math.abs(decline!.width - accept!.width)).toBeLessThanOrEqual(1);
  expect(decline!.height).toBeGreaterThanOrEqual(44);
  expect(await notice.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});

test("the notice leaves room at the bottom of the page", async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem("cookie_consent"));
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  const notice = page.getByTestId("cookie-notice");
  const height = (await notice.boundingBox())!.height;
  const pad = await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom));
  expect(pad).toBeGreaterThanOrEqual(Math.floor(height));
  await page.getByTestId("cookie-decline").click();
  expect(await page.evaluate(() => getComputedStyle(document.body).paddingBottom)).toBe("0px");
});

test("refusing is remembered, hides the notice after a reload and starts no measurement", async ({ page }) => {
  const hits = await watchTags(page);
  await page.addInitScript(() => { if (!sessionStorage.getItem("seeded")) { localStorage.removeItem("cookie_consent"); sessionStorage.setItem("seeded", "1"); } });
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  await page.getByTestId("cookie-decline").click();
  await expect(page.getByTestId("cookie-notice")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("cookie_consent"))).toBe("false");

  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("cookie-notice")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("cookie_consent"))).toBe("false");
  expect(hits, `tag or pixel requests after a refusal:\n${hits.join("\n")}`).toEqual([]);
});

test("no answer yet: nothing is measured; accepting is remembered and hides the notice", async ({ page }) => {
  const hits = await watchTags(page);
  await page.addInitScript(() => { if (!sessionStorage.getItem("seeded")) { localStorage.removeItem("cookie_consent"); sessionStorage.setItem("seeded", "1"); } });
  await page.goto(ROUTE, { waitUntil: "networkidle" });
  await expect(page.getByTestId("cookie-notice")).toBeVisible();
  expect(hits).toEqual([]);
  await page.getByTestId("cookie-accept").click();
  expect(await page.evaluate(() => localStorage.getItem("cookie_consent"))).toBe("true");
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.getByTestId("cookie-notice")).toHaveCount(0);
});
