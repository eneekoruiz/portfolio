"use client";

import { useEffect, useRef, type RefObject } from "react";
import { drawGlyphs, measureName, offsetWithin } from "../../lib/name-glyphs";
import { isOverlayOpen } from "../../lib/body-scroll-lock";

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
 * no glints (a matte bed), and a calm zone behind the text so the type
 * always keeps its contrast.
 *
 * Name: the title is engraved in the bed (a small glyph texture) for the
 * intro, and the standing letters cast a soft shadow on it afterwards.
 *
 * Cost: renders on demand and sleeps when the sand is still, caps at 60 fps,
 * scales its resolution with the screen's pixel ratio and down when frames run
 * slow, recovers from a lost WebGL context and frees the GPU on unmount.
 */

const MAX_IMPACTS = 8;
const TRAIL = 40;
const LIFE_S = 6;
const TRAIL_LIFE_S = 3.4;
const TRAIL_STEP_PX = 12;
const AMBIENT_MS = 14_000;
const IDLE_BEFORE_AMBIENT_MS = 5_000;
const MIN_FRAME_MS = 1000 / 60 - 1;
const MIN_SCALE = 0.5;
/** Engraving texture resolution, relative to CSS pixels. */
const NAME_SCALE = 0.5;
const NAME_PAD = 24;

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
uniform float uStrength;
uniform float uGrain;
uniform vec4 uCalm;  // x, y, w, h (CSS px) of the title block
uniform sampler2D uName;
uniform vec4 uNameRect;  // x, y, w, h (CSS px) the name texture covers
uniform float uNameDepth;
uniform float uNameShadow; // 0–1: the standing letters' shadow on the bed
uniform vec2 uShadowOff;   // CSS px, away from the light

const float LIFE = ${LIFE_S.toFixed(1)};
const float TRAIL_LIFE = ${TRAIL_LIFE_S.toFixed(1)};
const float SPEED = 950.0;
const float DRAG = 1.15;
const float WIDTH = 22.0;
const float TAU = 6.2831853;
const vec2 K = vec2(0.0152, 0.0072); // main ripple wave vector (cycles per px)
const vec2 WIND = vec2(7.0, 2.6);    // drift, px per clock second
const float STOSS = 0.72;            // share of a ripple that faces the wind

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

// Real ripple fields fork: here and there a crest splits in two (an edge
// dislocation). Each cell of a coarse grid may hold a pair of opposite forks
// a little way apart along the crests, which slips a short extra crest in
// between them. Their phase jumps by exactly one period across the segment
// joining them, which fract() hides, and a window keeps every pair inside
// its own cell, so cells never meet at a seam. One atan per layer.
float forks(vec2 q, float cellPx, float seed) {
  vec2 cell = floor(q / cellPx);
  float h = hash(cell + seed);
  if (h < 0.3) return 0.0;
  vec2 c = (cell + 0.25 + 0.5 * vec2(hash(cell + seed + 3.1), hash(cell + seed + 8.7))) * cellPx;
  float tilt = (hash(cell + seed + 1.9) - 0.5) * 1.2;
  vec2 t = normalize(vec2(-K.y, K.x));
  t = t * cos(tilt) + vec2(-t.y, t.x) * sin(tilt);
  vec2 a = q - c + t * cellPx * (0.05 + 0.06 * hash(cell + seed + 5.3));
  vec2 b = q - c - t * cellPx * (0.05 + 0.06 * hash(cell + seed + 6.1));
  float turn = atan(a.x * b.y - a.y * b.x, dot(a, b)) / TAU;
  return (h < 0.65 ? turn : -turn)
       * (1.0 - smoothstep(cellPx * 0.13, cellPx * 0.25, length(q - c)));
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
  // Pointer trail: a continuous groove with a rim, built from segments between
  // consecutive points (consecutive in the ring buffer and close in time).
  // max() keeps overlapping segments from digging deeper where they cross.
  float groove = 0.0;
  float rim = 0.0;
  vec3 prev = vec3(0.0);
  for (int j = 0; j < ${TRAIL}; j++) {
    vec3 tr = uTrail[j];
    vec3 a = prev;
    prev = tr;
    float age = uTime - tr.z;
    if (tr.z <= 0.0 || age < 0.0 || age > TRAIL_LIFE) continue;
    // Segment from the previous point if it belongs to the same stroke.
    vec2 b = tr.xy;
    vec2 aa = (a.z > 0.0 && abs(tr.z - a.z) < 0.25) ? a.xy : b;
    vec2 ba = b - aa;
    float hseg = clamp(dot(p - aa, ba) / max(dot(ba, ba), 0.001), 0.0, 1.0);
    vec2 dv = p - aa - ba * hseg;
    float r = length(dv);
    float life = 1.0 - age / TRAIL_LIFE;
    life = life * life * (3.0 - 2.0 * life);
    float g = exp(-r * r / 800.0) * life;
    groove = max(groove, g);
    rim = max(rim, exp(-pow((r - 30.0) / 10.0, 2.0)) * life);
    disp += dv / max(r, 1.0) * g * 1.5;
  }
  rim *= 1.0 - groove;
  extra += rim * 0.55 - groove * 1.25;
  wave += rim * 0.25;

  // Engraved name: a trench in the shape of the letters with sloped walls
  // (blue: softened letters) and a lip of pushed-out sand around it (green:
  // a wide halo). One fetch; the disturbances bend it like the ripples.
  float nameIn = 0.0;
  if (uNameDepth > 0.001) {
    vec2 uv = (p - disp * 0.6 - uNameRect.xy) / uNameRect.zw;
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
      vec3 nt = texture2D(uName, uv).rgb;
      float n = nt.b;
      nameIn = n * uNameDepth;
      extra += (-n * 1.1 + max(nt.g - n, 0.0) * 0.45) * uNameDepth;
    }
  }

  // 2 · The bed, sampled through the displacement so it bends and bulges.
  // Wind ripples are not stripes: their heading and spacing drift, crests
  // break off and fork, some patches lie almost flat, and finer ripples cross
  // the main set. Broad dune swells underneath carry the large, soft light.
  vec2 q = p - disp + WIND * uClock;
  // A slow warp of the phase bends the crests and makes their spacing and
  // heading drift by about a fifth (rotating the wave vector itself would
  // swirl into wood grain far from the origin).
  float n1 = vnoise(q * 0.0019);
  float n2 = vnoise(q * 0.006 + 7.3);
  float phase0 = dot(q, K) + n1 * 1.7 + n2 * 0.45 + vnoise(q * 0.013 + 3.1) * 0.12;
  float phase = phase0 + forks(q, 560.0, 17.0) + forks(q + vec2(271.0, 133.0), 640.0, 41.0);
  // Each crest fades in and out along its length at its own places, so some
  // end, some fork into the next; whole patches lie almost flat.
  float along = dot(q, vec2(-K.y, K.x)) / length(K);
  float amp = smoothstep(0.06, 0.42, vnoise(vec2(phase0, along * 0.0035)))
            * (0.55 + 0.45 * smoothstep(0.15, 0.7, vnoise(q * 0.0026 + 11.0)));
  // Depth of field: crisp across the band where the name sits, softer
  // towards the top and bottom of the frame, like a macro lens.
  float blurK = smoothstep(0.16, 0.55, abs(p.y / uRes.y - 0.47));
  // The profile of a real ripple: a long, gentle windward face, a short
  // steep lee face in shadow and a crisp crest between them; the troughs are
  // rounded. The crest is softened over about a pixel (more out of focus) so
  // it never aliases. The phase gradient comes from screen derivatives (the
  // phase is smooth), so the light follows the crests where they curve.
  float rip = 0.6 * amp * (1.0 - 0.45 * blurK);
  float f = fract(phase);
  // Screen derivatives of the phase, unwrapped across the forks' cuts.
  vec2 dP = vec2(dFdx(phase), dFdy(phase));
  dP -= floor(dP + 0.5);
  float crestSoft = clamp((abs(dP.x) + abs(dP.y)) * 1.5 + blurK * 0.08, 0.004, 0.2);
  float tri = min(f / STOSS, (1.0 - f) / (1.0 - STOSS));
  float dTri = mix(1.0 / STOSS, -1.0 / (1.0 - STOSS),
                   smoothstep(STOSS - crestSoft, STOSS + crestSoft, f));
  float bed = (pow(tri, 1.6) - 0.5) * rip;
  vec2 gPhase = vec2(dP.x, -dP.y) * uDpr;
  // The very top of each crest catches the sun: a hairline of light.
  float crestLine = exp(-pow((f - STOSS + 0.015) / max(crestSoft * 1.4, 0.012), 2.0)) * amp
                  * (1.0 - 0.7 * blurK);
  vec2 bedSlope = gPhase * dTri * 1.6 * pow(max(tri, 1e-4), 0.6) * rip;
  vec2 K2 = vec2(0.0105, -0.0125);
  float th2 = TAU * (dot(q, K2) + n2 * 1.3);
  float rip2 = 0.045 * (1.0 - 0.6 * amp) * (1.0 - 0.7 * blurK);
  bed += sin(th2) * rip2;
  bedSlope += TAU * K2 * cos(th2) * rip2;
  vec2 qd = p - disp * 0.3;
  float dune = (vnoise(qd * 0.0011) - 0.5) * 22.0 + (vnoise(qd * 0.0029 + 5.0) - 0.5) * 5.0;

  // Ripples use their exact slope; the broad swells and the soft
  // disturbances are smooth enough for screen derivatives.
  vec2 slope = bedSlope
             + vec2(dFdx(dune), -dFdy(dune)) * uDpr
             + vec2(dFdx(extra), -dFdy(extra)) * uDpr * 2.6;
  float h = bed + (rough - 0.5) * 0.08 + extra;
  vec3 n = normalize(vec3(-slope * 5.5, 1.0));
  vec3 L = normalize(vec3(-0.6, -0.55, 0.45)); // grazing, from the top left
  float diff = dot(n, L) - L.z;
  float ao = smoothstep(-0.3, 0.18, h);

  // Calm zone: less relief and grain behind the title so it reads first.
  vec2 outside = max(max(uCalm.xy - p, p - uCalm.xy - uCalm.zw), 0.0);
  float calm = 1.0 - 0.5 * (1.0 - smoothstep(0.0, 90.0, length(outside))) * step(1.0, uCalm.z);
  // The engraving keeps its relief even inside the calm zone.
  calm = max(calm, min(nameIn * 3.0, 1.0));

  // Grains: one per render pixel at most, so they never shimmer when scaled.
  float cellScale = min(uDpr, 1.0);
  vec2 cell = floor(p * cellScale);
  float g1 = hash(cell);
  // Out of focus, single grains melt into a soft mottle.
  float mottle = vnoise(p * 0.45) - 0.5;
  float grain = mix((g1 - 0.5) * 0.7 + mottle * 0.45, mottle * 0.6, blurK);
  float dark = step(0.94, hash(cell + 5.7)) * 0.5 * (1.0 - blurK);
  // Not every grain is the same mineral: a little warmth or coolness each.
  float tint = (hash(cell + 9.4) - 0.5) * (1.0 - blurK);
  // Fade the bed into the flat page colour before the next section.
  float edge = smoothstep(uRes.y, uRes.y * 0.78, p.y);
  float k = edge * calm;
  vec3 col = uBase;
  col += uLit * max(diff, 0.0) * uStrength * k;
  col -= uShade * max(-diff, 0.0) * uStrength * 1.2 * k;
  col -= uShade * (1.0 - ao) * uStrength * 0.35 * k;
  col += uLit * (grain - dark) * uGrain * k;
  col += uLit * crestLine * uStrength * 0.3 * k;
  col += (uLit - uShade) * tint * uGrain * 0.4 * k;
  // Drawn strokes read on their own, not only through the light: disturbed
  // sand in the groove is darker and cooler, the heaped rim catches light.
  col -= uShade * groove * 0.09 * edge;
  col += uLit * rim * 0.035 * edge;
  // Damp sand at the bottom of the letters is a shade darker.
  col -= uShade * nameIn * 0.05 * edge;
  // The standing letters cast a soft, cool shadow away from the light. It
  // falls across the ripples, so it reads darker on the faces turned to the
  // light and bends with the bed.
  if (uNameShadow > 0.001) {
    vec2 uvS = (p - disp * 0.4 - uShadowOff - uNameRect.xy) / uNameRect.zw;
    if (uvS.x > 0.0 && uvS.y > 0.0 && uvS.x < 1.0 && uvS.y < 1.0) {
      float sh = texture2D(uName, uvS).g * uNameShadow;
      sh *= 0.75 + 0.25 * clamp(0.5 + diff * 6.0, 0.0, 1.0);
      col = mix(col, col * vec3(0.8, 0.83, 0.9), sh * edge);
    }
  }
  // Dither against banding in the soft gradients.
  col += (hash(px + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

type RGB = readonly [number, number, number];

/** Separable box blur with zero outside the edges; three passes approach a
 *  Gaussian. Runs once per layout on a small texture. */
function blur(src: Float32Array, w: number, h: number, r: number, passes = 3) {
  // Each pass: rows from a into b, then columns from b back into a.
  const a = src.slice();
  const b = new Float32Array(w * h);
  const norm = 1 / (2 * r + 1);
  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let acc = 0;
      for (let x = 0; x <= r && x < w; x++) acc += a[row + x];
      for (let x = 0; x < w; x++) {
        b[row + x] = acc * norm;
        if (x + r + 1 < w) acc += a[row + x + r + 1];
        if (x - r >= 0) acc -= a[row + x - r];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = 0; y <= r && y < h; y++) acc += b[y * w + x];
      for (let y = 0; y < h; y++) {
        a[y * w + x] = acc * norm;
        if (y + r + 1 < h) acc += b[(y + r + 1) * w + x];
        if (y - r >= 0) acc -= b[(y - r) * w + x];
      }
    }
  }
  return a;
}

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
  "uShade", "uStrength", "uGrain", "uCalm", "uName",
  "uNameRect", "uNameDepth", "uNameShadow", "uShadowOff",
] as const;
type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

interface Resources {
  program: WebGLProgram;
  shaders: WebGLShader[];
  buffer: WebGLBuffer | null;
  texture: WebGLTexture | null;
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
  // Name engraving: empty until the fonts are ready and the title measured.
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.uniform1i(u.uName, 0);
  return { program, shaders: [vs, fs], buffer, texture, u };
}

function disposeResources(gl: WebGLRenderingContext, res: Resources | null) {
  if (!res || gl.isContextLost()) return;
  gl.deleteBuffer(res.buffer);
  gl.deleteTexture(res.texture);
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
  // Motion turns off and on during the page's life (the overture locks the
  // scroll, which pauses motion site-wide). Read it live instead of rebuilding
  // the GL context: a rebuild means a shader compile, and it used to land
  // exactly when the hero shot starts.
  const enabledRef = useRef(enabled);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    enabledRef.current = enabled;
    wakeRef.current();
  }, [enabled]);

  useEffect(() => {
    // Under an open menu or dialog the sand can't be seen: stop drawing.
    const isOn = () => enabledRef.current && !isOverlayOpen();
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
    // Compiling the shader is the most expensive thing the page does on
    // load (hundreds of ms on weak GPUs). Doing it inside this effect used
    // to block hydration, so it waits for the first idle moment instead; the
    // overture covers the hero meanwhile. The canvas stays invisible until it
    // has drawn once, so no black frame shows through.
    let res: Resources | null = null;
    canvas.style.opacity = "0";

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
    // A software rasteriser (no GPU: SwiftShader, llvmpipe, some VMs and the
    // machines that score PageSpeed) pays for every pixel on the CPU: it
    // gets a quarter of the pixels and no ambient ripples, only the ones the
    // visitor makes.
    const renderer = (() => {
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      return String(
        gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "",
      );
    })();
    const software = /swiftshader|llvmpipe|software|softpipe|basic render/i.test(renderer);
    // The name's sand changes read this to size their grain budget.
    document.documentElement.dataset.renderer = software ? "software" : "gpu";
    const maxScale = () =>
      software
        ? MIN_SCALE * 0.7
        : Math.max(MIN_SCALE, coarse ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.5) * 0.75);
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
    let calmOn = true;
    // Engraved name: depth eases towards its target in the frame loop.
    let nameDepth = 0;
    let nameTarget = 0;
    let nameSize = "";
    let fontPx = 0;
    // The letters' cast shadow: on by default, off while they are still
    // under the sand, faded out once the hero starts to scroll away.
    let shadow = 1;
    let shadowTarget = 1;
    let scrollFade = 1;
    let lastScroll = window.scrollY;
    // Light position from the pointer (0–1 in the stage), eased.
    let lightX = 0.5;
    let lightY = 0.4;
    let lightTX = 0.5;
    let lightTY = 0.4;
    const nameCanvas = document.createElement("canvas");

    const applyTheme = () => {
      if (!res) return;
      const { u } = res;
      const dark = document.documentElement.classList.contains("dark");
      gl.uniform3fv(u.uBase, readHex("--page", dark ? [0.04, 0.05, 0.06] : [0.95, 0.94, 0.91]));
      gl.uniform3fv(u.uLit, dark ? [0.74, 0.82, 1] : [0.95, 0.9, 0.78]);
      gl.uniform3fv(u.uShade, dark ? [0.42, 0.44, 0.5] : [0.8, 0.74, 0.55]);
      gl.uniform1f(u.uStrength, dark ? 0.11 : 0.125);
      gl.uniform1f(u.uGrain, dark ? 0.045 : 0.07);
    };

    // The calm zone hugs the ink, not the layout boxes: the letters of the
    // name and whatever is marked [data-sand-calm], so the sand around a
    // short title keeps its full relief.
    const measureCalm = () => {
      // Layout boxes (offsets), so the intro's 3D transforms never skew it.
      const boxes = stage.querySelectorAll<HTMLElement>(
        "[data-sand-name] [data-kinetic-char], [data-sand-calm]",
      );
      let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
      for (const el of boxes) {
        if (!el.offsetWidth) continue;
        const [x, y] = offsetWithin(el, stage);
        l = Math.min(l, x); t = Math.min(t, y);
        r = Math.max(r, x + el.offsetWidth); b = Math.max(b, y + el.offsetHeight);
      }
      if (r > l) calm = [l, t, r - l, b - t];
    };

    // Draws the title's letters into the engraving texture. Runs once the
    // web font is ready and again whenever the stage changes size.
    const buildName = () => {
      if (!res || lost) return;
      const title = stage.querySelector<HTMLElement>("[data-sand-name]");
      const layout = title && measureName(title, stage);
      const ctx = layout && nameCanvas.getContext("2d");
      if (!layout || !ctx) return;
      const b = layout.bounds;
      fontPx = layout.size;
      const x = b.x - NAME_PAD;
      const y = b.y - NAME_PAD;
      const w = b.w + NAME_PAD * 2;
      const h = b.h + NAME_PAD * 2;
      nameCanvas.width = Math.max(1, Math.ceil(w * NAME_SCALE));
      nameCanvas.height = Math.max(1, Math.ceil(h * NAME_SCALE));
      // Opaque black: the red channel is the letter coverage, with no
      // premultiplied-alpha surprises at the antialiased edges.
      const cw = nameCanvas.width;
      const ch = nameCanvas.height;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cw, ch);
      drawGlyphs(ctx, layout, x, y, NAME_SCALE);
      const image = ctx.getImageData(0, 0, cw, ch);
      const px = image.data;
      const sharp = new Float32Array(cw * ch);
      for (let i = 0; i < sharp.length; i++) sharp[i] = px[i * 4] / 255;
      // Blue: the letters softened by ~3 px, the trench with sloped walls.
      // Green: a wide halo, for the lip of sand pushed out around it.
      const soft = blur(sharp, cw, ch, Math.max(1, Math.round(3 * NAME_SCALE)));
      const wide = blur(sharp, cw, ch, Math.max(2, Math.round(10 * NAME_SCALE)));
      for (let i = 0; i < sharp.length; i++) {
        px[i * 4 + 1] = Math.min(255, wide[i] * 255);
        px[i * 4 + 2] = Math.min(255, soft[i] * 255);
      }
      const { u } = res;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, res.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform4f(u.uNameRect, x, y, w, h);
      // The canvas only fed the upload; drop its pixels.
      nameCanvas.width = nameCanvas.height = 1;
      wake();
    };

    const alive = (t: number) => {
      if (Math.abs(nameTarget - nameDepth) > 0.003) return true;
      if (Math.abs(shadowTarget - shadow) > 0.003) return true;
      if (Math.abs(lightTX - lightX) + Math.abs(lightTY - lightY) > 0.002) return true;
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
      const size = `${width}x${height}`;
      if (size !== nameSize) {
        nameSize = size;
        buildName();
      }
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
      // Very slow frames (no GPU, a weak phone) drop the resolution at once
      // instead of easing down over seconds of janky frames.
      if (frameEma > 45 && slowFrames > 4 && scale > MIN_SCALE * 0.7) {
        scale = Math.max(MIN_SCALE * 0.7, scale * 0.65);
        slowFrames = 0;
        resize();
      } else if (slowFrames > 45 && scale > MIN_SCALE) {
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
      const keepGoing = isOn() && visible && !document.hidden;
      // 60 fps cap: high refresh screens would otherwise double the work.
      if (animating && ts - lastFrameTs < MIN_FRAME_MS) {
        if (keepGoing) frame = requestAnimationFrame(draw);
        return;
      }
      const dt = animating ? ts - lastFrameTs : MIN_FRAME_MS;
      if (animating) adapt(dt);
      lastFrameTs = ts;
      clock += Math.min(dt, 50) / 1000;
      const ease = (rate: number) => 1 - Math.exp((-rate * Math.min(dt, 50)) / 1000);
      nameDepth += (nameTarget - nameDepth) * ease(3.2);
      if (!isOn() || Math.abs(nameTarget - nameDepth) < 0.003) nameDepth = nameTarget;
      shadow += (shadowTarget - shadow) * ease(3.2);
      if (!isOn() || Math.abs(shadowTarget - shadow) < 0.003) shadow = shadowTarget;
      lightX += (lightTX - lightX) * ease(7);
      lightY += (lightTY - lightY) * ease(7);

      const t = now();
      const { u } = res;
      gl.uniform1f(u.uTime, t);
      gl.uniform1f(u.uClock, clock);
      gl.uniform4fv(u.uImpacts, impacts);
      gl.uniform3fv(u.uTrail, trail);
      gl.uniform4f(u.uCalm, calm[0], calm[1], calmOn ? calm[2] : 0, calm[3]);
      gl.uniform1f(u.uNameDepth, nameDepth);
      // Same direction as the letters' extrusion (useHeroLight), so the
      // sides and the shadow agree: both fall away from the pointer.
      const depthX = (0.5 - lightX) * 2.4;
      const depthY = 0.6 + (0.4 - lightY) * 1.6;
      gl.uniform2f(u.uShadowOff, depthX * 0.08 * fontPx, depthY * 0.128 * fontPx);
      gl.uniform1f(u.uNameShadow, shadow * scrollFade);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      animating = keepGoing && alive(t);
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
      if (!isOn()) return;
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

    const addTrail = (clientX: number, clientY: number) => {
      if (!visible) return;
      const point = toStage(clientX, clientY);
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
    const onPointerMove = (e: PointerEvent) => {
      if (!isOn()) return;
      if (width > 0 && height > 0) {
        const rect = stage.getBoundingClientRect();
        lightTX = (e.clientX - rect.left) / rect.width;
        lightTY = (e.clientY - rect.top) / rect.height;
      }
      addTrail(e.clientX, e.clientY);
    };
    // Scrolling stirs a breeze across the bed and lifts the letters' shadow
    // as they leave with the camera.
    const onScroll = () => {
      const y = window.scrollY;
      const dy = Math.abs(y - lastScroll);
      lastScroll = y;
      scrollFade = Math.max(0, 1 - y / Math.max(1, height * 0.3));
      if (!visible || !isOn()) return;
      clock += Math.min(dy, 200) * 0.006;
      wake();
    };
    // The hero refits the name (line widths) after fonts load and on resize.
    const onGlyphs = () => {
      nameSize = "";
      resize();
    };
    const onName = (e: Event) => {
      const { depth, calm: keepCalm, instant } =
        (e as CustomEvent<{ depth?: number; calm?: boolean; instant?: boolean }>).detail ?? {};
      if (typeof depth === "number") nameTarget = Math.max(0, Math.min(1, depth));
      if (instant) nameDepth = nameTarget;
      const { shadow: castShadow } = (e as CustomEvent<{ shadow?: number }>).detail ?? {};
      if (typeof castShadow === "number") {
        shadowTarget = Math.max(0, Math.min(1, castShadow));
        if (instant) shadow = shadowTarget;
      }
      if (typeof keepCalm === "boolean") {
        calmOn = keepCalm;
        measureCalm();
      }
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
      nameSize = "";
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
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("tectonic-impact", onTectonic);
    window.addEventListener("sand-wake", onWake);
    window.addEventListener("sand-name", onName);
    window.addEventListener("sand-glyphs", onGlyphs);
    window.addEventListener("scroll", onScroll, { passive: true });
    let fontsPending = true;
    document.fonts?.ready.then(() => {
      if (!fontsPending) return;
      nameSize = "";
      resize();
    });
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("portfolio-overlay-changed", wake);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    const ambient = setInterval(() => {
      if (!isOn() || !visible || document.hidden) return;
      if (software || Date.now() - lastUserAction < IDLE_BEFORE_AMBIENT_MS) return;
      impact(width * (0.3 + Math.random() * 0.4), height * (0.35 + Math.random() * 0.3), 0.3);
    }, AMBIENT_MS);
    wakeRef.current = wake;

    let initTimer = 0;
    const init = () => {
      initTimer = 0;
      if (lost) return;
      res = createResources(gl);
      if (!res) {
        canvas.remove();
        return;
      }
      applyTheme();
      nameSize = "";
      resize();
      requestAnimationFrame(() => {
        canvas.style.transition = "opacity 400ms ease";
        canvas.style.opacity = "";
      });
    };
    const idle = "requestIdleCallback" in window;
    if (idle) initTimer = window.requestIdleCallback(init, { timeout: 900 });
    else initTimer = window.setTimeout(init, 120);

    return () => {
      if (initTimer) {
        if (idle) window.cancelIdleCallback(initTimer);
        else clearTimeout(initTimer);
      }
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
      window.removeEventListener("sand-name", onName);
      window.removeEventListener("sand-glyphs", onGlyphs);
      window.removeEventListener("scroll", onScroll);
      fontsPending = false;
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("portfolio-overlay-changed", wake);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      disposeResources(gl, res);
      res = null;
      // Hand the GPU memory back now instead of waiting for garbage collection.
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = canvas.height = 1;
      canvas.remove();
      wakeRef.current = () => {};
    };
  }, [stageRef]);

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
