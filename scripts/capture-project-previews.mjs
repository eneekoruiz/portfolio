// Takes again the captures of the sites anybody can see without an account:
//   node scripts/capture-project-previews.mjs [id…]
import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { addStatusBar, BAR } from "./status-bar.mjs";

const SITES = {
  passwordmanager: "https://contras-2.vercel.app/demo/",
  salon: "https://agpeluqueria.vercel.app",
  nutricion: "https://albarogado.vercel.app",
  deportista: "https://mugituzfit.vercel.app",
  eventos: "https://revista-omega.vercel.app",
  disenadora: "https://portfolio-nayla-one.vercel.app",
};
const SCREENS = [
  { suffix: "", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { suffix: "-mobile", viewport: { width: 390, height: 844 - BAR }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true },
];

const wanted = process.argv.slice(2);
const unknown = wanted.filter((id) => !(id in SITES));
if (unknown.length) throw new Error(`Sin web pública: ${unknown.join(", ")}`);

const browser = await chromium.launch();
try {
  for (const id of wanted.length ? wanted : Object.keys(SITES)) {
    for (const { suffix, ...screen } of SCREENS) {
      const context = await browser.newContext({ ...screen, locale: "es-ES" });
      const page = await context.newPage();
      const response = await page.goto(SITES[id], { waitUntil: "load", timeout: 60_000 });
      if (!response?.ok()) throw new Error(`${SITES[id]}: HTTP ${response?.status()}`);
      // Cookie notices, and the entrances of each site.
      const necessary = page.getByRole("button", { name: /solo necesarias|rechazar/i }).first();
      if (await necessary.isVisible().catch(() => false)) await necessary.click();
      await page.waitForTimeout(4000);
      // On a computer there is room for a card next to the wallet.
      if (id === "passwordmanager" && !screen.isMobile) {
        await page.getByRole("button", { name: /^Amazon/ }).click({ position: { x: 90, y: 20 } });
        await page.waitForTimeout(2000);
      }
      const path = fileURLToPath(new URL(`../public/projects/${id}${suffix}.jpg`, import.meta.url));
      if (screen.isMobile) await writeFile(path, await addStatusBar(browser, await page.screenshot()));
      else await page.screenshot({ path, type: "jpeg", quality: 86 });
      console.log(path);
      await context.close();
    }
  }
} finally {
  await browser.close();
}
