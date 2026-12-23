/** Height of a phone's status bar, in the pixels of a page 390 wide. */
export const BAR = 47;

/**
 * A capture of a page, 390 wide, with the status bar of a phone on top of it,
 * on the colour the page starts with.
 */
export async function addStatusBar(browser, capture) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
  await page.setContent(`
    <style>
      * { margin: 0; box-sizing: border-box; }
      body { overflow: hidden; font: 600 16px Inter, system-ui, sans-serif; }
      header { position: relative; display: flex; height: ${BAR}px; align-items: center; justify-content: space-between; padding: 3px 26px 0 40px; }
      header::before { content: ""; position: absolute; top: 9px; left: 50%; width: 108px; height: 31px; border-radius: 16px; background: #000; translate: -50%; }
      svg { height: 13px; fill: currentColor; }
      img { display: block; width: 390px; }
    </style>
    <header>
      9:41
      <svg viewBox="0 0 74 13">
        <path d="M0 9.2h3.2V13H0zM5 6.6h3.2V13H5zM10 3.6h3.2V13H10zM15 .4h3.2V13H15z" />
        <path d="M32.5 2.6c2.6 0 5 1 6.8 2.7l1.4-1.5a12 12 0 0 0-16.4 0l1.4 1.5a9.9 9.9 0 0 1 6.8-2.7zm0 4.1c1.5 0 2.9.6 3.9 1.5l1.5-1.5a7.8 7.8 0 0 0-10.8 0l1.5 1.5a5.7 5.7 0 0 1 3.9-1.5zm2.5 3a3.6 3.6 0 0 0-5 0l2.5 2.6z" />
        <rect x="46.6" y=".6" width="23" height="11.8" rx="3.6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.1" />
        <rect x="48.4" y="2.4" width="19.4" height="8.2" rx="2.2" />
        <path d="M71.2 4.5c.9.3 1.5 1.1 1.5 2s-.6 1.7-1.5 2z" opacity=".5" />
      </svg>
    </header>
    <img src="data:image/png;base64,${capture.toString("base64")}">
  `);
  await page.evaluate(async () => {
    const image = document.querySelector("img");
    await image.decode();
    const canvas = document.createElement("canvas");
    const paint = canvas.getContext("2d");
    paint.drawImage(image, 0, 0);
    const [r, g, b] = paint.getImageData(4, 2, 1, 1).data;
    document.body.style.background = `rgb(${r} ${g} ${b})`;
    document.body.style.color = r * 0.3 + g * 0.6 + b * 0.1 > 140 ? "#111" : "#fff";
  });
  const framed = await page.screenshot({ type: "jpeg", quality: 88 });
  await page.close();
  return framed;
}
