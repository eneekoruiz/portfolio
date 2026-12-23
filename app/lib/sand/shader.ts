/**
 * The sand and the letters that stand on it, in one fragment shader.
 *
 * The bed — wind ripples with an analytic slope, broad dunes, grain, and the
 * disturbances that push it around: damped radial fronts (a tap, a letter
 * breaking the surface) and the groove a pointer leaves.
 *
 * The letters — real blocks, not a stack of shadows. Their outline comes as a
 * distance field (lib/sand/field), and every pixel walks its line of sight
 * down from the plane of the page, where the faces are (crisp DOM text), to
 * the bed: if it meets the outline on the way it is looking at a wall. Walls
 * are pressed sand, in beds, lit by the same low sun as the ripples; the
 * shadow is another walk, from the bed towards the sun. Each letter can stand
 * at its own height, so they can rise one by one, or give under a finger.
 *
 * The whole thing is drawn flat on the plane of the page as seen from uEye;
 * the stage (lib/sand/stage) then tilts that plane and the text together with
 * the same CSS matrix, and hands over the eye that matches it. That is what
 * keeps the faces and the walls glued from any angle.
 *
 * Without RELIEF (no GPU) there are no walls: the letters are text with a
 * soft shadow, and the shader is short enough for a CPU.
 */

export const MAX_IMPACTS = 8;
export const MAX_TRAIL = 40;
export const MAX_LETTERS = 40;
/** Seconds a front takes to die, and the pointer's groove to heal. */
export const LIFE_S = 6;
export const TRAIL_LIFE_S = 3.4;

export const VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const fragment = (relief: boolean) => `#version 300 es
${relief ? "#define RELIEF" : ""}
precision highp float;
precision highp int;
precision highp sampler2D;

uniform vec2 uRes;       // stage, CSS px
uniform float uDpr;      // canvas px per CSS px
uniform float uTime;
uniform float uTick;     // the same clock, wrapped: safe to feed to noise
uniform float uClock;    // the wind: only runs while frames are drawn
uniform vec2 uPan;       // how far the camera has flown over the bed
uniform vec4 uImpacts[${MAX_IMPACTS}]; // x, y, start, strength
uniform int uImpactN;
uniform vec3 uTrail[${MAX_TRAIL}];     // x, y, time
uniform int uTrailN;
uniform vec3 uBase;
uniform vec3 uLit;
uniform vec3 uShade;
uniform float uStrength;
uniform float uGrain;
uniform vec4 uCalm;      // x, y, w, h (CSS px): text that sits on the sand
uniform vec4 uFade;      // px over which the bed melts into the page: top, bottom, sides; w: 1 = into transparency
uniform float uGust;     // sand carried by the wind, 0–1

uniform sampler2D uField; // R distance to the outline, GB its normal, A letter
uniform vec4 uRect;       // x, y, w, h (stage px) the field covers
uniform float uRange;     // px the distance is good for
uniform float uEm;        // size of the type: the stone's grain follows it
uniform float uCarve;     // letters still under the sand show as moulds, 0–1
uniform float uH;         // height of the letters over the bed (px)
uniform vec3 uShadowTint;
// Each letter: how far its top has sunk (0 full height, 1 flush with the bed),
// how much sand covers its face, and how far down its walls have grown.
uniform vec3 uLetters[${MAX_LETTERS}];
uniform float uMoving;    // some letter is not simply standing there
#ifdef RELIEF
uniform vec3 uEye;        // over the plane of the page: x, y, distance (px)
uniform float uPour;      // loose sand running down the walls
uniform vec3 uStone;
uniform vec3 uStoneDark;
uniform vec3 uCap;
uniform vec3 uCapSand;
#endif

out vec4 outColor;

const float LIFE = ${LIFE_S.toFixed(1)};
const float TRAIL_LIFE = ${TRAIL_LIFE_S.toFixed(1)};
const float SPEED = 950.0;
const float DRAG = 1.15;
const float WIDTH = 22.0;
const float TAU = 6.2831853;
const vec2 K = vec2(0.0152, 0.0072); // main ripple wave vector (cycles per px)
const vec2 WIND = vec2(7.0, 2.6);    // drift, px per clock second
const float STOSS = 0.72;            // share of a ripple that faces the wind
const vec3 SUN = vec3(-0.6442, -0.5905, 0.4862); // low, from the top left
const vec2 SUN2 = vec2(-0.7372, -0.6757);        // its heading on the bed
const float CLIMB = 0.5564;                      // px up per px towards it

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

vec4 field(vec2 x) {
  vec2 uv = (x - uRect.xy) / uRect.zw;
  if (uv.x <= 0.0 || uv.y <= 0.0 || uv.x >= 1.0 || uv.y >= 1.0) return vec4(1.0, 0.5, 0.5, 0.0);
  return textureLod(uField, uv, 0.0);
}
float away(vec4 s) { return (s.r - 0.5) * 2.0 * uRange; } // px, < 0 inside

vec3 letterAt(vec2 x) {
  if (uMoving < 0.5) return vec3(0.0, 0.0, 1.0);
  ivec2 size = textureSize(uField, 0);
  ivec2 at = clamp(ivec2((x - uRect.xy) / uRect.zw * vec2(size)), ivec2(0), size - 1);
  int i = int(texelFetch(uField, at, 0).a * 255.0 + 0.5);
  return uLetters[clamp(i, 0, ${MAX_LETTERS - 1})];
}

#ifdef RELIEF
// How much sun reaches a point z px over the bed: a walk towards the light
// over the letters, with a penumbra that widens on the way.
float sunlight(vec2 x, float z) {
  float reach = (uH - z) / CLIMB;
  float res = 1.0;
  float dice = hash(floor(x * 1.5));
  float s = 1.0 + dice * 2.5;
  float before = 1e4; // the last distance, to tell how close it got in between
  for (int i = 0; i < 20; i++) {
    if (s > reach) break;
    vec2 at = x + SUN2 * s;
    vec3 who = letterAt(at);
    float d = max(away(field(at)), z + s * CLIMB - uH * (1.0 - who.x)) + (1.0 - who.z) * uRange;
    float back = d > 0.0 && d < 1.9 * before ? d * d / (2.0 * before) : 0.0;
    float close = d > 0.0 ? sqrt(max(d * d - back * back, 0.0)) : d;
    res = min(res, 0.5 + 0.5 * close / (1.2 + max(s - back, 0.0) * 0.12));
    if (res <= 0.0) break;
    before = max(d, 0.01);
    // Every grain takes steps of its own: what the walk misses turns into
    // sand, not into contour lines.
    dice = fract(dice * 7.13 + 0.317);
    s += clamp(d * 0.9, max(reach * 0.04, 1.5), 14.0) * (0.7 + 0.6 * dice);
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}

// The side of a letter, t of the way down from the face to the bed.
vec3 wall(vec2 x, float t, float top, float sand, vec2 n) {
  float z = uH * (1.0 - t);
  float e = 200.0 / uEm;
  float lit = max(dot(n, SUN.xy), 0.0) * sunlight(x + n * 1.5, z);
  // Less sky reaches down between two letters, and further down a wall.
  float open = clamp(away(field(x + n * 0.05 * uEm)) / (0.05 * uEm), 0.0, 1.0);
  float sky = (0.42 + 0.58 * (1.0 - t * 0.75)) * (0.72 + 0.28 * open);
  // Pressed sand: thin beds of slightly different sand, a little wavy.
  float layer = z * 0.42 * e + vnoise(x * 0.03 * e) * 2.2 + vnoise(x * 0.22 * e) * 0.5;
  float beds = (vnoise(vec2(layer, 3.7)) - 0.5) * 0.24 + (vnoise(vec2(layer * 3.1, 9.1)) - 0.5) * 0.11;
  float speck = (hash(floor(vec2(x.x + x.y, z) * 1.4)) - 0.5) * 0.08;
  float tone = lit * 0.95 + sky * 0.36 + (beds + speck) * (0.5 + lit);
  // While there is sand on its face, it runs down the sides in threads.
  float pour = uPour * smoothstep(0.0, 0.5, sand);
  if (pour > 0.01) {
    float along = (x.x - x.y * 0.6) * 0.55 * e;
    float run = vnoise(vec2(along, z * 0.018 * e + uTick * 5.0))
              * vnoise(vec2(along * 2.7, z * 0.04 * e + uTick * 8.0));
    tone += smoothstep(0.24, 0.66, run) * 0.3 * pour;
  }
  vec3 col = mix(uStoneDark, uStone, clamp(tone, 0.0, 1.0)) + max(tone - 1.0, 0.0) * 0.35;
  // A worn edge under the face, and the foot dusted with sand.
  col = mix(col, uStone * 1.1, exp(-(t - top) * uH * 0.9) * 0.35 * (0.3 + lit));
  return mix(col, uBase * 0.82, smoothstep(0.045 * uEm, 0.0, z) * 0.4);
}
#endif

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 p0 = vec2(px.x, uRes.y * uDpr - px.y) / uDpr;
  vec2 p = p0;           // where on the bed this pixel looks
  float heap = 0.0;      // sand piled against a letter's foot
  float contact = 1.0;
  float sun = 1.0;
  float solid = 0.0;     // how much of the pixel is a wall
  vec3 stone = vec3(0.0);

#ifdef RELIEF
  // The faces are in the plane of the page, the bed uH below it: what the
  // eye sees through a pixel moves away from it with depth.
  vec2 v = (p0 - uEye.xy) / uEye.z * uH;
  p += v;
  vec2 lo = min(p0, p), hi = max(p0, p);
  vec2 tail = -SUN2 * (uH / CLIMB); // how far the longest shadow falls
  if (uRect.z > 0.0 && hi.x > uRect.x && hi.y > uRect.y
      && lo.x < uRect.x + uRect.z + tail.x && lo.y < uRect.y + uRect.w + tail.y) {
    float len = max(length(v), 0.001);
    float t = 0.0, near = 1e3, nearT = 0.0;
    vec2 n = vec2(0.0), nearN = vec2(0.0);
    for (int i = 0; i < 64; i++) {
      vec2 at = p0 + v * t;
      vec4 f = field(at);
      float d = away(f);
      vec3 who = letterAt(at);
      // While a wall grows down from its letter, its end is loose sand.
      float foot = who.z >= 1.0 ? 1.01 : who.x + (1.0 - who.x) * who.z
        * (0.75 + 0.5 * vnoise(vec2((at.x - at.y * 0.6) * 0.14, uTick * 3.0)));
      bool there = t >= who.x - 0.002 && t <= foot && who.z > 0.02;
      n = f.gb * 2.0 - 1.0;
      if (there && d < near) { near = d; nearT = t; nearN = n; }
      if (t >= 1.0) break;
      if (d < 0.3) {
        if (there) break;
        t = t < who.x && who.z > 0.02 ? min(who.x, t + max(1.0, -d) / len) : t + max(1.0, -d) / len;
      } else {
        // As far as the wall would be if it were straight, and only a little
        // past the safe distance: a ray that grazes a wall would crawl.
        float facing = -dot(n, v) / len;
        t += max(min(d / max(facing, 0.22), d + 0.012 * uEm), 0.6) / len;
      }
      t = min(t, 1.0); // always look at the very foot of the wall
    }
    // Running out of steps along a wall counts as touching it.
    if (t < 1.0 && near < 2.0) near = min(near, 0.3);
    // A wall passing within a pixel covers that fraction of it.
    solid = 1.0 - smoothstep(0.3, 0.3 + 1.1 / uDpr, near);
    if (solid > 0.0) {
      vec2 at = p0 + v * nearT;
      vec3 who = letterAt(at);
      // The face itself is the page's own text, on top of this: under its
      // very edge the wall's colour shows, so no dark rim peeks out.
      stone = nearT <= who.x + 0.004 && near < -0.6 / uDpr
        ? mix(uCap, uCapSand, who.y)
        : wall(at, nearT, who.x, who.y, normalize(nearN + 1e-4));
    }
    vec3 here = letterAt(p);
    float db = max(away(field(p)), 0.0);
    float up = (1.0 - here.x) * smoothstep(0.6, 1.0, here.z);
    heap = pow(max(1.0 - db / (0.06 * uEm), 0.0), 2.0) * 0.5 * up;
    contact = 1.0 - 0.3 * up * pow(max(1.0 - db / (uRange * 0.92), 0.0), 3.0);
    sun = sunlight(p, 0.0);
  }
#endif

  vec2 w = p + uPan; // the same spot on the bed, wherever the camera is
  float rough = vnoise(w * 0.045);
  float jag = vnoise(w * 0.02) - 0.5;

  // 1 · Disturbances: extra height, and how far they shove the bed aside.
  float extra = heap;
  vec2 disp = vec2(0.0);
  for (int i = 0; i < ${MAX_IMPACTS}; i++) {
    if (i >= uImpactN) break;
    vec4 im = uImpacts[i];
    float t = uTime - im.z;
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
    extra += (front * 1.3 + ridges + crater) * k;
    disp += dir * front * k * 16.0;
  }
  // Pointer trail: a continuous groove with a rim, built from segments between
  // consecutive points of the same stroke. max() keeps overlapping segments
  // from digging deeper where they cross.
  float groove = 0.0;
  float rim = 0.0;
  vec3 prev = vec3(0.0);
  for (int j = 0; j < ${MAX_TRAIL}; j++) {
    if (j >= uTrailN) break;
    vec3 tr = uTrail[j];
    vec3 a = prev;
    prev = tr;
    float age = uTime - tr.z;
    if (age > TRAIL_LIFE) continue;
    vec2 b = tr.xy;
    vec2 aa = (a.z > 0.0 && abs(tr.z - a.z) < 0.25) ? a.xy : b;
    vec2 ba = b - aa;
    float hseg = clamp(dot(p - aa, ba) / max(dot(ba, ba), 0.001), 0.0, 1.0);
    vec2 dv = p - aa - ba * hseg;
    float r = length(dv);
    float life = clamp(1.0 - age / TRAIL_LIFE, 0.0, 1.0);
    life = life * life * (3.0 - 2.0 * life);
    float g = exp(-r * r / 800.0) * life;
    groove = max(groove, g);
    rim = max(rim, exp(-pow((r - 30.0) / 10.0, 2.0)) * life);
    disp += dv / max(r, 1.0) * g * 1.5;
  }
  rim *= 1.0 - groove;
  extra += rim * 0.55 - groove * 1.25;

  // The letters pressed into the bed: a trench with sloped walls and a lip of
  // pushed-out sand around it. The disturbances bend it like the ripples.
  float nameIn = 0.0;
  if (uCarve > 0.001) {
    vec2 at = p - disp * 0.6;
    float d = away(field(at));
    float deep = uCarve * smoothstep(0.75, 1.0, letterAt(at).x);
    nameIn = (1.0 - smoothstep(-0.012 * uEm, 0.012 * uEm, d)) * deep;
    extra += pow(max(1.0 - max(d, 0.0) / (0.06 * uEm), 0.0), 2.0) * (deep - nameIn) * 0.45 - nameIn * 1.1;
  }

  // 2 · The bed, sampled through the displacement so it bends and bulges.
  // Wind ripples are not stripes: their heading and spacing drift, crests
  // break off and fork, some patches lie almost flat, and finer ripples cross
  // the main set. Broad dune swells underneath carry the large, soft light.
  vec2 q = w - disp + WIND * uClock;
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
  float blurK = smoothstep(0.16, 0.55, abs(p0.y / uRes.y - 0.47));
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
  vec2 qd = w - disp * 0.3;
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

  // Calm zone: less relief and grain behind text that sits on the sand. An
  // engraving keeps its relief even there.
  vec2 outside = max(max(uCalm.xy - p0, p0 - uCalm.xy - uCalm.zw), 0.0);
  float calm = 1.0 - 0.5 * (1.0 - smoothstep(0.0, 90.0, length(outside))) * step(1.0, uCalm.z);
  float k = max(calm, min(nameIn * 3.0, 1.0));

  // Grains: one per render pixel at most, so they never shimmer when scaled.
  vec2 cell = floor(w * min(uDpr, 1.0));
  // Out of focus, single grains melt into a soft mottle.
  float mottle = vnoise(w * 0.45) - 0.5;
  float grain = mix((hash(cell) - 0.5) * 0.7 + mottle * 0.45, mottle * 0.6, blurK);
  float dark = step(0.94, hash(cell + 5.7)) * 0.5 * (1.0 - blurK);
  // Not every grain is the same mineral: a little warmth or coolness each.
  float tint = (hash(cell + 9.4) - 0.5) * (1.0 - blurK);
  vec3 col = uBase;
  col += uLit * max(diff, 0.0) * uStrength * k * (0.35 + 0.65 * sun);
  col -= uShade * max(-diff, 0.0) * uStrength * 1.2 * k;
  col -= uShade * (1.0 - ao) * uStrength * 0.35 * k;
  col += uLit * (grain - dark) * uGrain * k;
  col += uLit * crestLine * uStrength * 0.3 * k * sun;
  col += (uLit - uShade) * tint * uGrain * 0.4 * k;
  // Drawn strokes read on their own, not only through the light: disturbed
  // sand in the groove is darker and cooler, the heaped rim catches light.
  col -= uShade * groove * 0.09;
  col += uLit * rim * 0.035;
  // Damp sand at the bottom of the letters is a shade darker.
  col -= uShade * nameIn * 0.05;
#ifdef RELIEF
  col = mix(col * uShadowTint, col, sun) * contact;
#else
  // Flat letters cast a soft, cool shadow away from the light.
  if (uRect.z > 0.0) {
    vec2 at = p - disp * 0.4 + SUN2 * uH;
    vec3 who = letterAt(at);
    float sh = 1.0 - smoothstep(-0.02 * uEm, 0.05 * uEm, away(field(at)));
    col = mix(col, col * uShadowTint, sh * (1.0 - who.x) * who.z * (0.75 + 0.25 * clamp(0.5 + diff * 6.0, 0.0, 1.0)));
  }
#endif
  // The wind carries sand in long, low streaks across the bed.
  if (uGust > 0.003) {
    vec2 g = vec2(dot(w, vec2(0.95, 0.31)), dot(w, vec2(-0.31, 0.95)));
    float streak = vnoise(vec2(g.x * 0.006 - uTick * 5.5, g.y * 0.045))
                 * vnoise(vec2(g.x * 0.013 - uTick * 9.0, g.y * 0.11 + 4.0));
    col = mix(col, uBase * 1.03, smoothstep(0.16, 0.6, streak) * 0.75 * uGust);
  }

  // The bed melts into the page at its edges; the letters do not.
  float fade = smoothstep(0.0, uFade.x, p0.y) * smoothstep(0.0, uFade.y, uRes.y - p0.y);
  if (uFade.z > 0.0) fade *= smoothstep(0.0, uFade.z, p0.x) * smoothstep(0.0, uFade.z, uRes.x - p0.x);
  float grit = (hash(px + fract(uTime)) - 0.5) / 255.0; // against banding
  if (uFade.w > 0.5) {
    float alpha = max(fade, solid);
    outColor = vec4(mix(col, stone, solid) + grit, 1.0) * alpha;
  } else {
    outColor = vec4(mix(mix(uBase, col, fade), stone, solid) + grit, 1.0);
  }
}
`;
