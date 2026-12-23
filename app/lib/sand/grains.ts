/**
 * The sand lab (/lab): thousands of grains that settle into a word written in
 * the serif of the titles. A finger or the cursor ploughs a furrow through
 * them, a tap sends rings across, and the wind can carry them off.
 *
 * Canvas 2D and one typed array; grains are tiny squares in three tones, so a
 * frame is three changes of colour. Fewer of them on phones; with reduced
 * motion the word is drawn once and stays.
 */

/** x, y, vx, vy, homeX, homeY, tone, inWord */
const STRIDE = 8;

interface Ring {
  x: number;
  y: number;
  r: number;
  life: number;
}

export function grainsOn(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;

  const root = getComputedStyle(document.documentElement);
  const page = root.getPropertyValue("--page").trim() || "#f2efe8";
  const dark = document.documentElement.classList.contains("dark");
  // Three tones of sand: shadow, body, light. Darker on the light page,
  // lighter on the dark one, so the word reads in both themes.
  const tones = dark
    ? ["#8b8577", "#c9bfa8", "#efe6d2"]
    : ["#6f5f45", "#a8936a", "#d2c1a0"];

  const coarse = matchMedia("(pointer: coarse)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = !!window.__LITE;
  const total = lite ? 3000 : coarse ? 6800 : 9000;

  let W = 0;
  let H = 0;
  let dpr = 1;
  const grains = new Float32Array(total * STRIDE);
  const rings: Ring[] = [];
  let windOn = false;
  let currentWord = "Eneko";
  const pointer = { x: 0, y: 0, px: 0, py: 0, down: false, active: false };

  /** Pixels of the word, written in the title serif on a hidden canvas. */
  const sampleWord = (word: string) => {
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const o = off.getContext("2d");
    if (!o) return [] as number[];
    const text = word.trim() || " ";
    // As large as fits: 86% of the width, never taller than a third of
    // the screen.
    let size = H * 0.34;
    o.font = `italic 400 ${size}px "Instrument Serif", Georgia, serif`;
    const measured = o.measureText(text).width || 1;
    size = Math.min(size, (size * W * 0.86) / measured);
    o.font = `italic 400 ${size}px "Instrument Serif", Georgia, serif`;
    o.fillStyle = "#000";
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillText(text, W / 2, H * 0.46);
    const data = o.getImageData(0, 0, W, H).data;
    const step = Math.max(2, Math.round(2 * dpr));
    const points: number[] = [];
    for (let y = 0; y < H; y += step)
      for (let x = 0; x < W; x += step)
        if (data[(y * W + x) * 4 + 3] > 128) points.push(x, y);
    return points;
  };

  /** Give every grain a home: a point of the word, or the loose sand. */
  const write = (word: string) => {
    currentWord = word;
    const points = sampleWord(word);
    const slots = points.length / 2;
    // Shuffle the points so neighbouring grains do not all travel together.
    const order = Array.from({ length: slots }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const inWord = Math.min(total * 0.72, slots);
    for (let i = 0; i < total; i++) {
      const g = i * STRIDE;
      if (i < inWord) {
        const p = order[i % slots] * 2;
        grains[g + 4] = points[p] + (Math.random() - 0.5) * dpr;
        grains[g + 5] = points[p + 1] + (Math.random() - 0.5) * dpr;
        grains[g + 7] = 1;
      } else {
        // Loose sand: a low, rippled bed along the bottom of the screen.
        const x = Math.random() * W;
        const bed = H * (0.8 + 0.06 * Math.sin(x / (W * 0.08)) + Math.random() * 0.16);
        grains[g + 4] = x;
        grains[g + 5] = Math.min(H - 2, bed);
        grains[g + 7] = 0;
      }
    }
    if (reduced) settle();
  };

  const settle = () => {
    for (let i = 0; i < total; i++) {
      const g = i * STRIDE;
      grains[g] = grains[g + 4];
      grains[g + 1] = grains[g + 5];
      grains[g + 2] = grains[g + 3] = 0;
    }
    draw();
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, coarse ? 2 : 1.5);
    W = Math.round(canvas.clientWidth * dpr);
    H = Math.round(canvas.clientHeight * dpr);
    canvas.width = W;
    canvas.height = H;
    write(currentWord);
  };

  // Start every grain scattered over the bed, so the first thing seen is
  // the sand gathering into the word.
  const scatter = () => {
    for (let i = 0; i < total; i++) {
      const g = i * STRIDE;
      grains[g] = Math.random() * W;
      grains[g + 1] = H * (0.75 + Math.random() * 0.25);
      grains[g + 6] = Math.floor(Math.random() * 3);
    }
  };

  const draw = () => {
    ctx.fillStyle = page;
    ctx.fillRect(0, 0, W, H);
    const size = Math.max(1.2, 1.25 * dpr);
    for (let tone = 0; tone < 3; tone++) {
      ctx.fillStyle = tones[tone];
      for (let i = 0; i < total; i++) {
        const g = i * STRIDE;
        if (grains[g + 6] !== tone) continue;
        ctx.fillRect(grains[g], grains[g + 1], size, size);
      }
    }
    // The rings themselves, faint, as they cross the sand.
    ctx.lineWidth = 1.2 * dpr;
    for (const ring of rings) {
      ctx.strokeStyle = `rgba(${dark ? "239,230,210" : "111,95,69"},${(ring.life * 0.35).toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, ring.r, ring.r * 0.62, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  let time = 0;
  const step = (dt: number) => {
    time += dt;
    const k = 0.018; // pull home
    const damp = 0.86;
    const reach = (coarse ? 70 : 90) * dpr;
    const reach2 = reach * reach;
    const dragX = pointer.x - pointer.px;
    const dragY = pointer.y - pointer.py;
    for (const ring of rings) {
      ring.r += 6.5 * dpr * dt * 60;
      ring.life -= 0.012 * dt * 60;
    }
    for (let r = rings.length - 1; r >= 0; r--) if (rings[r].life <= 0) rings.splice(r, 1);

    for (let i = 0; i < total; i++) {
      const g = i * STRIDE;
      let x = grains[g];
      let y = grains[g + 1];
      let vx = grains[g + 2];
      let vy = grains[g + 3];

      if (windOn) {
        // A gust that lifts the grains off to the right in waves; the word
        // loosens but its grains keep a weak pull home, so it comes back.
        const gust = 0.5 + 0.5 * Math.sin(time * 1.3 + y / (90 * dpr));
        vx += (0.35 + gust * 0.9) * dpr;
        vy += Math.sin(time * 2.1 + x / (60 * dpr)) * 0.25 * dpr;
        vx += (grains[g + 4] - x) * k * 0.08;
        vy += (grains[g + 5] - y) * k * 0.08;
      } else {
        vx += (grains[g + 4] - x) * k;
        vy += (grains[g + 5] - y) * k;
      }

      if (pointer.active) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach2) {
          // Ploughing: grains are pushed out of the furrow and dragged a
          // little along with the stroke.
          const d = Math.sqrt(d2) + 0.01;
          const f = (1 - d / reach) * (pointer.down || !coarse ? 2.2 : 0);
          vx += (dx / d) * f * dpr + dragX * 0.05 * f;
          vy += (dy / d) * f * dpr + dragY * 0.05 * f;
        }
      }

      for (const ring of rings) {
        // The wavefront pushes grains outward as it passes.
        const dx = x - ring.x;
        const dy = (y - ring.y) / 0.62;
        const d = Math.sqrt(dx * dx + dy * dy) + 0.01;
        const gap = Math.abs(d - ring.r);
        if (gap < 14 * dpr) {
          const f = (1 - gap / (14 * dpr)) * ring.life * 1.6 * dpr;
          vx += (dx / d) * f;
          vy += (dy / d) * f * 0.62;
        }
      }

      vx *= damp;
      vy *= damp;
      x += vx;
      y += vy;
      // Wind carries grains off the right edge: they come back from the left.
      if (x > W + 4) x -= W + 8;
      else if (x < -4) x += W + 8;
      if (y > H) y = H - 1;
      grains[g] = x;
      grains[g + 1] = y;
      grains[g + 2] = vx;
      grains[g + 3] = vy;
    }
    pointer.px = pointer.x;
    pointer.py = pointer.y;
  };

  let raf = 0;
  let last = 0;
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 1 / 60);
    last = t;
    step(dt);
    draw();
  };
  const run = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!reduced && document.visibilityState === "visible")
      raf = requestAnimationFrame(frame);
  };

  const toCanvas = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) * dpr;
    pointer.y = (event.clientY - rect.top) * dpr;
  };
  const onDown = (event: PointerEvent) => {
    toCanvas(event);
    pointer.px = pointer.x;
    pointer.py = pointer.y;
    pointer.down = pointer.active = true;
    rings.push({ x: pointer.x, y: pointer.y, r: 4 * dpr, life: 1 });
    if (rings.length > 6) rings.shift();
    canvas.setPointerCapture?.(event.pointerId);
    if (reduced) settle();
  };
  const onMove = (event: PointerEvent) => {
    toCanvas(event);
    pointer.active = event.pointerType === "mouse" || pointer.down;
  };
  const onUp = () => {
    pointer.down = false;
    if (coarse) pointer.active = false;
  };
  const onLeave = () => {
    pointer.active = pointer.down = false;
  };

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onLeave);
  canvas.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", run);
  const observer = new ResizeObserver(() => {
    resize();
    if (reduced) settle();
  });

  // The word is written in the title face: wait for it, then pour the sand.
  let cancelled = false;
  const start = () => {
    if (cancelled) return;
    resize();
    if (reduced) settle();
    else scatter();
    observer.observe(canvas);
    run();
  };
  const fonts = document.fonts;
  if (fonts?.load)
    fonts.load(`italic 400 64px "Instrument Serif"`).then(start, start);
  else start();

  return {
    write(word: string) {
      write(word);
      if (reduced) settle();
    },
    setWind(on: boolean) {
      windOn = on;
    },
    stop() {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onLeave);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", run);
    },
  };
}
