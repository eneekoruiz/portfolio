import { test, expect } from "@playwright/test";

/** The page for whoever has no movement, no JavaScript or a modest computer. */

/** Counts what is drawn with the graphics card. */
const countDraws = () => {
  window.__draws = 0;
  for (const Context of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) {
    const draw = Context?.prototype.drawArrays;
    if (draw)
      Context.prototype.drawArrays = function (...args) {
        window.__draws++;
        return draw.apply(this, args);
      };
  }
};

test.describe("with less movement", () => {
  test.use({ reducedMotion: "reduce" });

  test("everything is there from the start, and nothing moves", async ({ page }) => {
    await page.addInitScript(countDraws);
    await page.goto("/");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0);
    await expect(page.locator("#hero .hero-title")).toBeVisible();
    for (const id of ["work", "github", "experience", "about", "skills", "contact"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      const title = page.locator(`#${id} h2`).first();
      await expect(title).toBeVisible();
      const solid = await title.evaluate((el) =>
        [...el.querySelectorAll("[data-letter], .title-letter")].every((letter) => getComputedStyle(letter).opacity === "1"),
      );
      expect(solid, id).toBe(true);
    }
    // What follows the scroll may stay: it only moves with the reader.
    const running = await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === "running" && a.timeline === document.timeline).length,
    );
    expect(running).toBe(0);
    const before = await page.evaluate(() => window.__draws);
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => window.__draws)).toBe(before);
  });
});

test("the pause button stops the page and starts it again", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(async () => {
    await page.keyboard.press("Escape");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0, { timeout: 1000 });
  }).toPass();
  const press = async (name) => {
    if (isMobile) await page.locator(".navbar-menu-trigger").click();
    await page.getByRole("button", { name }).first().click();
    if (isMobile) await page.keyboard.press("Escape");
  };
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-motion", "on");
  await press(/pausar/i);
  await expect(html).toHaveAttribute("data-motion", "off");
  await press(/reanudar|activar/i);
  await expect(html).toHaveAttribute("data-motion", "on");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the page still reads from top to bottom", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#hero")).toContainText("Desarrollador Full Stack y DevSecOps");
    await expect(page.locator(".cinematic-overture")).toBeHidden();
    await expect(page.locator('#work a[href="/work/recordatorios"]').first()).toBeVisible();
    await expect(page.locator("#experience")).toContainText("SST Pro Dynamics");
    await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
    await page.goto("/work/regla");
    await expect(page.locator("main h1")).toBeVisible();
  });
});
