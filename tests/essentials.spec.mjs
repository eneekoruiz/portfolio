import { test, expect } from "@playwright/test";

/**
 * Essentials: what a visitor (or a recruiter) sees first must work. These run
 * on every pull request as a required check, on desktop and on an iPhone.
 */

// The cards of the reel, in order. Rides24 is a Java desktop app: no site.
const REEL = ["recordatorios", "passwordmanager", "helen", "regla", "who-are-ya-backend", "tabs", "rides24ofiziala"];
const PICTURED = REEL.slice(0, 6);

// Client work opens from Experience, with the name of the business (or what it is, when that would be a person's name) and its published site.
const CLIENTS = {
  salon: ["AGL Beauty Salon", "https://agpeluqueria.vercel.app"],
  nutricion: ["Web para nutricionista", "https://albarogado.vercel.app"],
  deportista: ["Mugituzfit", "https://mugituzfit.vercel.app"],
  eventos: ["RAK$ CLUB", "https://revista-omega.vercel.app"],
  disenadora: ["Portfolio para diseñadora gráfica", "https://portfolio-nayla-one.vercel.app"],
};

async function home(page) {
  await page.goto("/");
  // Skip the opening. A key pressed before the page is hydrated is lost, so
  // keep asking until it has gone and the page is free.
  const overture = page.locator(".cinematic-overture");
  await expect(async () => {
    await page.keyboard.press("Escape");
    await expect(overture).toHaveCount(0, { timeout: 1000 });
  }).toPass({ timeout: 20000 });
}

/** Scrolls until an element is well inside the screen and stays there. */
async function look(page, selector) {
  const target = page.locator(selector).first();
  await expect(async () => {
    await target.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(target).toBeInViewport({ timeout: 1000 });
  }).toPass({ timeout: 20000 });
  return target;
}

/** The published apps are not there in CI: an empty page takes their place. */
const emptySites = (page) =>
  page.route(/^https:\/\/[^/]+\.vercel\.app\//, (route) =>
    route.fulfill({ contentType: "text/html", body: "<!doctype html><title>demo</title><p>demo</p>" }),
  );

test("the cover shows the name and the role", async ({ page }) => {
  await home(page);
  const title = page.locator("#hero .hero-title");
  await expect(title).toBeVisible();
  await expect(title).toContainText(/eneko/i);
  await expect(page.locator("#hero")).toContainText("Desarrollador Full Stack y DevSecOps");
});

test("experience shows the internship and the five client projects", async ({ page }) => {
  await home(page);
  const section = page.locator("#experience");
  await expect(section).toContainText("SST Pro Dynamics");
  await expect(section).toContainText("mayo–agosto de 2026");
  await expect(section.locator("[data-project-card]")).toHaveCount(5);
  // The salon is "delivered", not "live".
  await expect(section).not.toContainText(/en uso|en producción/i);
  for (const id of Object.keys(CLIENTS)) {
    const link = section.locator(`[data-project-card="${id}"] a[href="/work/${id}"]`);
    await expect(link).toHaveText("Explorar proyecto");
    await expect(page.locator(`#work [data-project-card="${id}"]`)).toHaveCount(0);
  }
});

test("a client's name opens its card and its card opens the case study", async ({ page }) => {
  await home(page);
  const name = await look(page, '#experience [data-project-card="eventos"] button');
  await name.click();
  await expect(name).toHaveAttribute("aria-expanded", "true");
  await page.locator('#experience [data-project-card="eventos"] .project-card-link').click();
  await expect(page).toHaveURL(/\/work\/eventos$/);
  await expect(page.locator("main h1")).toBeInViewport();
  await expect(page.locator(".journey")).toHaveCount(0);
});

for (const [id, [name, site]] of Object.entries(CLIENTS)) {
  test(`the ${id} case study shows its real name and its live site`, async ({ page }) => {
    await page.goto(`/work/${id}`);
    await expect(page.locator("main h1")).toContainText(name, { ignoreCase: true });
    await expect(page.locator(`.case-hero-links a[href="${site}"]`)).toBeVisible();
    // Client repositories are private: no link to the code.
    await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
  });
}

test("the old salon address redirects to the case study", async ({ page }) => {
  await page.goto("/work/ana-peluquera");
  await expect(page).toHaveURL(/\/work\/salon$/);
});

test("the published product opens inside the portfolio", async ({ page }) => {
  await emptySites(page);
  await page.goto("/work/recordatorios");
  const demo = page.locator(".case-hero-links a").first();
  const modal = page.locator(".live-modal");
  // Before the page is hydrated it is a plain link.
  await page.waitForLoadState("networkidle");
  await demo.click();
  await expect(modal.locator("iframe")).toHaveAttribute("src", /^https:\/\/recordatorios-delta\.vercel\.app/);
  await expect(modal.getByRole("link")).toHaveAttribute("href", /^https:\/\/recordatorios-delta\.vercel\.app/);
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
  await expect(demo).toBeFocused();
});

test("the degree and the languages are on the page", async ({ page }) => {
  await home(page);
  await expect(page.locator("#experience")).toContainText("Grado en Ingeniería Informática");
  const contact = page.locator("#contact");
  for (const text of ["Español nativo", "Euskera C1", "Inglés C1"]) await expect(contact).toContainText(text);
  await expect(page.locator('.footer a[href="/lab"]')).toBeVisible();
});

test("the technologies take turns in front, and follow the arrows", async ({ page }) => {
  await home(page);
  const ring = await look(page, ".skill-ring");
  await expect(ring).toHaveAttribute("data-orbit", "");
  const spin = () => ring.evaluate((el) => parseFloat(el.style.getPropertyValue("--spin")) || 0);
  await ring.focus();
  await expect(ring).not.toHaveAttribute("data-turning", "", { timeout: 9000 });
  const before = await spin();
  await page.keyboard.press("ArrowRight");
  await expect.poll(spin).toBeCloseTo(before + (Math.PI * 2) / 7, 2);
  // Whoever stops in front is lit, and it is only one.
  const lit = await ring.evaluate(
    (el) => [...el.children].filter((li) => Math.abs(Number(getComputedStyle(li).opacity) - 1) < 0.01).length,
  );
  expect(lit).toBe(1);
});

test("every section title makes its entrance", async ({ page }) => {
  await home(page);
  for (const id of ["github", "experience", "skills"]) {
    const title = await look(page, `#${id} .section-title`);
    await expect(title).toHaveAttribute("data-seen", "");
    await expect(title).not.toHaveAttribute("data-waiting", "");
  }
  for (const [id, text] of [["work", "Mis proyectos"], ["contact", "Hablemos"]]) {
    const title = await look(page, `#${id} .sand-title-text`);
    await expect(title).toHaveAttribute("aria-label", text);
    await expect(title).not.toHaveAttribute("data-waiting", "");
    await expect(title.locator(".title-letter").first()).toBeVisible();
  }
});

test("scrolling the page down never moves the reel sideways", async ({ page }) => {
  await home(page);
  await look(page, "#work .project-reel");
  const reel = page.locator(".project-reel");
  await page.mouse.move(300, 400);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(700);
  expect(await reel.evaluate((el) => el.scrollLeft)).toBe(0);
});

test("the cards are the real projects, with their real screens", async ({ page }) => {
  await home(page);
  const cards = page.locator("#work [data-project-card]");
  expect(await cards.evaluateAll((all) => all.map((el) => el.dataset.projectCard))).toEqual(REEL);
  for (const id of REEL) {
    const card = page.locator(`#work [data-project-card="${id}"]`);
    await expect(card.locator(`a[href="/work/${id}"]`).first()).toHaveText("Explorar proyecto");
    // Captures, or its code when there is nothing to photograph.
    await expect(card.locator('.stage img[src*="projects"]'), id).not.toHaveCount(PICTURED.includes(id) ? 0 : 1);
  }
  await look(page, "#work .project-reel");
  await expect
    .poll(
      () =>
        page
          .locator('#work [data-project-card="recordatorios"] .stage img')
          .evaluateAll((all) => all.some((img) => img.checkVisibility() && img.complete && img.naturalWidth > 0)),
      { timeout: 20000 },
    )
    .toBe(true);
});

test("the reel goes from project to project", async ({ page }) => {
  await home(page);
  await look(page, "#work .project-reel");
  const now = page.locator('.project-pager [aria-current="true"]');
  const next = page.getByRole("button", { name: "Proyecto siguiente" });
  const back = page.getByRole("button", { name: "Proyecto anterior" });
  await expect(back).toBeDisabled();
  await expect(now).toHaveAccessibleName("Recordatorios Élite");
  await next.click();
  await expect(now).toHaveAccessibleName("Contras 2");
  await back.click();
  await expect(now).toHaveAccessibleName("Recordatorios Élite");
});

test("arrow keys move the projects reel", async ({ page, isMobile }) => {
  test.skip(isMobile, "there is no keyboard");
  await home(page);
  await look(page, "#work .project-reel");
  const now = page.locator('.project-pager [aria-current="true"]');
  await page.keyboard.press("ArrowRight");
  await expect(now).toHaveAccessibleName("Contras 2");
  await page.keyboard.press("ArrowLeft");
  await expect(now).toHaveAccessibleName("Recordatorios Élite");
});

const WAYS_BACK = {
  "its own button": (page) => page.locator(".case-bar a").click(),
  "the browser's": (page) => page.goBack({ waitUntil: "commit" }),
};
for (const [button, back] of Object.entries(WAYS_BACK))
  test(`from the card to the case study, and back to the same place with ${button}`, async ({ page }) => {
    await home(page);
    const card = await look(page, '#work [data-project-card="helen"]');
    const place = () => card.evaluate((el) => [el.getBoundingClientRect().left, el.getBoundingClientRect().top]);
    await page.waitForTimeout(500);
    const [left, top] = await place();
    await card.locator(".project-card-link").click();
    await expect(page).toHaveURL(/\/work\/helen$/);
    await expect(page.locator(".journey")).toHaveCount(0);
    await expect(page.locator("main h1")).toBeInViewport();
    await back(page);
    // A curtain falls, and the page changes behind it.
    await expect(page.locator(".journey-curtain")).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(".journey")).toHaveCount(0);
    // No opening again, and the card is where it was.
    await expect(page.locator(".cinematic-overture")).toHaveCount(0);
    const now = await place();
    expect(Math.abs(now[0] - left)).toBeLessThan(3);
    expect(Math.abs(now[1] - top)).toBeLessThan(3);
  });

test("a curtain cut short still leads home", async ({ page }) => {
  await page.goto("/work/regla");
  await page.waitForLoadState("networkidle");
  await page.locator(".case-bar a").click();
  await expect(page.locator(".journey-curtain")).toBeAttached();
  await page.keyboard.press("Escape");
  await expect(page.locator(".journey")).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
  // Its card is the one in front, and the page can be used.
  await expect(page.locator('#work [data-project-card="regla"]')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("the contact channels lead where they say", async ({ page }) => {
  await home(page);
  const contact = page.locator("#contact");
  for (const href of [
    "mailto:eneekoruiz@gmail.com",
    "https://linkedin.com/in/eneekoruiz",
    "https://github.com/eneekoruiz",
    "/curriculum",
  ])
    await expect(contact.locator(`.channel a[href^="${href}"]`).first()).toBeVisible();
});

test("the share image and the CV are served", async ({ request }) => {
  const og = await request.get("/og.jpg");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/jpeg");
  const cv = await request.get("/curriculum");
  expect(cv.status()).toBe(200);
});

for (const path of ["/", "/work/recordatorios", "/work/salon"]) {
  test(`${path} does not overflow sideways`, async ({ page }) => {
    if (path === "/") await home(page);
    else await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
}
