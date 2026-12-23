import { test, expect } from "@playwright/test";

/** The list of repositories, whatever GitHub answers. */

test.use({ reducedMotion: "reduce" });

const row = (id, more = {}) => ({
  id,
  name: `repo-${id}`,
  fork: false,
  description: `About ${id}`,
  html_url: `https://github.com/eneekoruiz/repo-${id}`,
  homepage: null,
  language: "TypeScript",
  all_languages: ["TypeScript", "CSS"],
  pushed_at: "2026-11-03T12:00:00Z",
  stargazers_count: 0,
  ...more,
});

const visit = async (page, answer) => {
  await page.route("**/api/github/repos**", (route) => route.fulfill(answer));
  await page.goto("/");
  await page.locator("#github").scrollIntoViewIfNeeded();
};

test("odd rows are left out and the good ones open into their details", async ({ page }) => {
  await visit(page, {
    json: [
      null,
      row(1, { stargazers_count: 7 }),
      row(1, { stargazers_count: 7 }),
      row(2, { pushed_at: "yesterday" }),
      row(3, { html_url: "https://evil.example/repo-3" }),
      row(4, { homepage: "javascript:alert(1)", description: null }),
      row(5, { homepage: "https://five.example" }),
      row(6, { fork: true }),
    ],
  });
  const rows = page.locator(".repo");
  await expect(rows).toHaveCount(3);
  await expect(rows.locator(".repo-name")).toHaveText(["repo-1", "repo-4", "repo-5"]);

  const first = rows.first();
  const head = first.getByRole("button");
  await expect(head).toHaveAttribute("aria-expanded", "false");
  await head.click();
  await expect(head).toHaveAttribute("aria-expanded", "true");
  await expect(first.locator(".repo-text")).toHaveText("About 1");
  await expect(first.getByRole("link", { name: /Ver repositorio/ })).toHaveAttribute("href", "https://github.com/eneekoruiz/repo-1");
  await expect(first.locator(".repo-stars")).toContainText("7");

  // One at a time, and only real sites get a link.
  await rows.nth(1).getByRole("button").click();
  await expect(head).toHaveAttribute("aria-expanded", "false");
  await expect(rows.nth(1).getByRole("link")).toHaveCount(1);
  await rows.nth(2).getByRole("button").click();
  await expect(rows.nth(2).getByRole("link", { name: /Ver despliegue/ })).toHaveAttribute("href", "https://five.example/");
});

test("many technologies stay on one line, with the rest counted beside them", async ({ page }) => {
  await visit(page, { json: [row(1, { all_languages: ["TypeScript", "JavaScript", "PLpgSQL", "Dockerfile", "PowerShell", "Objective-C", "Assembly", "Batchfile", "Makefile", "SCSS", "HTML", "CSS"] })] });
  const chips = page.locator(".repo .chips");
  await expect(chips.locator("[data-more]")).toHaveText(/^\+\d+$/);
  const { line, gap } = await chips.evaluate((el) => {
    const seen = [...el.querySelectorAll("[data-chip]:not([data-out])")].map((c) => c.getBoundingClientRect());
    const more = el.querySelector("[data-more]").getBoundingClientRect();
    return { line: new Set([...seen, more].map((r) => Math.round(r.top + r.height / 2))).size, gap: more.left - seen.at(-1).right };
  });
  expect(line).toBe(1);
  expect(gap).toBeGreaterThanOrEqual(0);
  expect(gap).toBeLessThan(16);
});

for (const [name, answer] of [
  ["an error", { status: 502, json: { error: "Unable to fetch repositories" } }],
  ["nonsense", { json: { message: "nope" } }],
])
  test(`${name} from GitHub leaves a line that says so, and the rest as it was`, async ({ page }) => {
    await visit(page, answer);
    await expect(page.locator(".repos-error")).toBeVisible();
    await expect(page.locator("#github .more-link")).toHaveAttribute("href", "https://github.com/eneekoruiz");
    await expect(page.locator("#work [data-project-card]")).toHaveCount(6);
    await expect(page.locator("#contact .channel").first()).toBeVisible();
  });
