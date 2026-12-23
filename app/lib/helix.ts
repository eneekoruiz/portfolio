/**
 * A double helix with one rung per name, drawn with WebGL on a transparent
 * canvas. Its lengths are CSS pixels and rung `i` crosses the axis at
 * `(i + 0.5) * row`, so it can stand next to a list and match it line by line.
 */
export interface HelixLook {
  strand: string;
  other: string;
  /** The page behind it: what is far away fades into it. */
  page: string;
}

/** Turn from one rung to the next, and from one strand to the other. */
const TWIST = 0.6;
const GROOVE = 2.55;
const RADIUS = 0.36;
const EYE = 900;

const VERTEX = `#version 300 es
in vec3 aPos;
in vec3 aNormal;
in vec2 aPart;           // 0 the strand, 1 the other; its rung, or -1
uniform vec2 uSize;      // half of the canvas
uniform float uTurn;
uniform float uLit;
uniform float uGrow;
out vec3 vNormal;
out vec3 vPos;
out float vOther;
out float vLit;
out float vEdge;
void main() {
  vLit = aPart.y < -0.5 ? 0.0 : uGrow * (1.0 - smoothstep(0.0, 1.0, abs(aPart.y - uLit)));
  vec3 p = aPos + aNormal * vLit * 2.6;
  float c = cos(uTurn), s = sin(uTurn);
  mat3 turn = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  p = turn * p;
  vNormal = turn * aNormal;
  vPos = p;
  vOther = aPart.x;
  float w = 1.0 - p.z / ${EYE}.0;
  gl_Position = vec4(p.x / uSize.x, -p.y / uSize.y, -p.z / 400.0 * w, w);
  vEdge = (1.0 - abs(gl_Position.y / w)) * uSize.y;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vPos;
in float vOther;
in float vLit;
in float vEdge;
uniform vec3 uPage;
uniform vec3 uColor[2];
uniform float uDepth;
out vec4 oColor;
float hash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
void main() {
  vec3 n = normalize(vNormal);
  // The inside of the tubes would show where they fade out.
  if (n.z < -0.15) discard;
  vec3 color = mix(uColor[0], uColor[1], step(0.5, vOther));
  float light = max(dot(n, normalize(vec3(-0.5, -0.62, 0.6))), 0.0);
  float shine = pow(max(dot(n, normalize(vec3(-0.3, -0.42, 0.86))), 0.0), 26.0);
  color *= 0.42 + 0.72 * light;
  color *= 0.94 + 0.12 * hash(floor(vPos * 2.0));
  color += shine * 0.3 + vLit * color * 0.45;
  // What is behind goes back into the page, and so do both ends.
  float near = clamp(vPos.z / uDepth * 0.5 + 0.5, 0.0, 1.0);
  color = mix(uPage, color, max(mix(0.36, 1.0, smoothstep(0.0, 0.62, near)), vLit));
  float alpha = smoothstep(2.0, 50.0, vEdge);
  oColor = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
}`;

type Point = [number, number, number];

/** Every triangle of the helix, once. */
function build(rungs: number, row: number, width: number) {
  const vertices: number[] = [];
  const faces: number[] = [];
  const radius = width * RADIUS;
  const half = (rungs * row) / 2;
  const on = (at: number, other: number): Point => {
    const angle = at * TWIST + other * GROOVE;
    return [Math.cos(angle) * radius, (at + 0.5) * row - half, Math.sin(angle) * radius];
  };
  const put = (p: Point, n: Point, other: number, rung: number) => vertices.push(...p, ...n, other, rung);
  const weave = (rings: number, sides: number, first: number) => {
    for (let r = 0; r < rings; r++)
      for (let s = 0; s < sides; s++) {
        const a = first + r * (sides + 1) + s;
        const b = a + sides + 1;
        faces.push(a, b, a + 1, a + 1, b, b + 1);
      }
  };
  const tube = (path: Point[], thick: number, other: number, rung: number, sides = 14) => {
    const first = vertices.length / 8;
    path.forEach((p, i) => {
      const a = path[Math.max(0, i - 1)];
      const b = path[Math.min(path.length - 1, i + 1)];
      const along = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const across = unit(cross(along, Math.abs(along[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
      const up = cross(along, across);
      for (let s = 0; s <= sides; s++) {
        const c = Math.cos((s / sides) * Math.PI * 2);
        const d = Math.sin((s / sides) * Math.PI * 2);
        const n: Point = [across[0] * c + up[0] * d, across[1] * c + up[1] * d, across[2] * c + up[2] * d];
        put([p[0] + n[0] * thick, p[1] + n[1] * thick, p[2] + n[2] * thick], n, other, rung);
      }
    });
    weave(path.length - 1, sides, first);
  };
  const ball = (center: Point, size: number, other: number, rung: number) => {
    const first = vertices.length / 8;
    for (let r = 0; r <= 10; r++)
      for (let s = 0; s <= 14; s++) {
        const v = (r / 10) * Math.PI;
        const u = (s / 14) * Math.PI * 2;
        const n: Point = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)];
        put([center[0] + n[0] * size, center[1] + n[1] * size, center[2] + n[2] * size], n, other, rung);
      }
    weave(10, 14, first);
  };
  for (const other of [0, 1]) {
    const path: Point[] = [];
    for (let at = -1.5; at <= rungs + 0.5; at += 0.1) path.push(on(at, other));
    tube(path, width * 0.026, other, -1);
  }
  // Between one name and the next goes a thinner rung, so it reads as DNA.
  for (let at = -1; at <= rungs; at += 0.5) {
    const named = Number.isInteger(at) && at >= 0 && at < rungs;
    const rung = named ? at : -1;
    const ends = [on(at, 0), on(at, 1)];
    const middle = ends[0].map((v, k) => (v + ends[1][k]) / 2) as Point;
    ends.forEach((end, other) => {
      tube([end, middle], width * (named ? 0.024 : 0.009), other, rung);
      if (named) ball(end, width * 0.056, other, rung);
    });
  }
  return { vertices: new Float32Array(vertices), faces: new Uint16Array(faces), depth: radius };
}

const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unit = (v: Point): Point => {
  const size = Math.hypot(...v) || 1;
  return [v[0] / size, v[1] / size, v[2] / size];
};
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export class HelixPainter {
  private gl: WebGL2RenderingContext;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private count = 0;

  /** Null where there is no WebGL: the list of names is enough. */
  static on(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) return null;
    try {
      return new HelixPainter(gl);
    } catch {
      return null;
    }
  }

  private constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("helix");
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    for (const [name, size, offset] of [
      ["aPos", 3, 0],
      ["aNormal", 3, 12],
      ["aPart", 2, 24],
    ] as const) {
      const at = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, 32, offset);
    }
    for (const name of ["uSize", "uTurn", "uLit", "uGrow", "uColor", "uPage", "uDepth"])
      this.at[name] = gl.getUniformLocation(program, name);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  shape(rungs: number, row: number, width: number, height: number, scale: number) {
    const { gl } = this;
    const { vertices, faces, depth } = build(rungs, row, width);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, faces, gl.STATIC_DRAW);
    this.count = faces.length;
    gl.canvas.width = Math.round(width * scale);
    gl.canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.uniform2f(this.at.uSize, width / 2, height / 2);
    gl.uniform1f(this.at.uDepth, depth);
  }

  look({ strand, other, page }: HelixLook) {
    this.gl.uniform3fv(this.at.uColor, [...rgb(strand), ...rgb(other)]);
    this.gl.uniform3fv(this.at.uPage, rgb(page));
  }

  /** `lit` is the rung that glows, and it may be on its way between two. */
  draw(turn: number, lit: number, grow: number) {
    const { gl } = this;
    gl.uniform1f(this.at.uTurn, turn);
    gl.uniform1f(this.at.uLit, lit);
    gl.uniform1f(this.at.uGrow, grow);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
  }

  dispose() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
