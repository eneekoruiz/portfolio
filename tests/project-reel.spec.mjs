import { test, expect } from "@playwright/test";

/** Every card fits the screen and its details open and close, at any size. */

test.use({ reducedMotion: "reduce" });

const SIZES = [
  ["a small phone", 360, 640],
  ["a phone on its side", 844, 390],
  ["a tablet", 820, 1180],
  ["a laptop", 1280, 720],
  ["a large screen", 1920, 1080],
];

test("each card fits the screen, closed and with its details open", async ({ page }) => {
  for (const [name, width, height] of SIZES) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0);
    const cards = page.locator("#work [data-project-card]");
    await expect(cards).toHaveCount(6);
    for (let i = 0; i < 6; i++) {
      const card = cards.nth(i);
      const what = `${name}, card ${i + 1}`;
      await card.evaluate((el) => {
        el.scrollIntoView({ inline: "start", block: "center", behavior: "instant" });
      });
      // Its words and buttons are inside it, one after another.
      const out = await card.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const inside = (r) => r.left >= box.left - 1 && r.right <= box.right + 1 && r.top >= box.top - 1 && r.bottom <= box.bottom + 1;
        return [...el.querySelectorAll(".project-card-text :is(h3, p, a, button, li)")]
          .filter((e) => e.checkVisibility() && !inside(e.getBoundingClientRect()))
          .map((e) => e.textContent);
      });
      expect(out, what).toEqual([]);
      const details = card.locator("[data-details]");
      await details.click();
      await expect(details, what).toHaveAttribute("aria-expanded", "true");
      const links = card.locator(".project-sheet-links");
      await links.scrollIntoViewIfNeeded();
      await expect(links, what).toBeInViewport({ ratio: 0.9 });
      await card.locator(".project-sheet-close").click();
      await expect(details, what).toBeFocused();
      await expect(details, what).toHaveAttribute("aria-expanded", "false");
    }
  }
});
