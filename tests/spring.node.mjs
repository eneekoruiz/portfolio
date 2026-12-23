import { test } from "node:test";
import assert from "node:assert/strict";
import { SpringValue } from "../app/lib/spring.ts";

/** The spring behind the camera, the hourglass and the cursor. */

test("a change of mind keeps the momentum, and it comes to rest", () => {
  const spring = new SpringValue();
  spring.target = 1;
  for (let i = 0; i < 8; i++) spring.step(1 / 60);
  const { value, velocity } = spring;
  assert.ok(velocity > 0);
  spring.target = 0;
  assert.deepEqual([spring.value, spring.velocity], [value, velocity]);
  for (let i = 0; i < 180; i++) spring.step(1 / 60);
  assert.deepEqual([spring.value, spring.velocity], [0, 0]);
});

test("it moves the same at 30, 60 and 144 frames per second", () => {
  const values = [30, 60, 144].map((fps) => {
    const spring = new SpringValue();
    spring.target = 1;
    for (let i = 0; i < fps / 2; i++) spring.step(1 / fps);
    return spring.value;
  });
  assert.ok(Math.max(...values) - Math.min(...values) < 0.01);
});

test("a frame that arrives late neither throws it out nor leaves it behind", () => {
  const spring = new SpringValue(0, 280, 32);
  for (let i = 0; i < 60; i++) {
    spring.target = i % 2 ? 0 : 600;
    spring.step(i % 7 === 0 ? 2 : 1 / 60);
    assert.ok(spring.value >= -10 && spring.value <= 650);
  }
  // Under, over and critically damped.
  for (const damping of [6, 20, 30]) {
    const late = new SpringValue(0, 100, damping);
    const smooth = new SpringValue(0, 100, damping);
    late.target = smooth.target = 600;
    late.step(0.4);
    for (let i = 0; i < 24; i++) smooth.step(1 / 60);
    assert.ok(Math.abs(late.value - smooth.value) < 0.0001);
    assert.ok(Math.abs(late.velocity - smooth.velocity) < 0.0001);
  }
});
