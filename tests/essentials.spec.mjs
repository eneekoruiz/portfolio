import { test, expect } from "@playwright/test";

/**
 * Essentials: what a visitor (or a recruiter) sees first must work. These run
 * on every pull request as a required check, on desktop and on an iPhone.
 */

// Deployed projects in the reel. The salon (client work) opens from Experience.
const LIVE = ["recordatorios", "passwordmanager", "regla", "who-are-ya-backend", "tabs"];

async function home(page) {
  await page.goto("/");
  // Skip the welcome overture. A key pressed before the page is hydrated is
  // lost, so keep asking until the overture has gone and the page is free.
  const overture = page.locator(".cinematic-overture");
  await expect(async () => {
    await page.keyboard.press("Escape");
    await expect(overture).toHaveCount(0, { timeout: 1000 });
  }).toPass({ timeout: 20000 });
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

const CLIENT_SITES = {
  salon: ["AGL Beauty Salon", "https://agpeluqueria.vercel.app"],
  nutricion: ["Alba Rogado", "https://albarogado.vercel.app"],
  deportista: ["Mugituzfit", "https://mugituzfit.vercel.app"],
  eventos: ["RAK$ CLUB", "https://revista-omega.vercel.app"],
  disenadora: ["Nayla Aguado", "https://portfolio-nayla-one.vercel.app"],
};

for (const id of CLIENT_CASES) {
  test(`the ${id} case study shows its real name and its live site`, async ({ page }) => {
    const [name, site] = CLIENT_SITES[id];
    await page.goto(`/work/${id}`);
    await expect(page.locator("h1").first()).toContainText(name, { ignoreCase: true });
    // The real deployment, one click from the header.
    await expect(page.locator(`header a[href="${site}"]`)).toHaveCount(1);
    // Client repositories are private: no GitHub link.
    await expect(page.locator('header a[href*="github.com"]')).toHaveCount(0);
  });
}

test("the old salon address redirects to the case study", async ({ page }) => {
  await page.goto("/work/ana-peluquera");
  await expect(page).toHaveURL(/\/work\/salon$/);
});

test("about is one section: three values and the CV, no filler", async ({ page }) => {
  await home(page);
  const about = page.locator("#about");
  await expect(about.locator("h2")).toHaveAttribute("aria-label", "Más allá del código");
  await expect(about.locator("[data-bento-visual]")).toHaveCount(3);
  await expect(about.locator(".about-claim, .about-copy")).toHaveCount(0);
  await expect(page.locator("#philosophy")).toHaveCount(1);
  await expect(page.locator("main > section#values")).toHaveCount(0);
});

test("every section title rises out of the sand as it scrolls in", async ({ page }) => {
  await home(page);
  for (const id of ["experience", "about", "skills", "contact"]) {
    const title = page.locator(`#${id} .chapter-title`);
    // Up into the reading area (titles wait while they are at the very
    // bottom of the screen). The intro can reset the scroll while it
    // settles, so scroll again until the title has risen.
    await expect(async () => {
      await title.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await expect(title).toHaveAttribute("data-shown", "true", { timeout: 1500 });
    }).toPass({ timeout: 20000 });
    // The serif italic leads every title (the face the name rests in).
    await expect(title.locator(".chapter-word").first()).toHaveAttribute("data-face", "serif");
  }
});

test("the projects get a chapter title of their own", async ({ page }) => {
  await home(page);
  const title = page.locator("#work .projects-chapter h2");
  await expect(title).toHaveAttribute("aria-label", "Mis proyectos");
  await expect(title.locator('.chapter-word[data-face="serif"]').first()).toHaveText("Mis");
  await expect(title.locator('.chapter-word[data-face="eroded"]')).toHaveCount(0);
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
