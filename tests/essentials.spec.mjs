import { test, expect } from "@playwright/test";

/**
 * Essentials: what a visitor (or a recruiter) sees first must work. These run
 * on every pull request as a required check, on desktop and on an iPhone.
 */

// Deployed projects in the reel. The salon (client work) opens from Experience.
const LIVE = ["recordatorios", "passwordmanager", "regla", "who-are-ya-backend"];

async function home(page) {
  // Skip the welcome overture: it plays once per tab.
  await page.addInitScript(() => sessionStorage.setItem("overture-seen", "1"));
  await page.goto("/");
  await page.keyboard.press("Escape");
}

test("the hero shows the name and the role", async ({ page }) => {
  await home(page);
  const title = page.locator("#hero .hero-title");
  await expect(title).toBeVisible();
  await expect(title).toContainText(/eneko/i);
  await expect(page.locator("#hero")).toContainText("Desarrollador Full Stack · React, TypeScript, Node.js");
});

test("experience shows the internship and the five client projects", async ({ page }) => {
  await home(page);
  const section = page.locator("#experience");
  await expect(section).toContainText("SST PRO DYNAMICS SLL");
  await expect(section).toContainText("05/2026 – 08/2026");
  await expect(section.locator(".experience-client")).toHaveCount(5);
  // No client names and no claims of use: the salon is "delivered", not "live".
  await expect(section).not.toContainText(/AG Beauty|en uso|en producción/i);
  // Client work opens its own case study from here, not from the reel.
  const open = section.locator("a.experience-open");
  await expect(open).toHaveCount(5);
  await expect(open.first()).toHaveText(/Explorar proyecto/);
  for (const id of CLIENT_CASES) {
    await expect(section.locator(`a.experience-open[href="/work/${id}"]`)).toHaveCount(1);
    await expect(page.locator(`#work [data-project-visual="${id}"]`)).toHaveCount(0);
  }
});

const CLIENT_CASES = ["salon", "nutricion", "deportista", "eventos", "disenadora"];

for (const id of CLIENT_CASES) {
  test(`the ${id} case study stays anonymous`, async ({ page }) => {
    await page.goto(`/work/${id}`);
    await expect(page.locator("h1").first()).toBeVisible();
    // Client work never links, embeds or names a client site or repository.
    await expect(page.locator('main a[href^="http"], iframe')).toHaveCount(0);
    await expect(page.locator('header a[href*="github.com"]')).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText(/AG Beauty|AGL/);
  });
}

test("the old salon address redirects to the anonymous one", async ({ page }) => {
  await page.goto("/work/ana-peluquera");
  await expect(page).toHaveURL(/\/work\/salon$/);
});

test("about is three short claims, no filler paragraph", async ({ page }) => {
  await home(page);
  const claims = page.locator("#about .about-claim");
  await expect(claims).toHaveCount(3);
  await expect(claims.first()).toHaveText("Backend sólido");
  await expect(page.locator("#about .about-copy")).toHaveCount(0);
});

test("the projects get a chapter title of their own", async ({ page }) => {
  await home(page);
  const title = page.locator("#work .projects-chapter h2");
  await expect(title).toHaveAttribute("aria-label", "Mis proyectos.");
  await expect(title.locator('[data-face="eroded"]')).toHaveText("Mis");
});

test("scrolling the page down never moves the reel sideways", async ({ page }) => {
  await home(page);
  await expect(page.locator("#work")).toHaveAttribute("data-reel", "snap");
  await page.evaluate(() => document.getElementById("work").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(500);
  const counter = page.locator(".projects-reel-count");
  await expect(counter).toHaveText(/^01 \//);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(700);
  await expect(counter).toHaveText(/^01 \//);
  expect(await page.locator(".projects-reel").evaluate((el) => el.scrollLeft)).toBe(0);
});

test("project previews are real captures that fit their frame", async ({ page }) => {
  await home(page);
  for (const id of LIVE) {
    const visual = page.locator(`#work [data-project-visual="${id}"]`).first();
    await expect(visual, id).toHaveAttribute("data-preview-kind", "capture");
    // The cards' frames are wide on every screen: a portrait phone capture
    // there showed only an empty strip of header.
    await expect(visual.locator('source[media="(max-width: 767px)"]'), id).toHaveCount(0);
  }
  // The capture actually loads (no broken image) once it is on screen.
  await page.locator("#work").scrollIntoViewIfNeeded();
  const first = page.locator('#work [data-project-visual="recordatorios"] img').first();
  await expect
    .poll(() => first.evaluate((img) => img.complete && img.naturalWidth > 0), { timeout: 20000 })
    .toBe(true);
});

test("cards carry their own tag and mark the deployed ones", async ({ page }) => {
  await home(page);
  const work = page.locator("#work");
  // Tags were once assigned by position: Recordatorios read "API de juego".
  await expect(work.locator(".projects-reel-item", { hasText: "Recordatorios" }).first()).not.toContainText(
    "API de juego",
  );
  await expect(work.locator(".work-live")).toHaveCount(LIVE.length);
});

test("arrow keys move the projects reel", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard navigation is a desktop interaction");
  await home(page);
  // The keys only drive the reel once it is set up and the section fills
  // most of the screen. The intro can reset the scroll while it settles, so
  // scroll again until the section stays in place.
  await page.waitForFunction(() => {
    const section = document.getElementById("work");
    if (!section || section.dataset.reelAt === undefined) return false;
    const r = section.getBoundingClientRect();
    if (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= innerHeight * 0.7) return true;
    section.scrollIntoView({ block: "start" });
    return false;
  }, null, { polling: 250 });
  const counter = page.locator(".projects-reel-count");
  await expect(counter).toHaveText(/^01 \//);
  await page.keyboard.press("ArrowRight");
  await expect(counter).toHaveText(/^02 \//);
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText(/^01 \//);
});

test("the reel arrows move between projects", async ({ page }) => {
  await home(page);
  await page.evaluate(() => document.getElementById("work").scrollIntoView({ block: "start" }));
  await page.waitForTimeout(800);
  const counter = page.locator(".projects-reel-count");
  await page.locator(".projects-reel-arrow").last().click();
  await expect(counter).toHaveText(/^02 \//);
});

test("the share image and the CV are served", async ({ request }) => {
  const og = await request.get("/og.jpg");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/jpeg");
  const cv = await request.get("/curriculum");
  expect(cv.status()).toBe(200);
});

test("the page does not overflow sideways", async ({ page }) => {
  await home(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});
