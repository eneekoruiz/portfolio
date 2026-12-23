import { test, expect } from "@playwright/test";

/** Everything written can be read, by day and by night. */

test.use({ reducedMotion: "reduce" });

/** Text under 4.5:1 with what is behind it (3:1 if it is large). */
const faint = () => {
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  /** Any CSS colour over a solid one, as three numbers. */
  const over = (color, under) => {
    paint.fillStyle = `rgb(${under})`;
    paint.fillRect(0, 0, 1, 1);
    paint.fillStyle = color;
    paint.fillRect(0, 0, 1, 1);
    return [...paint.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  const light = (rgb) => {
    const [r, g, b] = rgb.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const behind = (el) => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) layers.unshift(getComputedStyle(e).backgroundColor);
    return layers.reduce((under, color) => over(color, under), [255, 255, 255]);
  };
  const out = [];
  const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    if (el.closest("[aria-hidden='true'], [inert], .sr-only, .stage")) continue;
    const { color, fontSize, fontWeight } = getComputedStyle(el);
    const back = behind(el);
    const size = parseFloat(fontSize);
    const least = size >= 24 || (size >= 18.6 && Number(fontWeight) >= 700) ? 3 : 4.5;
    const got = ratio(over(color, back), back);
    if (got < least) out.push(`${el.className || el.tagName} "${walker.currentNode.data.trim().slice(0, 30)}" ${got.toFixed(2)}`);
  }
  return [...new Set(out)];
};

for (const colorScheme of ["light", "dark"])
  test(`the text stands out in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    for (const path of ["/", "/work/recordatorios", "/work/salon", "/no-such-page"]) {
      await page.goto(path);
      await expect(page.locator(".cinematic-overture")).toHaveCount(0);
      expect(await page.evaluate(faint), path).toEqual([]);
    }
  });

test("the theme chosen here stays after a reload", async ({ page, isMobile }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  if (isMobile) await page.locator(".navbar-menu-trigger").click();
  await page.locator(".theme-toggle:visible").first().click();
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);
});
