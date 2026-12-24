import { test, expect } from "@playwright/test";

/**
 * The cover shows one name, however one gets there. The sand raises the walls
 * of the letters from a reading of the text; once it kept a reading made
 * before the text had its size, and a smaller name stood behind the real one.
 */

/**
 * Notes on each canvas the box of the letters it was last told to raise, and
 * counts the frames in which that box is not the size of the name standing on
 * the page: the frames with two names.
 */
const countTwoNames = () => {
  const { getUniformLocation, uniform4f } = WebGL2RenderingContext.prototype;
  const boxes = new WeakMap();
  Object.assign(WebGL2RenderingContext.prototype, {
    getUniformLocation(program, name) {
      const at = getUniformLocation.call(this, program, name);
      if (at && name === "uRect") boxes.set(at, this.canvas);
      return at;
    },
    uniform4f(at, ...box) {
      if (boxes.has(at)) boxes.get(at).letters = box;
      return uniform4f.call(this, at, ...box);
    },
  });
  window.__twoNames = 0;
  const look = () => {
    requestAnimationFrame(look);
    const title = document.querySelector("#hero .hero-title");
    const box = document.querySelector("#hero .sand-canvas")?.letters;
    // Tilted by the camera it measures something else; under the sand, or
    // turning into grains, there is nothing to compare.
    if (!title || title.style.transform || !box?.[2]) return;
    const letters = [...title.querySelectorAll(".sand-letter")];
    if (letters.some((letter) => getComputedStyle(letter).opacity !== "1")) return;
    const sides = letters.map((letter) => letter.getBoundingClientRect());
    const width = Math.max(...sides.map((b) => b.right)) - Math.min(...sides.map((b) => b.left));
    // The sand leaves a margin around the letters: a little wider.
    if (box[2] < width * 0.95 || box[2] > width * 1.35) window.__twoNames++;
  };
  requestAnimationFrame(look);
};

/** The name is whole, nothing else is on top of it, and it was so all along. */
async function oneName(page) {
  await page.waitForTimeout(1200);
  // A frame may pass between a change on the page and the sand hearing of it.
  expect(await page.evaluate(() => window.__twoNames)).toBeLessThanOrEqual(2);
  await expect
    .poll(() =>
      page.evaluate(() => ({
        hidden: [...document.querySelectorAll("#hero .sand-letter")].filter((l) => getComputedStyle(l).opacity !== "1").length,
        grains: document.querySelectorAll("#hero .sand-morph").length,
        journeys: document.querySelectorAll(".journey").length,
        locked: document.documentElement.style.overflow,
      })),
    )
    .toEqual({ hidden: 0, grains: 0, journeys: 0, locked: "" });
}

const skip = (page) =>
  expect(async () => {
    await page.keyboard.press("Escape");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0, { timeout: 100 });
  }).toPass({ timeout: 20000, intervals: [50] });

/** As if the reader went to another tab or app, and came back. */
const setHidden = (page, hidden) =>
  page.evaluate((now) => {
    Object.defineProperties(document, {
      hidden: { configurable: true, get: () => now },
      visibilityState: { configurable: true, get: () => (now ? "hidden" : "visible") },
    });
    document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));
  }, hidden);

test.beforeEach(({ page }) => page.addInitScript(countTwoNames));

test("the page does not show itself in the middle of the opening", async ({ page }) => {
  await page.goto("/");
  const playing = page.locator('.cinematic-overture[data-cinematic="on"]');
  await expect(playing).toHaveCount(1);
  // The way out for when there is no script has been called off.
  expect(
    await page.evaluate(() => document.getAnimations().map((a) => a.animationName).filter((name) => /failsafe|gone/.test(name))),
  ).toEqual([]);
  // It ends by itself, on time and with everything in place.
  await expect(playing).toHaveCount(0, { timeout: 12000 });
  await oneName(page);
});

test("coming in a hurry, without waiting for the opening", async ({ page }) => {
  await page.goto("/");
  await skip(page);
  await oneName(page);
});

test("coming back from a project", async ({ page }) => {
  await page.goto("/");
  await skip(page);
  for (const back of [() => page.locator(".case-bar a").click(), () => page.goBack()]) {
    await page.locator('#work [data-project-card="recordatorios"] .project-card-link').click();
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page.locator(".journey")).toHaveCount(0);
    await back();
    await expect(page.locator("#hero")).toBeAttached();
    await expect(page.locator(".journey")).toHaveCount(0);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await oneName(page);
  }
});

test("leaving halfway through the opening, or through a change of face", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".overture-word").first()).toBeAttached();
  await page.waitForLoadState("networkidle");
  await setHidden(page, true);
  await expect(page.locator(".cinematic-overture")).toHaveCount(0);
  await setHidden(page, false);
  await oneName(page);

  // A tap on the name changes its face.
  await page.locator("#hero .hero-title").dispatchEvent("pointerup");
  await expect(page.locator(".sand-morph")).toHaveCount(1);
  await setHidden(page, true);
  await setHidden(page, false);
  await oneName(page);
});
