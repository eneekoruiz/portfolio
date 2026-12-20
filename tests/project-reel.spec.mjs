import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

async function openReel(page) {
  await page.goto("/");
  await page.keyboard.press("Escape");
  const work = page.locator("#work");
  await expect(work).toHaveAttribute("data-reel", "snap");
  return work;
}

test("every card fits the screen, closed and with details open", async ({ page }) => {
  await openReel(page);
  const viewportHeight = page.viewportSize().height;
  const cards = page.locator(".projects-reel-item");
  const fits = async () =>
    cards.evaluateAll((items) =>
      items.map((card) => {
        const header = card.querySelector(".work-surface-header");
        return {
          height: card.getBoundingClientRect().height,
          overflow: header.scrollHeight - header.clientHeight,
        };
      }),
    );
  const closed = await fits();
  for (const card of closed) {
    expect(card.height).toBeLessThanOrEqual(viewportHeight);
    expect(card.overflow).toBeLessThanOrEqual(1);
  }
  await cards.first().locator("button[aria-expanded]").click();
  await page.waitForTimeout(600);
  const open = await fits();
  // Opening the details keeps the same footprint.
  expect(Math.round(open[0].height)).toBe(Math.round(closed[0].height));
});
