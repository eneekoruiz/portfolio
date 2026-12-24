"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { onFirstSight } from "../lib/first-sight";
import { SpringValue } from "../lib/spring";

/** Seconds each name stays in front, and seconds to bring the next one. */
const HOLD = 1.7;
const STEP = 1.15;
const DRAG = 0.011;

/**
 * Turns a ring of names. Where each one stands is worked out by the styles
 * (.skill-ring) from --spin, an angle; --open, how far the camera has pulled
 * back; and --bank, how much the ring leans as it turns.
 *
 * The first time it is seen the camera starts among the names and pulls back
 * while they slow down. From then on they come to the front one at a time,
 * and between turns nothing runs. Drag it, throw it or use ← →: it always stops with a name in front.
 */
export function useOrbit(ringRef: RefObject<HTMLElement | null>, on: boolean, running: boolean) {
  const live = useRef(running);
  const wake = useRef(() => {});
  useEffect(() => {
    live.current = running;
    wake.current();
  }, [running]);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !on) return;
    const slice = (Math.PI * 2) / ring.children.length;
    const nearest = (at: number) => Math.round(at / slice) * slice;
    const pose = { spin: 0, open: 1 };
    const hand = new SpringValue(0, 90, 17);
    let last = 0;
    let bank = 0;
    let seen = false;
    let focused = false;
    let following = false;
    let auto: gsap.core.Animation | null = null;
    let drag: { id: number; x: number; from: number; speed: number; at: number } | null = null;

    const paint = () => {
      const speed = pose.spin - last;
      last = pose.spin;
      bank += (Math.max(-0.42, Math.min(0.42, speed * 5)) - bank) * 0.14;
      ring.style.setProperty("--spin", `${pose.spin.toFixed(4)}rad`);
      ring.style.setProperty("--bank", bank.toFixed(3));
    };
    const rest = () => {
      bank = 0;
      paint();
      ring.removeAttribute("data-turning");
      queue();
    };
    /** The next name to the front, a while from now. */
    const queue = () => {
      auto?.kill();
      auto = null;
      if (!seen || !live.current || focused || following) return;
      auto = gsap.to(pose, {
        spin: nearest(pose.spin) - slice,
        duration: STEP,
        // Each card at its own pace, so they never turn all at once.
        delay: HOLD + Math.random() * 1.4,
        ease: "power3.inOut",
        onStart: () => void ring.toggleAttribute("data-turning", true),
        onUpdate: paint,
        onComplete: rest,
      });
    };
    /** Follows the hand, until it lets go and everything is still. */
    const follow = (_time: number, delta: number) => {
      pose.spin = hand.step(Math.min(0.05, delta / 1000));
      paint();
      if (drag || !hand.settled) return;
      release();
      rest();
    };
    const release = () => {
      following = false;
      gsap.ticker.remove(follow);
    };
    const take = () => {
      auto?.kill();
      auto = null;
      opened();
      if (following) return;
      following = true;
      hand.snap(pose.spin);
      ring.toggleAttribute("data-turning", true);
      gsap.ticker.add(follow);
    };

    // The camera starts among the names, and pulls back when they are seen.
    ring.style.setProperty("--open", "0");
    const opened = () => {
      pose.open = 1;
      ring.style.removeProperty("--open");
    };
    // As soon as it peeks in: by the time the reader gets there it is arriving.
    const stopSight = onFirstSight(ring, 1, () => {
      // One turn at a time: the ring may have been taken, or be about to turn, before this.
      if (!live.current || focused || following) return opened();
      auto?.kill();
      pose.open = 0;
      pose.spin = last = slice * Math.ceil(2.6 / slice);
      ring.toggleAttribute("data-turning", true);
      auto = gsap.to(pose, {
        spin: 0,
        open: 1,
        duration: 1.8,
        ease: "power3.out",
        onUpdate: () => {
          ring.style.setProperty("--open", pose.open.toFixed(3));
          paint();
        },
        onComplete: () => {
          opened();
          rest();
        },
      });
    });

    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !live.current) return;
      take();
      drag = { id: event.pointerId, x: event.clientX, from: hand.target, speed: 0, at: event.timeStamp };
      ring.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      // Dragged to the right, the name in front goes to the right.
      const target = drag.from + (event.clientX - drag.x) * DRAG;
      const seconds = (event.timeStamp - drag.at) / 1000;
      if (seconds > 0) drag.speed = Math.max(-9, Math.min(9, (target - hand.target) / seconds));
      drag.at = event.timeStamp;
      hand.target = target;
    };
    const up = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      // Thrown, it goes on a little; held still before letting go, it doesn't.
      hand.target = nearest(hand.target + drag.speed * 0.3 * Math.exp(-(event.timeStamp - drag.at) / 90));
      drag = null;
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      take();
      hand.target = nearest(hand.target) + (event.key === "ArrowRight" ? slice : -slice);
    };
    const focus = () => {
      focused = true;
      // Nothing moves by itself while the keys are in charge.
      if (!following && pose.open === 1) take();
      hand.target = nearest(pose.spin);
    };
    const blur = () => {
      focused = false;
      if (!following) queue();
    };

    const sight = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (!following && pose.open === 1 && !ring.hasAttribute("data-turning")) queue();
    });
    sight.observe(ring);
    ring.addEventListener("pointerdown", down);
    ring.addEventListener("pointermove", move);
    ring.addEventListener("pointerup", up);
    ring.addEventListener("pointercancel", up);
    ring.addEventListener("keydown", key);
    ring.addEventListener("focus", focus);
    ring.addEventListener("blur", blur);
    // Movement switched off or on by the reader.
    wake.current = () => {
      if (live.current) return queue();
      auto?.kill();
      release();
      drag = null;
      opened();
      pose.spin = nearest(pose.spin);
      rest();
    };
    return () => {
      wake.current = () => {};
      stopSight();
      sight.disconnect();
      auto?.kill();
      release();
      ring.removeEventListener("pointerdown", down);
      ring.removeEventListener("pointermove", move);
      ring.removeEventListener("pointerup", up);
      ring.removeEventListener("pointercancel", up);
      ring.removeEventListener("keydown", key);
      ring.removeEventListener("focus", focus);
      ring.removeEventListener("blur", blur);
      ring.removeAttribute("data-turning");
      for (const name of ["--spin", "--open", "--bank"]) ring.style.removeProperty(name);
    };
  }, [ringRef, on]);
}
