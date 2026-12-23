import { test, expect } from "@playwright/test";

/** The menu, the search and the pages around them. */

test.use({ reducedMotion: "reduce" });

const home = async (page, path = "/") => {
  await page.goto(path);
  await expect(page.locator(".cinematic-overture")).toHaveCount(0);
};
const focused = (page) => page.evaluate(() => document.activeElement?.closest('[role="dialog"]') !== null);

test("the search finds a project by its technology and takes you there", async ({ page }) => {
  await home(page);
  await page.keyboard.press("ControlOrMeta+k");
  const dialog = page.getByRole("dialog", { name: "Buscar" });
  const input = dialog.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("zzzz");
  await expect(dialog.getByRole("status")).toBeVisible();
  await input.fill("prisma");
  await expect(dialog.getByRole("option", { selected: true })).toHaveText("Recordatorios Élite");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/recordatorios$/);
  await expect(dialog).toHaveCount(0);
});

test("the search goes to a section and gives it the focus", async ({ page }) => {
  await home(page);
  await page.keyboard.press("ControlOrMeta+k");
  await page.getByRole("combobox").fill("contac");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeFocused();
  await expect(page.locator("#contact h2")).toBeInViewport();
});

test("Escape closes each panel and the focus goes back where it was", async ({ page, isMobile }) => {
  await home(page);
  const doors = ["[data-command-trigger]", "[data-language-trigger]", ...(isMobile ? [".navbar-menu-trigger"] : [])];
  for (const door of doors) {
    await page.locator(door).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    // Round and round inside, never out to the page behind.
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press("Tab");
      expect(await focused(page), door).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator(door)).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
  }
});

test("a link to a section is there at once, without the opening", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#contact");
  await expect(page.locator(".cinematic-overture")).toHaveCount(0);
  await page.waitForLoadState("networkidle");
  await expect(page.locator("#contact h2")).toBeInViewport();
});

test("an address that isn't there says so and leads home", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
  await page.locator("main a").click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("#hero")).toBeVisible();
});

test("everything is served with its security headers", async ({ request }) => {
  const api = "/api/github/repos?per_page=nope";
  for (const path of ["/", "/work/regla", "/curriculum", "/no-such-page", api]) {
    const headers = (await request.get(path)).headers();
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["x-frame-options"], path).toBe("SAMEORIGIN");
    if (path === api) continue;
    expect(headers["content-security-policy"], path).toContain("script-src 'self' 'nonce-");
    expect(headers["content-security-policy"], path).toContain("object-src 'none'");
  }
});
