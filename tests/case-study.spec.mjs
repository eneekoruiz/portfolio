import { test, expect } from "@playwright/test";

/** Each project tells its story, with its site and its code within reach. */

const REEL = ["recordatorios", "passwordmanager", "helen", "regla", "who-are-ya-backend", "tabs", "rides24ofiziala"];
const CLIENTS = ["salon", "nutricion", "deportista", "eventos", "disenadora"];

test("every project has its case study, and one leads to the next", async ({ page }) => {
  for (const group of [REEL, CLIENTS])
    for (const [i, id] of group.entries()) {
      const response = await page.goto(`/work/${id}`);
      expect(response.status(), id).toBe(200);
      expect(await page.title(), id).toContain(await page.locator("h1").textContent());
      // The problem, how it works, the detail with its code and how it ended.
      // Three of them have pieces of their own as well.
      const own = { recordatorios: 1, passwordmanager: 2, tabs: 1 }[id] ?? 0;
      await expect(page.locator("main h2"), id).toHaveCount(4 + own);
      await expect(page.locator(".case-detail code"), id).not.toBeEmpty();
      // Rides24 is a desktop app and Helen only opens for me; the clients' code belongs to them.
      const hero = page.locator(".case-hero-links");
      await expect(hero.locator('a[href^="https://github.com/eneekoruiz/"]'), id).toHaveCount(group === REEL ? 1 : 0);
      await expect(hero.locator('a:not([href^="https://github.com"])'), id).toHaveCount(["rides24ofiziala", "helen"].includes(id) ? 0 : 1);
      await expect(page.locator(".case-next"), id).toHaveAttribute("href", `/work/${group[(i + 1) % group.length]}`);
    }
  expect((await page.goto("/work/no-such-project")).status()).toBe(404);
});

test("hard scrolling up and down leaves the cover where it belongs", async ({ page }) => {
  await page.goto("/work/recordatorios");
  await page.waitForLoadState("networkidle");
  const at = (share) =>
    page.evaluate(async (s) => {
      scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * s, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest("section, .case-next")?.className;
    }, share);
  for (let i = 0; i < 4; i++) {
    expect(await at(0)).toContain("case-hero");
    expect(await at(1)).toContain("case-next");
    expect(await at(0.75)).not.toContain("case-hero");
  }
});

test("the next case study arrives with its own colour and from its top", async ({ page }) => {
  await page.goto("/work/recordatorios");
  await page.waitForLoadState("networkidle");
  const next = page.locator(".case-next");
  await next.scrollIntoViewIfNeeded();
  await next.click();
  await expect(page).toHaveURL(/\/work\/passwordmanager$/);
  await expect(page.locator(".journey")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveText("Contras 2");
  await expect(page.locator("h1")).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBeLessThan(5);
});

test("each case study shows what it is made of, and its own piece", async ({ page }) => {
  await page.goto("/work/recordatorios");
  const helix = page.locator(".helix");
  await helix.scrollIntoViewIfNeeded();
  await expect(helix.locator("li")).toHaveCount(13);
  await expect(helix.locator("canvas")).toBeVisible();
  await expect(page.locator(".case-checks li")).toHaveCount(5);
  const glass = page.locator(".hourglass");
  await glass.scrollIntoViewIfNeeded();
  await expect(glass).toHaveAccessibleName("Dar la vuelta al reloj de arena");
  await expect(glass).toBeEnabled();
});

test("the first Contras and the new one, with a line to drag", async ({ page }) => {
  await page.goto("/work/passwordmanager");
  const box = page.locator(".versions");
  const screen = box.locator(".versions-screen");
  const cut = async () => Number(await box.evaluate((el) => el.style.getPropertyValue("--cut")));
  await screen.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect.poll(cut).toBe(0.5);
  await page.getByRole("button", { name: "Antes" }).click();
  expect(await cut()).toBe(1);
  await page.getByRole("button", { name: "Ahora" }).click();
  expect(await cut()).toBe(0);
  const { x, y, width, height } = await screen.boundingBox();
  await page.mouse.move(x + 20, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width * 0.7, y + height / 2, { steps: 5 });
  await page.mouse.up();
  expect(await cut()).toBeCloseTo(0.7, 1);
  await page.mouse.move(x + width * 0.2, y + height / 2);
  expect(await cut()).toBeCloseTo(0.7, 1);
});

test("Contras encrypts what one types, each time differently", async ({ page }) => {
  await page.goto("/work/passwordmanager");
  const out = page.locator(".cipher-out");
  const input = page.getByLabel("Tu secreto");
  await input.scrollIntoViewIfNeeded();
  // 12 bytes of vector, the text and 16 of tag, in base 64.
  await input.fill("hola");
  await expect(out).toHaveText(/^[A-Za-z0-9+/]{43}=$/, { timeout: 15000 });
  await page.waitForTimeout(900);
  const first = await out.textContent();
  await input.fill("hol");
  await input.fill("hola");
  await expect(out).toHaveText(/^[A-Za-z0-9+/]{43}=$/);
  await page.waitForTimeout(900);
  expect(await out.textContent()).not.toBe(first);
});

test("the strings sound with a chord", async ({ page }) => {
  await page.addInitScript(() => {
    window.__notes = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.__notes++;
      return start.apply(this, args);
    };
  });
  await page.goto("/work/tabs");
  await page.waitForLoadState("networkidle");
  const d = page.getByRole("button", { name: "D", exact: true });
  await d.click();
  await expect(d).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => window.__notes)).toBe(4);
});
