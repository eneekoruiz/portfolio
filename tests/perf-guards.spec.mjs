import { test, expect } from "@playwright/test";

/**
 * Performance guards. Each one pins down a cause of stutter that was found
 * and fixed, so it can't creep back in. They check the cause (what the page
 * does), not a timing, so they give the same answer on any CI machine.
 *
 * 1. Opening an overlay must not switch motion off site-wide: that re-rendered
 *    every animated section and restyled the whole page on open and close.
 * 2. Scrolling must not write to the root element's style: a custom property
 *    on <html> restyles every element on the page.
 * 3. An open panel holds the page still. The lock was once on <body>, which
 *    made it a scroller of its own: everything sticky let go, and the page
 *    kept moving behind the panel.
 * 4. The page keeps a small number of compositor layers (it once had 214).
 * 5. Opening a project's details doesn't block the main thread for long.
 */

async function home(page) {
  await page.goto("/");
  await expect(async () => {
    await page.keyboard.press("Escape");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0, { timeout: 1000 });
  }).toPass({ timeout: 20000 });
  await expect(page.locator("#hero .hero-title")).toBeVisible();
  await page.waitForTimeout(1500);
}

test("menus and dialogs leave motion on", async ({ page, isMobile }) => {
  await home(page);
  const motionBefore = await page.evaluate(() => document.documentElement.dataset.motion);
  await page.locator(isMobile ? 'button[aria-label="Abrir menú"]' : '[data-language-trigger]').first().click();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => document.documentElement.dataset.motion)).toBe(motionBefore);
  await page.keyboard.press("Escape");
});

test("scrolling never writes to the root element's style", async ({ page }) => {
  await home(page);
  await page.evaluate(() => {
    window.__rootWrites = 0;
    new MutationObserver((list) => (window.__rootWrites += list.length)).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style"],
    });
  });
  for (const id of ["work", "experience", "skills", "github", "contact"]) {
    await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: "start" }), id);
    await page.waitForTimeout(250);
  }
  expect(await page.evaluate(() => window.__rootWrites)).toBe(0);
});

test("an open panel holds the page still", async ({ page, isMobile }) => {
  await page.route(/^https:\/\/[^/]+\.vercel\.app\//, (route) => route.fulfill({ contentType: "text/html", body: "demo" }));
  await page.goto("/work/recordatorios");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => scrollTo({ top: innerHeight / 2, behavior: "instant" }));
  await page.waitForTimeout(600);
  const state = () =>
    page.evaluate(() => [
      Math.round(scrollY),
      Math.round(document.querySelector(".case-hero-pin").getBoundingClientRect().top),
      getComputedStyle(document.querySelector(".case-hero-stage")).translate,
    ]);
  const before = await state();
  await page.evaluate(() => document.querySelector(".case-hero-links a").click());
  await expect(page.getByRole("dialog")).toBeVisible();
  if (!isMobile) {
    await page.mouse.move(200, 500);
    await page.mouse.wheel(0, 700);
  }
  await page.waitForTimeout(500);
  expect(await state()).toEqual(before);
  await page.keyboard.press("Escape");
});

test("the page stays under the compositor layer budget", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "layer tree is a Chromium DevTools API");
  await home(page);
  const cdp = await context.newCDPSession(page);
  let layers = [];
  cdp.on("LayerTree.layerTreeDidChange", (event) => {
    if (event.layers) layers = event.layers;
  });
  await cdp.send("LayerTree.enable");
  await page.evaluate(() => document.querySelector("#work .project-reel")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(1500);
  expect(layers.length).toBeGreaterThan(0);
  expect(layers.length).toBeLessThan(120);
});

test("opening a project's details doesn't block the page", async ({ page }) => {
  await page.addInitScript(() => {
    window.__longTasks = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__longTasks.push(entry.duration);
    }).observe({ type: "longtask" });
  });
  await home(page);
  await page.evaluate(() => document.querySelector("#work .project-reel")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(1500);
  await page.evaluate(() => (window.__longTasks = []));
  await page.locator("#work button[aria-expanded]").first().click();
  await page.waitForTimeout(1200);
  const tasks = await page.evaluate(() => window.__longTasks);
  // Generous: it is about 15 ms on a phone today; a regression was 150+.
  expect(Math.max(0, ...tasks)).toBeLessThan(250);
});
