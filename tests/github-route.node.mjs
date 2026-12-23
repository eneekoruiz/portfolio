import { after, test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

/**
 * /api/github/repos carries a token, so what it does with whatever GitHub
 * answers is checked here: nothing odd gets through, no secret gets out and
 * nobody waits for ever.
 */

// The app's imports leave the extension out; Node wants it.
registerHooks({
  resolve(name, context, next) {
    if (name === "next/server") return next("next/server.js", context);
    const own = name.startsWith(".") && context.parentURL.endsWith(".ts");
    return next(own ? `${name}.ts` : name, context);
  },
});
process.env.GITHUB_TOKEN = "test-token";
const { GET } = await import("../app/api/github/repos/route.ts");
const { NextRequest } = await import("next/server");

// The timers of AbortSignal don't keep Node awake.
const awake = setInterval(() => {}, 1000);
after(() => clearInterval(awake));

const ask = (query = "", init) => new NextRequest(`https://portfolio.example/api/github/repos${query}`, init);
const isList = (url) => url.includes("/users/");

const repository = (index = 1) => ({
  id: index,
  name: `repo-${index}`,
  fork: false,
  html_url: `https://github.com/eneekoruiz/repo-${index}`,
  homepage: null,
  description: "A repository",
  language: "TypeScript",
  pushed_at: "2026-10-03T12:00:00Z",
  updated_at: "2026-10-03T12:00:00Z",
  size: 42,
  stargazers_count: 0,
  forks_count: 0,
  languages_url: "https://untrusted.example/steal-credentials",
});

/** Runs the route against a GitHub that answers whatever the test says. */
async function answer(github, request = ask()) {
  const { fetch } = globalThis;
  const { warn } = console;
  globalThis.fetch = async (url, options) => github(String(url), options);
  console.warn = () => {};
  try {
    return await GET(request);
  } finally {
    globalThis.fetch = fetch;
    console.warn = warn;
  }
}

const whenAborted = (signal) =>
  new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("secret detail")), { once: true }));

test("odd parameters are turned down before asking GitHub", async () => {
  for (const value of ["12junk", "1.5", "101", "-1", "0", "Infinity"]) {
    const response = await answer(() => assert.fail("asked GitHub"), ask(`?per_page=${value}`));
    assert.equal(response.status, 400, value);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
  }
});

test("only whole rows get through, once each, and the token only goes to my own repositories", async () => {
  const asked = [];
  const response = await answer((url, { headers }) => {
    if (isList(url))
      return Response.json([
        null,
        repository(),
        repository(),
        { ...repository(2), pushed_at: null },
        { ...repository(3), html_url: "https://evil.example/repo-3" },
        { ...repository(4), homepage: "javascript:alert(1)" },
        { ...repository(5), homepage: "https://five.example" },
      ]);
    asked.push([url, headers.Authorization]);
    return Response.json({ Python: 200, TypeScript: 300, HTML: 100, Negative: -1, Text: "50" });
  });
  assert.equal(response.status, 200);
  const rows = await response.json();
  assert.deepEqual(rows.map(({ name, homepage }) => [name, homepage]), [
    ["repo-1", null],
    ["repo-4", null],
    ["repo-5", "https://five.example/"],
  ]);
  assert.deepEqual(rows[0].all_languages, ["TypeScript", "Python", "HTML"]);
  assert.deepEqual(
    asked,
    [1, 4, 5].map((n) => [`https://api.github.com/repos/eneekoruiz/repo-${n}/languages`, "Bearer test-token"]),
  );
});

test("no more than eight repositories are looked into, all at once", async () => {
  let active = 0;
  let peak = 0;
  const response = await answer(async (url) => {
    if (isList(url)) return Response.json(Array.from({ length: 12 }, (_, i) => repository(i + 1)));
    peak = Math.max(peak, ++active);
    await new Promise((resolve) => setTimeout(resolve, 5));
    active--;
    return Response.json({ TypeScript: 1 });
  });
  assert.equal((await response.json()).length, 12);
  assert.equal(peak, 8);
});

test("a wrong answer becomes a plain error that nobody caches", async () => {
  for (const data of [{ message: "secret detail" }, [null, {}]]) {
    const response = await answer(() => Response.json(data));
    assert.equal(response.status, 502);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(await response.json(), { error: "Unable to fetch repositories" });
  }
});

test("the rate limit says when to come back; being refused is something else", async () => {
  const reset = String(Math.floor(Date.now() / 1000) + 120);
  const limited = await answer(
    () => new Response("", { status: 403, headers: { "X-RateLimit-Remaining": "0", "X-RateLimit-Reset": reset } }),
  );
  assert.equal(limited.status, 429);
  const delay = Number(limited.headers.get("Retry-After"));
  assert.ok(delay > 115 && delay <= 120);

  const refused = await answer(() => new Response("secret detail", { status: 403 }));
  assert.equal(refused.status, 502);
  assert.deepEqual(await refused.json(), { error: "Unable to fetch repositories" });
});

test("without the languages, the list still comes with the main one", async () => {
  const failed = await answer((url) => {
    if (isList(url)) return Response.json([repository()]);
    throw new Error("secret detail");
  });
  assert.deepEqual((await failed.json())[0].all_languages, ["TypeScript"]);

  // Nor does it wait for ever for them.
  const started = Date.now();
  const slow = await answer((url, { signal }) => (isList(url) ? Response.json([repository()]) : whenAborted(signal)));
  assert.deepEqual((await slow.json())[0].all_languages, ["TypeScript"]);
  assert.ok(Date.now() - started < 4000);
});

test("a visitor who leaves cuts the request, and no detail gets out", async () => {
  const visitor = new AbortController();
  const waiting = answer((_, { signal }) => whenAborted(signal), ask("", { signal: visitor.signal }));
  setTimeout(() => visitor.abort(), 20);
  const response = await waiting;
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: "Unable to fetch repositories" });
});
