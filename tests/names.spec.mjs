import { test, expect } from "@playwright/test";

/**
 * The name of a project is whole wherever it stands: inside its place and its
 * column, and never on top of the text, the buttons or the product, or under
 * them. In every language and at every size. Long ones once lost their end on
 * the screen of the product next to them.
 */

const LANGS = "es en eu fr it de pt ca gl ja zh ar ru ko hi tr nl sv pl vi".split(" ");
const PROJECTS =
  "recordatorios passwordmanager helen regla who-are-ya-backend tabs rides24ofiziala salon nutricion deportista eventos disenadora".split(" ");
const SIZES = [
  [320, 568],
  [360, 640],
  [390, 844],
  [430, 932],
  [600, 960],
  [768, 1024],
  [899, 1000],
  [900, 800],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  // Phones on their side.
  [568, 320],
  [667, 375],
  [844, 390],
  [932, 430],
];

/** The widths to go through card by card: a few of each layout. */
const MOVING = [320, 390, 768, 844, 900, 1024, 1440, 1920];

/** Where a name stands, what it stands with and what it may not lean on. */
const CARD = {
  place: "card",
  home: ".project-card",
  rest: ".project-card-line, .project-card-stack li, .project-card-actions > *",
};
// The product of a cover comes up behind its buttons on purpose.
const COVER = { place: "cover", home: ".case-hero-pin", rest: ".case-hero-line, .pill", behind: true };
const PLACES = [
  CARD,
  COVER,
  { place: "panel", home: ".panel", rest: ".project-card-line, .pill" },
  { place: "next one", home: ".case-next", rest: ".case-next-label" },
  { place: "curtain", home: ".journey" },
  { place: "waiting room", home: ".live-modal-wait", rest: "p:not(.project-name)" },
  { place: "spine", home: ".panel-spine", name: "button > span" },
  { place: "pager", home: ".project-pager", name: ".project-tabs button > span", rest: ".round" },
];

/**
 * Everything with a name on it on a single page, as the server sends it and
 * with no script. In a frame, which changes size at once. A dot in each corner
 * of a product tells where that corner is seen.
 */
async function gather({ page, context, baseURL, lang, motion = "off" }) {
  await context.addCookies([{ name: "portfolio_lang", value: lang, url: baseURL }]);
  await page.goto("/robots.txt");
  const spoken = await page.evaluate(
    async ([ids, motion]) => {
      const read = async (path) => new DOMParser().parseFromString(await (await fetch(path)).text(), "text/html");
      const [home, ...cases] = await Promise.all(["/", ...ids.map((id) => `/work/${id}`)].map(read));
      const main = document.createElement("main");
      main.append(home.querySelector("#work"), home.querySelector("#experience"));
      for (const one of cases) {
        const cover = one.querySelector(".case-hero");
        const name = cover.querySelector(".project-name");
        main.append(cover, one.querySelector(".case-next"));
        // On these two there is only the name: most are the same in every language.
        if (home.documentElement.lang === "es" || "told" in name.dataset)
          main.insertAdjacentHTML(
            "beforeend",
            `<div class="journey">${name.outerHTML}</div>
            <div class="live-modal"><div class="live-modal-screen">
              <div class="live-modal-wait">${name.outerHTML}<p>…</p></div>
            </div></div>`,
          );
      }
      // All of them open: each is measured against its own product.
      for (const panel of main.querySelectorAll(".panel")) panel.dataset.open = "";
      for (const part of main.querySelectorAll(".phone-face, .tablet-face, .laptop-lid, .laptop-base"))
        for (const at of ["left:0;top:0", "right:0;top:0", "right:0;bottom:0", "left:0;bottom:0"])
          part.insertAdjacentHTML("beforeend", `<i data-dot style="${at}"></i>`);

      const html = home.documentElement;
      html.dataset.motion = motion;
      const frame = document.createElement("iframe");
      frame.srcdoc = `<!doctype html>
        <html ${[...html.attributes].map(({ name, value }) => `${name}="${value}"`).join(" ")}>
        ${[...home.querySelectorAll('link[rel="stylesheet"]')].map((link) => link.outerHTML).join("")}
        <style>
          .project-card, .deck { content-visibility: visible !important }
          .stage-scene { transition: none !important }
          [data-dot] { position: absolute; width: 0; height: 0 }
        </style>
        ${main.outerHTML}`;
      await new Promise((loaded) => {
        frame.onload = loaded;
        document.body.replaceChildren(frame);
      });
      await frame.contentDocument.fonts.ready;
      return html.lang;
    },
    [PROJECTS, motion],
  );
  expect(spoken).toBe(lang);
  const inside = page.frames()[1];
  return {
    inside,
    /** What is wrong with the names of these places on a screen of this size. */
    async look(places, [width, height]) {
      await page.locator("iframe").evaluate((frame, css) => Object.assign(frame, { style: css }), `width: ${width}px; height: ${height}px`);
      await inside.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      return (await inside.evaluate(look, places)).map((one) => `${width}×${height} ${one}`);
    },
  };
}

/** In the page: what is wrong with each name, in words. */
const look = (places) => {
  const found = [];
  const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const box = (el) => el.getBoundingClientRect();
  const lines = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()];
  };
  const shape = ({ left, top, right, bottom }) => [
    [left, top],
    [right, top],
    [right, bottom],
    [left, bottom],
  ];
  /** How many pixels two shapes go into each other, turned or not. */
  const into = (a, b) => {
    let least = Infinity;
    for (const sides of [a, b])
      for (const [i, [x, y]] of sides.entries()) {
        const [nx, ny] = sides[(i + 1) % sides.length];
        const size = Math.hypot(nx - x, ny - y);
        if (!size) continue;
        const along = ([px, py]) => ((ny - y) * px - (nx - x) * py) / size;
        const [m, n] = [a.map(along), b.map(along)];
        least = Math.min(least, Math.max(...m) - Math.min(...n), Math.max(...n) - Math.min(...m));
      }
    return least;
  };

  /** Its ink, which is not its box: italics lean out of it and accents stand taller. */
  const ink = (word) => {
    const css = getComputedStyle(word);
    const turned = lines(word);
    const [at] = turned;
    if (turned.length > 1 || css.writingMode !== "horizontal-tb") return { ...box(word).toJSON() };
    const cased = { uppercase: "toLocaleUpperCase", lowercase: "toLocaleLowerCase" }[css.textTransform];
    const said = cased ? word.textContent[cased](document.documentElement.lang) : word.textContent;
    const draw = (paint) => {
      pen.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      pen.letterSpacing = css.letterSpacing === "normal" ? "0px" : css.letterSpacing;
      pen.direction = css.direction;
      pen.textAlign = "left";
      return paint(said);
    };
    const m = draw((text) => pen.measureText(text));
    const base = at.top + (at.height * m.fontBoundingBoxAscent) / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
    return {
      left: at.left - m.actualBoundingBoxLeft,
      right: at.left + m.actualBoundingBoxRight,
      top: base - m.actualBoundingBoxAscent,
      bottom: base + m.actualBoundingBoxDescent,
      /** Its letters, with the corner of the drawing at that point. */
      paint: (x, y) => draw((text) => pen.fillText(text, at.left - x, base - y)),
    };
  };
  /** Whether the letters of two words touch: their boxes may. */
  const touch = (a, b) => {
    const x = Math.floor(Math.max(a.left, b.left));
    const y = Math.floor(Math.max(a.top, b.top));
    const width = Math.ceil(Math.min(a.right, b.right)) - x;
    const height = Math.ceil(Math.min(a.bottom, b.bottom)) - y;
    if (width < 1 || height < 1 || !a.paint || !b.paint) return false;
    Object.assign(pen.canvas, { width, height });
    const [one, other] = [a, b].map((word) => {
      pen.clearRect(0, 0, width, height);
      word.paint(x, y);
      return pen.getImageData(0, 0, width, height).data;
    });
    return one.some((dark, i) => i % 4 === 3 && dark > 128 && other[i] > 128);
  };

  for (const { place, home, name: which = ".project-name", rest, behind } of places)
    for (const el of document.querySelectorAll(home)) {
      const frame = box(el).toJSON();
      const { borderStartStartRadius, direction } = getComputedStyle(el);
      // The next panel lies on the round corner of this one.
      if (place === "panel") {
        const under = innerWidth < 900 ? "bottom" : direction === "rtl" ? "left" : "right";
        frame[under] += (under === "left" ? 1 : -1) * parseFloat(borderStartStartRadius);
      }
      const seen = (one) => one.offsetWidth && one.checkVisibility();
      const company = rest ? [...el.querySelectorAll(rest)].filter(seen) : [];
      const near = company.map((one) => [
        one.matches(".pill, .round") ? "a button" : "the text",
        one.matches(".pill, .round") ? [shape(box(one))] : lines(one).map(shape),
      ]);
      const product = [...el.querySelectorAll(":has(> [data-dot])")]
        .filter(seen)
        .map((part) => [...part.querySelectorAll(":scope > [data-dot]")].map((dot) => [box(dot).left, box(dot).top]));

      for (const name of [...el.querySelectorAll(which)].filter(seen)) {
        const say = (what) => found.push(`${place}, “${name.textContent}”: ${what}`);
        const words = [...name.querySelectorAll("[data-word]")];
        const inks = (words.length ? words : [name]).map(ink);
        const column = box(name.parentElement);
        const { paddingLeft, paddingRight } = getComputedStyle(name.parentElement);
        const out = Math.max(
          ...inks.flatMap((one) => [frame.left - one.left, one.right - frame.right, frame.top - one.top, one.bottom - frame.bottom]),
        );
        if (out > 0.5) say(`${Math.round(out)} px cut`);
        const wide = Math.max(
          ...words.flatMap((word) => [
            column.left + parseFloat(paddingLeft) - box(word).left,
            box(word).right - column.right + parseFloat(paddingRight),
          ]),
        );
        if (wide > 1) say(`${Math.round(wide)} px wider than its column`);
        if (inks.some((one, i) => inks.slice(i + 1).some((other) => touch(one, other)))) say("a line on top of another");
        for (const [what, shapes] of [...near, ["the product", product]]) {
          const deep = Math.max(...inks.flatMap((one) => shapes.map((other) => into(shape(one), other))));
          if (deep > 1) say(`${Math.round(deep)} px on ${what}`);
        }
      }
      if (!behind)
        for (const [what, shapes] of near) {
          const deep = Math.max(...shapes.flatMap((one) => product.map((other) => into(one, other))));
          if (deep > 1) found.push(`${place} ${el.dataset.projectCard ?? el.getAttribute("href")}: ${what} is ${Math.round(deep)} px on the product`);
        }
    }
  return found;
};

test.describe("standing still", () => {
  test.use({ reducedMotion: "reduce" });

  for (const lang of LANGS)
    test(`the names fit everywhere: ${lang}`, async ({ page, context, baseURL }) => {
      const { look } = await gather({ page, context, baseURL, lang });
      const wrong = [];
      for (const size of SIZES) wrong.push(...(await look(PLACES, size)));
      expect(wrong).toEqual([]);
    });

  test("each name knows how wide it is", async ({ page, context, baseURL }) => {
    const { inside, look } = await gather({ page, context, baseURL, lang: "es" });
    // As large as they get: Linux rounds each letter to whole pixels, which on a small one is a lot.
    await look([], [1920, 1080]);
    const names = await inside.evaluate(() =>
      [...document.querySelectorAll(".case-hero .project-name:not([data-told])")].map((name) => {
        const words = [...name.querySelectorAll("[data-word]")];
        const ems = words.map((word) => word.getBoundingClientRect().width / parseFloat(getComputedStyle(word).fontSize));
        return { name: name.textContent, said: Number(name.style.getPropertyValue("--wide")), is: Math.max(...ems) };
      }),
    );
    expect(names).toHaveLength(10);
    // `wide` in data/showcase.ts. Less and the name comes out of its place, more and it is smaller than it could be.
    const wrong = names.filter(({ said, is }) => Math.abs(is / said - 1) > 0.015);
    expect(wrong.map(({ name, said, is }) => `${name} is ${is.toFixed(2)} em wide, not ${said}`)).toEqual([]);
  });
});

for (const lang of ["es", "ar"])
  for (const size of SIZES.filter(([width]) => MOVING.includes(width)))
    test(`the names fit while the products move: ${lang}, ${size[0]} px`, async ({ page, context, baseURL }) => {
      const { inside, look } = await gather({ page, context, baseURL, lang, motion: "on" });
      const wrong = await look([COVER], size);
      // The product of a card turns with the reel, and towards the mouse.
      for (let i = 0; i < 7; i++)
        for (const lean of size[0] < 900 ? [0] : [0, -1, 1]) {
          await inside.evaluate(
            ([n, to]) => {
              document.querySelector(".current")?.classList.remove("current");
              const card = document.querySelectorAll(".project-card")[n];
              card.classList.add("current");
              card.scrollIntoView({ inline: "start", block: "center", behavior: "instant" });
              for (const way of ["--tx", "--ty"]) card.querySelector(".stage").style.setProperty(way, to);
            },
            [i, lean],
          );
          wrong.push(...(await look([{ ...CARD, home: ".current" }], size)));
        }
      expect(wrong).toEqual([]);
    });
