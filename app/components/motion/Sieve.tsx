"use client";

import { useEffect, useRef } from "react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";

interface Grain {
  x: number;
  y: number;
  speed: number;
  size: number;
  /** The mesh that stops it, or none. */
  caught: number;
  /** Seconds it has been lying on that mesh. */
  rest: number;
}

const GRAINS = 150;
/** One in so many is not sand, and some mesh keeps it. */
const STONES = 9;
const REST_S = 2.6;

/**
 * Sand falling through the meshes of a list: each item of `list` is a check,
 * its line is a mesh, and what should not pass stays on it.
 */
export function Sieve({ meshes }: { meshes: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const grains: Grain[] = [];
    const lineY = (mesh: number) => ((mesh + 1) / (meshes + 0.5)) * height;

    const drop = (i: number, y: number): Grain => {
      const stone = i % STONES === 0;
      return {
        x: width * (0.5 + (Math.random() + Math.random() - 1) * 0.46),
        y,
        speed: 0.75 + Math.random() * 0.5,
        size: stone ? 2.6 + Math.random() * 2 : 0.7 + Math.random() * 1.1,
        caught: stone ? (i / STONES) % meshes : -1,
        rest: 0,
      };
    };

    const step = (seconds: number) => {
      grains.forEach((grain, i) => {
        const stop = grain.caught < 0 ? height + 10 : lineY(grain.caught) - grain.size;
        if (grain.y < stop) {
          const before = grain.y;
          grain.y = Math.min(stop, grain.y + grain.speed * height * 0.34 * seconds);
          // Going through a mesh shakes it a little to one side.
          for (let mesh = 0; mesh < meshes; mesh++)
            if (before < lineY(mesh) && grain.y >= lineY(mesh)) grain.x += (Math.random() - 0.5) * 9;
        } else if (grain.caught < 0) grains[i] = drop(i, -10);
        else if ((grain.rest += seconds) > REST_S) grains[i] = drop(i, -10 - Math.random() * height * 0.4);
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgb(255 255 255 / .92)";
      for (const { x, y, size, caught } of grains)
        if (caught < 0) ctx.fillRect(x - size / 2, y - size / 2, size, size * 1.7);
      ctx.fillStyle = "#ffb03b";
      for (const { x, y, size, caught, rest } of grains) {
        if (caught < 0) continue;
        ctx.globalAlpha = Math.min(1, (REST_S - rest) * 2);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      step(Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
      grains.length = 0;
      for (let i = 0; i < GRAINS; i++) grains.push(drop(i, Math.random() * height));
      // The stones are already where they stay: a still picture tells it too.
      for (const grain of grains) if (grain.caught >= 0) grain.y = lineY(grain.caught) - grain.size;
      draw();
    });
    size.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || !motion) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, [meshes, motion]);

  return <canvas ref={ref} className="sieve" aria-hidden="true" />;
}
