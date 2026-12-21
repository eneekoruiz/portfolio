import { test, expect } from "@playwright/test";

/**
 * A visitor who scrolls hard, down and up, just to look around: the studio
 * layer must never hang over the case study below it, and the studio must
 * open from the very first screen without having to discover the scroll.
 */

async function watchOverlap(page) {
  await page.evaluate(() => {
    window.__overlap = [];
    const hero = document.querySelector("[data-umbral-destination]");
    const section = document.querySelector(".reveal-sec");
    const visibleOpacity = (el) => {
      let op = 1;
      for (let n = el; n && n !== document.body; n = n.parentElement)
        op *= Number(getComputedStyle(n).opacity);
      return op;
    };
    const loop = () => {
      const below = section.getBoundingClientRect();
      if (below.top < innerHeight) {
        const layers = [hero, hero.querySelector("[data-studio-screen]")].filter(Boolean);
        for (const layer of layers) {
          const r = layer.getBoundingClientRect();
          if (r.height < 2 || visibleOpacity(layer) < 0.05) continue;
          const overlap = Math.min(r.bottom, innerHeight) - Math.max(below.top, r.top, 0);
          if (overlap > 4) window.__overlap.push({ y: scrollY, top: r.top, bottom: r.bottom, below: below.top });
        }
      }
      window.__overlapRaf = requestAnimationFrame(loop);
    };
    window.__overlapRaf = requestAnimationFrame(loop);
  });
}

test("hard scrolling up and down never leaves the studio over the next section", async ({ page, context }, info) => {
  test.setTimeout(90000);
  await page.goto("/work/eventos");
  await expect(page.locator("[data-studio-stage]")).toHaveCount(1);
  await page.waitForTimeout(1500);
  await watchOverlap(page);

  if (info.project.name === "mobile") {
    const cdp = await context.newCDPSession(page);
    const fling = (yDistance, speed) =>
      cdp.send("Input.synthesizeScrollGesture", {
        x: 200, y: 500, yDistance, speed, gestureSourceType: "touch",
      });
    for (let round = 0; round < 3; round++) {
      await fling(-2600, 6000);
      await fling(-1800, 6000);
      await fling(1500, 6000);
      await fling(-2500, 7000);
      await page.waitForTimeout(300);
      await fling(2200, 7000);
    }
  } else {
    await page.mouse.move(600, 400);
    for (let round = 0; round < 3; round++) {
      for (let i = 0; i < 14; i++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(16); }
      for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, -700); await page.waitForTimeout(16); }
      for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, 1100); await page.waitForTimeout(10); }
      await page.waitForTimeout(300);
    }
  }
  await page.waitForTimeout(600);
  const overlap = await page.evaluate(() => {
    cancelAnimationFrame(window.__overlapRaf);
    return window.__overlap;
  });
  expect(overlap.slice(0, 5)).toEqual([]);
});

test("the studio opens from the first screen, without scrolling first", async ({ page }) => {
  await page.goto("/work/recordatorios");
  const cue = page.locator('[data-studio-enter="cue"]');
  await expect(cue).toBeVisible();
  await expect(cue).toHaveAccessibleName(/estudio/i);
  await cue.click();
  const screen = page.locator('[data-studio-screen][data-open]');
  await expect(screen).toBeVisible();
  const box = await screen.boundingBox();
  const viewport = page.viewportSize();
  expect(Math.abs(box.y)).toBeLessThan(2);
  expect(box.height).toBeGreaterThan(viewport.height * 0.9);
});
