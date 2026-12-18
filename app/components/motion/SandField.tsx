"use client";

import { useEffect, useRef, type RefObject } from "react";
import { sandCrack } from "../../lib/tectonic";

/**
 * SandField — the hero floor is a sand bed lit at a grazing angle.
 *
 * Physics: impacts are damped radial fronts that *push* the existing wind
 * ripples outward (the bed is sampled through a displacement field) instead of
 * only adding height. The pointer leaves a shallow groove with a raised rim
 * that heals in a few seconds, and the ripples drift with a slow wind while
 * anything is moving.
 *
 * Light: ripples have an analytic slope (smooth, no faceting from quad
 * derivatives), warm light and cool shadow, ambient occlusion in the troughs,
 * glints only on grains that face the light, and a calm zone behind the title
 * so the type always keeps its contrast.
 *
 * Cost: renders on demand and sleeps when the sand is still, caps at 60 fps,
 * scales its resolution with the screen's pixel ratio and down when frames run
 * slow, recovers from a lost WebGL context and frees the GPU on unmount.
 */

const MAX_IMPACTS = 8;
const TRAIL = 24;
const LIFE_S = 6;
const TRAIL_LIFE_S = 2.6;
const TRAIL_STEP_PX = 14;
const AMBIENT_MS = 14_000;
const IDLE_BEFORE_AMBIENT_MS = 5_000;
const MIN_FRAME_MS = 1000 / 60 - 1;
const MIN_SCALE = 0.5;

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uClock;
uniform vec4 uImpacts[${MAX_IMPACTS}];
uniform vec3 uTrail[${TRAIL}];
uniform vec3 uBase;
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uAccent;
uniform float uStrength;
uniform float uGrain;
uniform float uSpark;
uniform vec4 uCalm;  // x, y, w, h (CSS px) of the title block
uniform vec4 uCrack; // centre x, y (px), half length (px), open 0..1
uniform float uGlow;
uniform vec3 uEmber;

const float LIFE = ${LIFE_S.toFixed(1)};
const float TRAIL_LIFE = ${TRAIL_LIFE_S.toFixed(1)};
const float SPEED = 950.0;
const float DRAG = 1.15;
const float WIDTH = 22.0;
const float TAU = 6.2831853;
const vec2 K = vec2(0.016, 0.006);   // ripple wave vector (cycles per px)
const vec2 WIND = vec2(7.0, 2.6);    // drift, px per clock second
const float SKEW = 0.7;              // gentle windward back, steep lee face

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Distance-based breach in the sand. depth: 0 at the lip, 1 on the centreline.
float breach(vec2 p, out float lip, out float depth) {
  lip = 0.0;
  depth = 0.0;
  if (uCrack.w <= 0.001) return 0.0;
  vec2 q = p - uCrack.xy;
  float along = abs(q.x) / uCrack.z;
  float reach = 1.0 - smoothstep(uCrack.w * 1.1 - 0.12, uCrack.w * 1.1, along);
  if (reach <= 0.0) return 0.0;
  float centre = (vnoise(vec2(q.x * 0.016, 3.1)) - 0.5) * 54.0
               + (vnoise(vec2(q.x * 0.075, 7.7)) - 0.5) * 12.0;
  float width = uCrack.w * 24.0 * pow(max(0.0, 1.0 - along), 0.6) * reach
              + (vnoise(vec2(q.x * 0.22, 1.3)) - 0.5) * 3.0 * uCrack.w;
  float d = abs(q.y - centre);
  float inside = 1.0 - smoothstep(width - 1.0, width + 1.0, d);
  lip = exp(-pow((d - width - 7.0) / 7.0, 2.0)) * reach * uCrack.w;
  depth = clamp(1.0 - d / max(width, 0.001), 0.0, 1.0) * inside;
  return inside;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 p = vec2(px.x, uRes.y * uDpr - px.y) / uDpr;
  float rough = vnoise(p * 0.045);
  float jag = vnoise(p * 0.02) - 0.5;

  // 1 · Disturbances: extra height, and how far they shove the bed aside.
  float extra = 0.0;
  float wave = 0.0;
  vec2 disp = vec2(0.0);
  for (int i = 0; i < ${MAX_IMPACTS}; i++) {
    vec4 im = uImpacts[i];
    float t = uTime - im.z;
    if (im.w <= 0.0 || t < 0.0 || t > LIFE) continue;
    float k = im.w * (1.0 - smoothstep(LIFE - 1.5, LIFE, t));
    vec2 dv = p - im.xy;
    float r0 = length(dv);
    vec2 dir = dv / max(r0, 1.0);
    // Grains are not a fluid: the front is ragged, not a perfect circle.
    float r = r0 + jag * 26.0 * min(t, 1.0);
    float R = SPEED * (1.0 - exp(-DRAG * t)) / DRAG;
    float d = r - R;
    float front = exp(-d * d / (2.0 * WIDTH * WIDTH)) * exp(-1.4 * t) * (0.6 + rough * 0.8);
    // Ridges trail the front and travel with it, fading behind.
    float behind = max(R - r, 0.0);
    float ridges = (1.0 - smoothstep(R - 8.0, R + 8.0, r)) * sin(behind * 0.17)
                 * exp(-behind / 140.0) * exp(-r / 520.0) * 0.24 * exp(-0.6 * t);
    // Crater with a raised rim; it settles slowly.
    float crater = (exp(-pow((r0 - 34.0) / 14.0, 2.0)) * 0.7 - exp(-r0 * r0 / 700.0) * 1.1)
                 * exp(-0.3 * t);
    wave += front * k;
    extra += (front * 1.3 + ridges + crater) * k;
    disp += dir * front * k * 16.0;
  }
  // Pointer trail: a groove with a rim. max() keeps overlapping points from
  // digging deeper where they bunch up.
  float groove = 0.0;
  float rim = 0.0;
  for (int j = 0; j < ${TRAIL}; j++) {
    vec3 tr = uTrail[j];
    float age = uTime - tr.z;
    if (tr.z <= 0.0 || age < 0.0 || age > TRAIL_LIFE) continue;
    float life = 1.0 - age / TRAIL_LIFE;
    life = life * life * (3.0 - 2.0 * life);
    vec2 dv = p - tr.xy;
    float r = length(dv);
    float g = exp(-r * r / 512.0) * life;
    groove = max(groove, g);
    rim = max(rim, exp(-pow((r - 24.0) / 9.0, 2.0)) * life);
    disp += dv / max(r, 1.0) * g * 1.2;
  }
  rim *= 1.0 - groove;
  extra += rim * 0.35 - groove * 0.8;
  wave += rim * 0.25;

  // 2 · Wind ripples, sampled through the displacement so they bend and bulge.
  vec2 q = p - disp + WIND * uClock;
  float warp = vnoise(q * 0.0025) + vnoise(q * 0.011) * 0.25;
  float th = TAU * (dot(q, K) + warp * 3.0);
  float s = th + SKEW * sin(th);
  float bed = sin(s) * 0.25 + (rough - 0.5) * 0.12;
  vec2 bedSlope = TAU * K * cos(s) * (1.0 + SKEW * cos(th)) * 0.25;

  float lip;
  float depth;
  float inside = breach(p, lip, depth);
  extra += lip * (1.6 + rough);
  wave += lip * 0.7;

  // Smooth ripples use their exact slope; only the soft disturbances go
  // through screen derivatives.
  vec2 slope = bedSlope + vec2(dFdx(extra), -dFdy(extra)) * uDpr * 1.8;
  float h = bed + extra;
  vec3 n = normalize(vec3(-slope * 6.0, 1.0));
  vec3 L = normalize(vec3(-0.6, -0.55, 0.45)); // grazing, from the top left
  float diff = dot(n, L) - L.z;
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = max(pow(max(dot(n, H), 0.0), 48.0) - pow(H.z, 48.0), 0.0);
  float ao = smoothstep(-0.32, 0.2, h);

  // Calm zone: less relief and grain behind the title so it reads first.
  vec2 outside = max(max(uCalm.xy - p, p - uCalm.xy - uCalm.zw), 0.0);
  float calm = 1.0 - 0.5 * (1.0 - smoothstep(0.0, 90.0, length(outside))) * step(1.0, uCalm.z);

  // Grains: one per render pixel at most, so they never shimmer when scaled.
  float cellScale = min(uDpr, 1.0);
  vec2 cell = floor(p * cellScale);
  float g1 = hash(cell);
  float jig = hash(cell + floor(uTime * 20.0) * 7.31);
  g1 = mix(g1, jig, clamp(wave * 1.4, 0.0, 1.0));
  float grain = (g1 - 0.5) * 0.65 + (hash(floor(p * 0.5 * cellScale) + 17.0) - 0.5) * 0.35;
  float dark = step(0.93, hash(cell + 5.7)) * 0.6;
  float glint = smoothstep(0.985, 1.0, hash(cell + 3.1)) * (spec * 6.0 + max(diff, 0.0) * 0.6);

  // Fade the bed into the flat page colour before the next section.
  float edge = smoothstep(uRes.y, uRes.y * 0.78, p.y);
  float k = edge * calm;
  vec3 col = uBase;
  col += uLit * max(diff, 0.0) * uStrength * k;
  col -= uShade * max(-diff, 0.0) * uStrength * 1.2 * k;
  col -= uShade * (1.0 - ao) * uStrength * 0.35 * k;
  col += uLit * (grain - dark) * uGrain * k;
  col += uAccent * min(wave, 1.0) * 0.03 * edge;
  col += glint * uSpark * k;
  // Inside the breach: deep shadow, lit from below by ember light.
  vec3 abyss = mix(uBase * 0.12, uEmber * (0.35 + 0.65 * depth), uGlow * depth);
  col = mix(col, abyss, inside);
  col += uEmber * lip * uGlow * 0.18;
  // Dither against banding in the soft gradients.
  col += (hash(px + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

type RGB = readonly [number, number, number];

function readHex(name: string, fallback: RGB): RGB {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match) return fallback;
  const n = parseInt(match[1], 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("SandField shader:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const UNIFORMS = [
  "uRes", "uDpr", "uTime", "uClock", "uImpacts", "uTrail", "uBase", "uLit",
  "uShade", "uAccent", "uStrength", "uGrain", "uSpark", "uCalm", "uCrack",
  "uGlow", "uEmber",
] as const;
type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

interface Resources {
  program: WebGLProgram;
  shaders: WebGLShader[];
  buffer: WebGLBuffer | null;
  u: Uniforms;
}

function createResources(gl: WebGLRenderingContext): Resources | null {
  if (!gl.getExtension("OES_standard_derivatives")) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("SandField link:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  // One oversized triangle covers the viewport without a diagonal seam.
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const u = {} as Uniforms;
  for (const name of UNIFORMS) u[name] = gl.getUniformLocation(program, name);
  return { program, shaders: [vs, fs], buffer, u };
}

function disposeResources(gl: WebGLRenderingContext, res: Resources | null) {
  if (!res || gl.isContextLost()) return;
  gl.deleteBuffer(res.buffer);
  for (const shader of res.shaders) {
    gl.detachShader(res.program, shader);
    gl.deleteShader(shader);
  }
  gl.deleteProgram(res.program);
}

interface SandFieldProps {
  stageRef: RefObject<HTMLElement | null>;
  /** When false the sand renders one still frame and ignores input. */
  enabled: boolean;
}

export function SandField({ stageRef, enabled }: SandFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const stage = stageRef.current;
    if (!host || !stage) return;
    // A fresh canvas per mount: a context released on unmount can never be
    // handed back to the next mount (React remounts effects in development).
    const canvas = document.createElement("canvas");
    canvas.className = "pointer-events-none absolute inset-0 h-full w-full";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.remove();
      return;
    }
    let res = createResources(gl);
    if (!res) {
      canvas.remove();
      return;
    }

    // x, y (CSS px in the stage), start time (s), amplitude. Ring buffers.
    const impacts = new Float32Array(MAX_IMPACTS * 4);
    const trail = new Float32Array(TRAIL * 3);
    let nextImpact = 0;
    let nextTrail = 0;
    let lastTrailX = -1e4;
    let lastTrailY = -1e4;
    let lastTrailT = -1e4;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let lost = false;
    let lastUserAction = 0;
    const now = () => performance.now() / 1000;

    // Resolution: follows the pixel ratio, lower on touch devices, and steps
    // down if the GPU cannot keep up.
    const coarse = matchMedia("(pointer: coarse)").matches;
    const maxScale = () =>
      Math.max(MIN_SCALE, coarse ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.5) * 0.75);
    let scale = maxScale();
    let lastFrameTs = 0;
    let animating = false;
    let frameEma = MIN_FRAME_MS;
    let slowFrames = 0;
    let fastFrames = 0;

    // Wind clock: only advances while frames are drawn, so the bed never
    // jumps after a long sleep.
    let clock = 0;
    let calm = [0, 0, 0, 0];

    const applyTheme = () => {
      if (!res) return;
      const { u } = res;
      const dark = document.documentElement.classList.contains("dark");
      gl.uniform3fv(u.uBase, readHex("--page", dark ? [0.04, 0.05, 0.06] : [0.95, 0.94, 0.91]));
      gl.uniform3fv(u.uAccent, readHex("--brand", [0.12, 0.29, 1]));
      gl.uniform3fv(u.uLit, dark ? [0.8, 0.86, 1] : [0.95, 0.9, 0.78]);
      gl.uniform3fv(u.uShade, dark ? [0.55, 0.55, 0.45] : [0.8, 0.74, 0.55]);
      gl.uniform1f(u.uStrength, dark ? 0.085 : 0.11);
      gl.uniform1f(u.uGrain, dark ? 0.045 : 0.07);
      gl.uniform1f(u.uSpark, dark ? 0.24 : 0.09);
      gl.uniform3fv(u.uEmber, readHex("--ember", [1, 0.3, 0.1]));
    };

    const measureCalm = () => {
      const target = stage.querySelector<HTMLElement>("[data-sand-calm]");
      if (!target) return;
      const s = stage.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      calm = [r.left - s.left, r.top - s.top, r.width, r.height];
    };

    const alive = (t: number) => {
      for (let i = 0; i < MAX_IMPACTS; i++) {
        if (impacts[i * 4 + 3] > 0 && t - impacts[i * 4 + 2] < LIFE_S) return true;
      }
      return t - lastTrailT < TRAIL_LIFE_S;
    };

    const resize = () => {
      if (!res) return;
      width = stage.clientWidth;
      height = stage.clientHeight;
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(res.u.uRes, width, height);
      gl.uniform1f(res.u.uDpr, scale);
      measureCalm();
      wake();
    };

    const adapt = (dt: number) => {
      frameEma = frameEma * 0.9 + dt * 0.1;
      if (frameEma > 26) {
        slowFrames++;
        fastFrames = 0;
      } else if (frameEma < 18) {
        fastFrames++;
        slowFrames = 0;
      }
      if (slowFrames > 45 && scale > MIN_SCALE) {
        scale = Math.max(MIN_SCALE, scale - 0.15);
        slowFrames = 0;
        resize();
      } else if (fastFrames > 240 && scale < maxScale()) {
        scale = Math.min(maxScale(), scale + 0.05);
        fastFrames = 0;
        resize();
      }
    };

    const draw = (ts: number) => {
      frame = 0;
      if (lost || !res) return;
      const keepGoing = enabled && visible && !document.hidden;
      // 60 fps cap: high refresh screens would otherwise double the work.
      if (animating && ts - lastFrameTs < MIN_FRAME_MS) {
        if (keepGoing) frame = requestAnimationFrame(draw);
        return;
      }
      const dt = animating ? ts - lastFrameTs : MIN_FRAME_MS;
      if (animating) adapt(dt);
      lastFrameTs = ts;
      clock += Math.min(dt, 50) / 1000;

      const t = now();
      const { u } = res;
      gl.uniform1f(u.uTime, t);
      gl.uniform1f(u.uClock, clock);
      gl.uniform4fv(u.uImpacts, impacts);
      gl.uniform3fv(u.uTrail, trail);
      gl.uniform4f(u.uCalm, calm[0], calm[1], calm[2], calm[3]);
      gl.uniform4f(
        u.uCrack,
        sandCrack.x * width,
        sandCrack.y * height,
        sandCrack.length * width,
        sandCrack.open,
      );
      gl.uniform1f(u.uGlow, sandCrack.glow);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      animating = keepGoing && (alive(t) || sandCrack.open > 0.001);
      if (animating) frame = requestAnimationFrame(draw);
    };
    function wake() {
      if (!frame && !lost) frame = requestAnimationFrame(draw);
    }

    const toStage = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
      return [x, y] as const;
    };

    const impact = (x: number, y: number, amplitude: number) => {
      if (!enabled) return;
      const o = nextImpact * 4;
      impacts[o] = x;
      impacts[o + 1] = y;
      impacts[o + 2] = now();
      impacts[o + 3] = amplitude;
      nextImpact = (nextImpact + 1) % MAX_IMPACTS;
      wake();
    };
    const impactAtClient = (clientX: number, clientY: number, amplitude: number) => {
      const point = toStage(clientX, clientY);
      if (!point) return;
      lastUserAction = Date.now();
      impact(point[0], point[1], amplitude);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!visible) return;
      const point = toStage(e.clientX, e.clientY);
      if (!point) return;
      const [x, y] = point;
      if (Math.hypot(x - lastTrailX, y - lastTrailY) < TRAIL_STEP_PX) return;
      const t = now();
      const o = nextTrail * 3;
      trail[o] = lastTrailX = x;
      trail[o + 1] = lastTrailY = y;
      trail[o + 2] = lastTrailT = t;
      nextTrail = (nextTrail + 1) % TRAIL;
      lastUserAction = Date.now();
      wake();
    };
    const onPointerDown = (e: PointerEvent) => {
      // Links and buttons dispatch their own tectonic impact.
      if ((e.target as HTMLElement | null)?.closest("a, button")) return;
      impactAtClient(e.clientX, e.clientY, 1.3);
    };
    const onTectonic = (e: Event) => {
      const { x, y, intensity = 1 } =
        (e as CustomEvent<{ x?: number; y?: number; intensity?: number }>).detail ?? {};
      impactAtClient(x ?? innerWidth / 2, y ?? innerHeight / 2, intensity);
    };
    const onWake = () => {
      measureCalm();
      wake();
    };
    const onLost = (e: Event) => {
      e.preventDefault(); // allows the browser to restore the context
      lost = true;
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onRestored = () => {
      res = createResources(gl);
      if (!res) return;
      lost = false;
      applyTheme();
      resize();
    };

    // Pixel ratio changes (moving the window to another screen, zooming) do
    // not fire ResizeObserver; listen for the current ratio to stop matching.
    let dprQuery: MediaQueryList | null = null;
    const onDprChange = () => {
      dprQuery?.removeEventListener("change", onDprChange);
      dprQuery = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      dprQuery.addEventListener("change", onDprChange);
      scale = Math.min(scale, maxScale());
      resize();
    };

    applyTheme();
    onDprChange();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const themeObserver = new MutationObserver(() => {
      applyTheme();
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    visibilityObserver.observe(stage);
    if (enabled) {
      stage.addEventListener("pointerdown", onPointerDown);
      stage.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    window.addEventListener("tectonic-impact", onTectonic);
    window.addEventListener("sand-wake", onWake);
    document.addEventListener("visibilitychange", wake);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    let ambient: ReturnType<typeof setInterval> | undefined;
    if (enabled) {
      ambient = setInterval(() => {
        if (!visible || document.hidden) return;
        if (Date.now() - lastUserAction < IDLE_BEFORE_AMBIENT_MS) return;
        impact(width * (0.3 + Math.random() * 0.4), height * (0.35 + Math.random() * 0.3), 0.3);
      }, AMBIENT_MS);
    }

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(ambient);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      dprQuery?.removeEventListener("change", onDprChange);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("tectonic-impact", onTectonic);
      window.removeEventListener("sand-wake", onWake);
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      disposeResources(gl, res);
      res = null;
      // Hand the GPU memory back now instead of waiting for garbage collection.
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = canvas.height = 1;
      canvas.remove();
    };
  }, [stageRef, enabled]);

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
