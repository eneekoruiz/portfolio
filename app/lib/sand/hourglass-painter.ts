import { SHAPE, STEEP, type Hourglass, type Vec3 } from "./hourglass";

/**
 * Draws an hourglass (lib/sand/hourglass) on a canvas of its own: every pixel
 * walks its line of sight through the glass until it meets sand or comes out
 * at the other side, and the reflections of two lamps go on top. Around it
 * the canvas is transparent, but for the shadow it casts on the page.
 */

const n = (value: number) => value.toFixed(4);

const VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uRes;      // canvas px
uniform float uUnit;    // canvas px in half a glass
uniform mat3 uTurn;     // world to glass
uniform vec3 uUp[2];    // up for the sand of each end
uniform vec4 uSand[2];  // level, slope of the heap, radius of the crater, how much there is
uniform vec4 uThread;   // where it starts and ends, how much of it, clock
uniform vec3 uDown;     // where things fall, in the frame of the glass
uniform float uLand;    // how far down the thread meets the sand
uniform vec2 uLook;     // the viewer's head
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uRim;
uniform vec3 uSky;      // what the glass mirrors from above
uniform vec3 uShine;    // light of the lamps, how dark the shadow is, how dense the glass
out vec4 oColor;

const float NECK = ${n(SHAPE.neck)};
const float WIDE = ${n(SHAPE.wide)};
const float SHOULDER = ${n(SHAPE.shoulder)};
const float WALL = ${n(SHAPE.wall)};
const float BASE = ${n(SHAPE.base)};
const float ROUND = ${n(SHAPE.round)};
const float STEEP = ${n(STEEP)};
const float FAR = 9.0;

float hash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * h * k / 6.0;
}
// Outline of the glass: x the outside, y the hollow. Negative inside each.
vec2 glass(vec2 q) {
  float y = abs(q.y);
  float t = min(y / SHOULDER, 1.0);
  // Smooth to its second derivative: glass shows every kink in its reflections.
  float r = NECK + (WIDE - NECK) * t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float slope = (WIDE - NECK) * 30.0 * t * t * (1.0 - t) * (1.0 - t) / SHOULDER;
  float side = (q.x - r) / sqrt(1.0 + slope * slope);
  return vec2(smax(side, y - 1.0, ROUND), smax(side + WALL, y - 1.0 + BASE, ROUND * 0.8));
}
vec2 flat2(vec3 p) { return vec2(length(p.xz), p.y); }

// The sand of one end: under its surface, if we are at that end.
float lie(vec3 p, float r, int i) {
  vec4 s = uSand[i];
  float side = (i == 0 ? -p.y : p.y) - 0.012;
  float top = dot(p, uUp[i]) + s.y * r + STEEP * max(0.0, s.z - r) - s.x;
  return max(top * 0.8, side);
}
float sand(vec3 p) {
  vec2 q = flat2(p);
  float d = min(lie(p, q.x, 0), lie(p, q.x, 1));
  return max(d, glass(q).y + 0.0025);
}
float threadWidth(float s) { return 0.0095 + (NECK - WALL - 0.0118) * exp(-s * s * 90.0); }
float thread(vec3 p) {
  if (uThread.y <= uThread.x) return 1.0;
  float s = dot(p, uDown);
  float d = length(p - uDown * s) - threadWidth(max(s, 0.0));
  d = max(d, max(uThread.x - s, s - uThread.y));
  return max(d, glass(flat2(p)).y + 0.004);
}

// Which way the surface of the sand looks.
vec3 lay(vec3 q) {
  if (abs(q.y) < 0.035 && length(q.xz) < NECK) return normalize(vec3(q.x, 0.0, q.z));
  const vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    sand(q + e.xyy) - sand(q - e.xyy),
    sand(q + e.yxy) - sand(q - e.yxy),
    sand(q + e.yyx) - sand(q - e.yyx)));
}

vec3 outward(vec3 p, bool hollow) {
  vec2 q = flat2(p);
  const vec2 e = vec2(0.002, 0.0);
  vec2 dx = glass(q + e.xy) - glass(q - e.xy);
  vec2 dy = glass(q + e.yx) - glass(q - e.yx);
  vec2 g = hollow ? vec2(dx.y, dy.y) : vec2(dx.x, dy.x);
  return normalize(vec3(p.xz / max(q.x, 1e-4) * g.x, g.y).xzy);
}

// A tall soft lamp somewhere around, as the glass mirrors it.
float lamp(vec3 ray, vec3 at, vec2 size, float blur) {
  float toward = dot(ray, at);
  if (toward <= 0.05) return 0.0;
  vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), at));
  vec2 p = vec2(dot(ray, across), dot(ray, cross(at, across))) / toward;
  vec2 k = smoothstep(size + blur, size - blur, abs(p));
  return k.x * k.y;
}
float lamps(vec3 ray) {
  vec3 a = normalize(vec3(-0.92 + uLook.x * 0.5, 0.42 - uLook.y * 0.3, 0.62));
  vec3 b = normalize(vec3(0.95 + uLook.x * 0.5, 0.15 - uLook.y * 0.3, 0.4));
  return lamp(ray, a, vec2(0.2, 1.1), 0.07) + 0.5 * lamp(ray, b, vec2(0.06, 1.3), 0.05);
}

// Grain by grain: the same place of the glass always has the same grain.
vec3 dune(vec3 p, vec3 normal, vec3 light) {
  float toward = dot(normal, light);
  // As small as the screen can show, so they never look like squares.
  float size = clamp(uUnit / 1.7, 130.0, 460.0);
  float grain = hash(floor(p * size));
  float fine = hash(floor(p * size * 0.43) + 7.0);
  vec3 color = mix(uShade, uLit, clamp(0.3 + 0.38 * toward + 0.42 * max(toward, 0.0), 0.0, 1.0));
  return color * (0.88 + 0.17 * grain + 0.08 * fine);
}

float inShadow(vec2 uv) {
  // The glass seen flat, moved away from the sun.
  vec3 p = uTurn * vec3(uv, 0.0);
  return glass(vec2(length(p.xz), p.y)).x;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uUnit;
  float pixel = 1.0 / uUnit;
  vec4 page = vec4(0.0);
  float dark = inShadow(uv + vec2(-0.13, 0.16));
  page.a = uShine.y * smoothstep(0.17, -0.2, dark);

  // The eye is a little higher than the glass.
  vec3 ro = vec3(uLook.x * 0.6, 1.35 + uLook.y * 0.4, FAR);
  vec3 rd = normalize(vec3(uv, 0.0) - ro);
  vec3 o = uTurn * ro;
  vec3 d = uTurn * rd;

  // Nothing to look for outside the ball it turns in.
  float mid = -dot(o, d);
  float gap = dot(o, o) - mid * mid;
  if (gap > 1.21) { oColor = vec4(0.0, 0.0, 0.0, page.a); return; }
  float half_ = sqrt(1.21 - gap);
  float t = mid - half_;
  float end = mid + half_;

  float near = 1.0;
  float hit = -1.0;
  for (int i = 0; i < 64 && t < end; i++) {
    float g = glass(flat2(o + d * t)).x;
    near = min(near, g);
    if (g < 0.0006) { hit = t; break; }
    t += max(g * 0.86, 0.0012);
  }
  float cover = hit > 0.0 ? 1.0 : smoothstep(pixel * 1.3, 0.0, near);
  if (cover <= 0.0) { oColor = vec4(0.0, 0.0, 0.0, page.a); return; }
  if (hit < 0.0) {
    // Only grazed: the very edge of the glass, for a clean outline.
    float a = cover * 0.55 * uShine.z;
    oColor = vec4(uRim * a, a + page.a * (1.0 - a));
    return;
  }

  vec3 p = o + d * hit;
  vec3 light = uTurn * normalize(vec3(-0.5, 0.78, 0.55));
  vec3 front = outward(p, false);
  float facing = max(dot(front, -d), 0.0);

  // Through the wall and the hollow, until sand or the way out.
  vec4 body = vec4(0.0);
  float solid = 0.0;   // glass crossed on the way
  float wallFrom = hit;
  bool hollow = false;
  vec2 before = vec2(-0.001, 1.0);
  float s = hit + 0.003;
  float last = hit;
  float out_ = end;
  float gapped = 1.0;
  for (int i = 0; i < 96; i++) {
    vec3 q = o + d * s;
    vec2 g = glass(flat2(q));
    if (g.x > 0.0) {
      out_ = mix(last, s, clamp(before.x / (before.x - g.x), 0.0, 1.0));
      solid += out_ - wallFrom;
      break;
    }
    // In and out of the hollow, to the exact point.
    if (g.y < 0.0 && before.y >= 0.0) {
      solid += mix(last, s, before.y / (before.y - g.y)) - wallFrom;
      hollow = true;
    } else if (g.y >= 0.0 && before.y < 0.0)
      wallFrom = mix(last, s, before.y / (before.y - g.y));
    before = g;
    last = s;
    float grains = sand(q);
    float falls = thread(q);
    float near_ = min(grains, falls);
    gapped = near_;
    if (near_ < 0.0008) {
      if (falls < grains) {
        float along = dot(q, uDown);
        vec3 normal = normalize(q - uDown * along);
        // It rushes by: a blur of grains, not grains.
        float rush = hash(floor(vec3(q.xz * 90.0, along * 9.0 - uThread.w * 26.0)));
        vec3 rushing = mix(uShade, uLit, 0.62 + 0.3 * dot(normal, light) + 0.14 * (rush - 0.5));
        body = vec4(mix(dune(q + uDown * uThread.w * 0.3, normal, light), rushing, smoothstep(0.02, 0.16, along)), 1.0);
      } else {
        vec3 normal = lay(q);
        // Loose grains roll down the slopes while it runs.
        float loose = uThread.z * smoothstep(0.35, 0.75, dot(normal, -uDown));
        vec3 at = q + loose * uDown * fract(uThread.w * 0.9 + hash(floor(q * 40.0))) * 0.05;
        body = vec4(dune(at, normal, light), 1.0);
      }
      break;
    }
    float step_ = near_ * 0.85;
    // Never over a surface of the glass, so both stay exact.
    step_ = min(step_, abs(g.y) * 0.9 + 0.004);
    step_ = min(step_, -g.x * 0.95 + 0.003);
    s += clamp(step_, 0.003, 0.12);
  }
  // Skimming over the sand for too long to see where it ends: it is sand.
  if (body.a == 0.0 && out_ == end && gapped < 0.04) body = vec4(dune(o + d * s, lay(o + d * s), light), 1.0);

  // Where the thread lands, some grains jump.
  if (uThread.z > 0.0 && uThread.y > uLand) {
    vec3 land = uDown * uLand;
    if (length(cross(land - o, d)) < 0.17) {
      float reach = body.a > 0.0 ? s + 0.01 : out_;
      for (int i = 0; i < 9; i++) {
        float k = uThread.w * 2.1 + float(i) * 0.37;
        float turn = hash(vec3(floor(k), float(i), 3.0));
        float jump = hash(vec3(floor(k), float(i), 8.0));
        k = fract(k);
        float way = turn * 6.2832;
        vec3 c = land + vec3(cos(way), 0.0, sin(way)) * (0.015 + k * (0.05 + 0.08 * jump));
        c += uDown * (k * k * 0.1 - k * (0.05 + 0.09 * jump));
        float along = dot(c - o, d);
        if (along < reach && length(c - o - d * along) < 0.0036 + 0.0024 * jump)
          body = vec4(mix(uShade, uLit, 0.55 + 0.45 * jump), 1.0);
      }
    }
  }

  // The far side of the glass answers the lamps too, dimmer.
  float behind = body.a > 0.0 ? 0.0 : 0.3 * lamps(reflect(rd, -(outward(o + d * out_, false) * uTurn)));

  vec3 mirror = reflect(rd, front * uTurn);
  float shine = lamps(mirror);
  float fresnel = pow(1.0 - facing, 4.0);
  // Thick glass takes a little light away: the rim, the base, the neck.
  float dense = 1.0 - exp(-solid * (hollow ? 1.1 : 1.9));
  float tint = clamp(0.012 + 0.8 * fresnel + 0.5 * dense, 0.0, 0.92) * uShine.z;
  tint *= body.a > 0.0 ? 0.45 : 1.0;
  // Its edge goes from what is above it to what is below.
  vec3 rim = mix(uRim, uSky, smoothstep(-0.5, 0.75, mirror.y) * (1.0 - 0.75 * fresnel));

  vec4 color = body;
  color = vec4(mix(color.rgb * color.a, rim, tint), color.a + (1.0 - color.a) * tint);
  float glow = clamp((shine * (0.62 + 0.38 * fresnel) + behind) * uShine.x, 0.0, 1.0);
  color = vec4(mix(color.rgb, vec3(1.0), glow), color.a + (1.0 - color.a) * glow);
  // Its own shadow shows through where the glass is clear.
  float under = page.a * 0.6 * (1.0 - color.a);
  oColor = vec4(color.rgb, color.a + under);
}
`;

interface Program {
  program: WebGLProgram;
  shaders: WebGLShader[];
  buffer: WebGLBuffer | null;
}
interface ParallelCompile {
  readonly COMPLETION_STATUS_KHR: number;
}

export class HourglassPainter {
  readonly canvas: HTMLCanvasElement;
  /** No GPU: too slow to be worth it, a picture stands in. */
  readonly software: boolean;
  onReady: () => void = () => {};

  private readonly gl: WebGL2RenderingContext;
  private built: Program | null = null;
  private readonly places = new Map<string, WebGLUniformLocation | null>();
  private dead = false;

  static create(canvas: HTMLCanvasElement): HourglassPainter | null {
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: true,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    return gl ? new HourglassPainter(canvas, gl) : null;
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.canvas = canvas;
    this.gl = gl;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    this.software = /swiftshader|llvmpipe|software|softpipe|basic render/i.test(
      String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? ""),
    );
    canvas.addEventListener("webglcontextlost", this.onLost);
    canvas.addEventListener("webglcontextrestored", this.compile);
  }

  get able() {
    return this.built !== null && !this.dead;
  }

  /** Builds the program, in the background where the browser can. */
  compile = () => {
    const { gl } = this;
    if (this.dead || gl.isContextLost()) return;
    const parallel = gl.getExtension("KHR_parallel_shader_compile") as ParallelCompile | null;
    const program = gl.createProgram();
    const shaders = [
      [gl.VERTEX_SHADER, VERTEX] as const,
      [gl.FRAGMENT_SHADER, FRAGMENT] as const,
    ].map(([type, source]) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      return shader;
    });
    gl.linkProgram(program);
    const check = () => {
      if (this.dead || gl.isContextLost()) return;
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        window.setTimeout(check, 30);
        return;
      }
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Hourglass:", ...shaders.map((shader) => gl.getShaderInfoLog(shader)));
        return;
      }
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "aPos");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      this.places.clear();
      this.built = { program, shaders, buffer };
      this.onReady();
    };
    if (parallel) window.setTimeout(check, 30);
    else check();
  };

  size(width: number, height: number) {
    this.canvas.width = Math.max(1, Math.round(width));
    this.canvas.height = Math.max(1, Math.round(height));
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  /** `unit`: canvas px in half a glass. `look`: where the pointer is, -1 to 1. */
  draw(glass: Hourglass, unit: number, look: readonly [number, number], clock: number) {
    const { gl } = this;
    if (!this.able) return;
    const at = (name: string) => {
      let place = this.places.get(name);
      if (place === undefined) {
        place = gl.getUniformLocation(this.built!.program, name);
        this.places.set(name, place);
      }
      return place;
    };
    const dark = document.documentElement.classList.contains("dark");
    const color = (name: string, value: Vec3) => gl.uniform3f(at(name), ...value);
    gl.uniform2f(at("uRes"), this.canvas.width, this.canvas.height);
    gl.uniform1f(at("uUnit"), unit);
    gl.uniformMatrix3fv(at("uTurn"), false, glass.turn);
    glass.bulbs.forEach((b, i) => {
      gl.uniform3f(at(`uUp[${i}]`), ...b.up);
      gl.uniform4f(at(`uSand[${i}]`), b.level, b.heap, b.crater, b.sand);
    });
    const { thread, up } = glass;
    gl.uniform4f(at("uThread"), thread.from, thread.to, glass.running ? 1 : 0, clock % 60);
    gl.uniform3f(at("uDown"), -up[0], -up[1], -up[2]);
    gl.uniform2f(at("uLook"), look[0], look[1]);
    color("uLit", dark ? [0.99, 0.83, 0.58] : [1, 0.86, 0.6]);
    color("uShade", dark ? [0.5, 0.31, 0.17] : [0.75, 0.49, 0.27]);
    color("uRim", dark ? [0.3, 0.35, 0.43] : [0.24, 0.27, 0.31]);
    color("uSky", dark ? [0.72, 0.8, 0.92] : [0.7, 0.73, 0.75]);
    gl.uniform1f(at("uLand"), glass.land);
    color("uShine", dark ? [0.75, 0.5, 0.7] : [1, 0.16, 0.85]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    if (this.dead) return;
    this.dead = true;
    const { gl, built, canvas } = this;
    canvas.removeEventListener("webglcontextlost", this.onLost);
    canvas.removeEventListener("webglcontextrestored", this.compile);
    if (built && !gl.isContextLost()) {
      gl.deleteBuffer(built.buffer);
      for (const shader of built.shaders) gl.deleteShader(shader);
      gl.deleteProgram(built.program);
    }
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }

  private onLost = (event: Event) => {
    event.preventDefault();
    this.built = null;
  };
}
