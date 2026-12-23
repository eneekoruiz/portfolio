import { test, expect } from "@playwright/test";

/** The same page in every language, and the right one for each visitor. */

const LANGS = "es en eu fr it de pt ca gl ja zh ar ru ko hi tr nl sv pl vi".split(" ");

// Straight to the page: the opening has its own test.
test.use({ reducedMotion: "reduce" });

const speak = (context, baseURL, lang) =>
  context.addCookies([{ name: "portfolio_lang", value: lang, url: baseURL }]);

/** What sticks out of the screen, or out of its own box, by its class. */
const sticksOut = () => {
  const width = document.documentElement.clientWidth;
  const wide = document.documentElement.scrollWidth > width + 1 ? ["page"] : [];
  const cut = [...document.querySelectorAll("h1, h2, h3, .hero-role, .pill, .contact-status, .experience p, .contact-hello li, .case-checks li, .helix li")]
    // The reel and the folded panels run past their edge on purpose.
    .filter((el) => el.checkVisibility() && !el.closest(".project-reel, .deck"))
    .filter((el) => {
      const { left, right } = el.getBoundingClientRect();
      return left < -1 || right > width + 1;
    })
    .map((el) => `${el.className || el.tagName}: ${el.textContent.slice(0, 40)}`);
  return [...wide, ...cut];
};

test("every language has its own words, and they fit", async ({ page, context, baseURL }) => {
  const roles = new Set();
  for (const lang of LANGS) {
    await speak(context, baseURL, lang);
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", lang);
    await expect(html).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    await expect(page.locator(".cinematic-overture")).toHaveCount(0);
    roles.add(await page.locator(".hero-role").innerText());
    expect(await page.evaluate(sticksOut), lang).toEqual([]);
  }
  expect(roles.size).toBe(LANGS.length);
});

test("case studies are translated too", async ({ page, context, baseURL }) => {
  const texts = new Set();
  for (const lang of ["es", "en", "de", "ar", "ja", "hi"]) {
    await speak(context, baseURL, lang);
    await page.goto("/work/recordatorios");
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    texts.add(await page.locator("main").innerText());
    expect(await page.evaluate(sticksOut), lang).toEqual([]);
  }
  expect(texts.size).toBe(6);
});

test("a language chosen here stays on every page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".cinematic-overture")).toHaveCount(0);
  await page.locator("[data-language-trigger]").click();
  await page.getByRole("dialog").getByRole("button", { name: "Français" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".hero-role")).toContainText("Développeur");
  for (const path of ["/work/regla", "/no-such-page", "/"]) {
    await page.goto(path);
    await expect(page.locator("html"), path).toHaveAttribute("lang", "fr");
  }
});

test.describe("a first visit", () => {
  test.use({ locale: "de-AT" });
  test("speaks the language of the browser", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
  });
});
