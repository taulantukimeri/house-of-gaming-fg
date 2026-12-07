/**
 * The intro: particles fly out of the dark and assemble the mouse in the hero photo,
 * exactly where the photo sits, then burst away to reveal the real page.
 * Plain WebGL, everything moves in the vertex shader.
 */

const PHOTO = "/assets/photo/hero.webp";
const PHOTO_W = 2000;
const PHOTO_H = 2500;
/** The mouse within the photo: centre and radii, as fractions. */
const MOUSE = { x: 0.515, y: 0.548, rx: 0.37, ry: 0.155 };

const BUILD_MS = 3000;
const HOLD_MS = 420;
const BURST_MS = 1250;
/** Never keep a visitor waiting longer than this for a slow page. */
const MAX_WAIT_MS = 6000;

const VERT = `
precision highp float;
attribute vec2 aUv;      // place in the photo
attribute vec2 aShade;   // brightness, depth
attribute vec4 aRnd;
attribute float aTail;   // 1 at the trailing end of a streak
uniform vec2 uView, uCentre, uSize, uFocus, uPointer, uClick;
uniform float uTime, uP, uBurst, uSweep, uDpr, uPush, uClickAge, uDot;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float diag = length(uView);
  vec2 home = uCentre + (aUv - 0.5) * uSize - uFocus;
  float p = uP - aTail * 0.009;

  // each particle has its own moment to lock in, bright edges a little sooner
  float start = aRnd.x * 0.58 + (1.0 - aShade.x) * 0.06;
  float k = clamp((p - start) / 0.36, 0.0, 1.0);
  float e = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);

  // waiting: a tunnel rushing at the camera
  float len = diag * 3.2;
  float speed = 0.16 + 0.5 * uP * uP;
  float cyc = fract(aRnd.w + uTime * 0.16 + uP * uP * 0.6);
  float tz = -len + len * 1.35 * cyc - aTail * len * (0.012 + 0.03 * speed);
  float ang = aRnd.y * 6.28318 + uTime * 0.12 - aTail * 0.01 + e * 2.6;
  float rad = diag * (0.1 + 0.95 * sqrt(aRnd.z));
  vec3 fly = vec3(cos(ang) * rad, sin(ang) * rad * 0.8, tz);

  // locked: a relief of the mouse, turning to face the camera
  float turn = 1.0 - smoothstep(0.1, 0.98, uP);
  vec3 m = vec3(home, aShade.y * uSize.x * 0.3 * turn);
  float ya = -1.15 * turn, pa = 0.42 * turn;
  m.xz = mat2(cos(ya), -sin(ya), sin(ya), cos(ya)) * m.xz;
  m.yz = mat2(cos(pa), -sin(pa), sin(pa), cos(pa)) * m.yz;

  vec3 pos = mix(fly, m, e);

  // burst: a ring of force travels out from the middle
  float d = length(home) / diag;
  float b = clamp(uBurst * 1.7 - d * 1.5 - aRnd.x * 0.12, 0.0, 1.0);
  vec2 away = normalize(home + (aRnd.yz - 0.5) * 60.0 + 0.001);
  float bt = max(0.0, b - aTail * 0.09);
  pos.xy += away * bt * bt * diag * (0.25 + aRnd.w * 0.9);
  pos.z += bt * bt * diag * (0.1 + aRnd.z * 0.8);

  float cam = diag * 0.95;
  float persp = cam / max(cam - pos.z, 1.0);
  vec2 s = pos.xy * persp + uFocus;

  // the visitor's own cursor pushes particles aside, a click sends a shockwave
  vec2 dm = s - uPointer;
  float reach = 95.0 * uDpr;
  s += normalize(dm + 0.001) * exp(-dot(dm, dm) / (reach * reach)) * reach * 0.85 * uPush;
  vec2 dc = s - uClick;
  float ring = length(dc) - uClickAge * 1500.0 * uDpr;
  s += normalize(dc + 0.001) * exp(-ring * ring / (9000.0 * uDpr * uDpr)) * 85.0 * uDpr * max(0.0, 1.0 - uClickAge);

  gl_Position = vec4(s.x / uView.x * 2.0 - 1.0, 1.0 - s.y / uView.y * 2.0, 0.0, 1.0);

  float sweepX = mix(-0.6, 0.6, uSweep) * uSize.x;
  float glint = exp(-pow((home.x + home.y * 0.5 - sweepX) / (uSize.x * 0.045), 2.0)) * step(0.001, uSweep) * step(0.0, aShade.y) * (1.0 - uBurst);
  float heat = smoothstep(0.02, 0.4, k) * (1.0 - smoothstep(0.75, 1.0, k));
  vec3 cold = vec3(0.62, 0.66, 0.74) * (0.45 + 0.9 * aRnd.x);
  vec3 locked = vec3(0.1 + aShade.x * 1.15 + glint * 0.9);
  vColor = mix(mix(cold, locked, e), vec3(1.0, 0.35, 0.17), heat * 0.8);
  float fog = smoothstep(-len, -len * 0.35, pos.z);
  vAlpha = mix(fog * 0.8, 0.85, e) * (1.0 - b * b) * smoothstep(0.0, 0.35, uTime) * (1.0 - aTail); // streaks fade out behind
  vAlpha *= 1.0 - smoothstep(cam * 0.8, cam * 0.94, pos.z); // fade before passing the camera
  gl_PointSize = uDpr * mix(clamp(1.5 * persp, 0.8, 4.5), uDot + glint * 0.9, e) * (1.0 + b * 1.6);
}`;

const FRAG = `
precision mediump float;
uniform float uLine;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float a = uLine > 0.5 ? 0.95 : 1.0 - smoothstep(0.25, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(vColor * vAlpha * a, 0.0);
}`;

/** Picks points from the photo, denser where it is bright or has an edge. */
function samplePhoto(img: HTMLImageElement, count: number): Float32Array | null {
  const w = 480;
  const h = 600;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const px = ctx.getImageData(0, 0, w, h).data;
  const lum = (x: number, y: number) => px[(y * w + x) * 4] / 255;

  const cdf = new Float32Array(w * h);
  let sum = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (x > 1 && y > 1 && x < w - 2 && y < h - 2) {
        const r = Math.hypot((x / w - MOUSE.x) / MOUSE.rx, (y / h - MOUSE.y) / MOUSE.ry);
        const near = Math.max(0, Math.min(1, (1.25 - r) / 0.25));
        const edge = Math.hypot(lum(x + 2, y) - lum(x - 2, y), lum(x, y + 2) - lum(x, y - 2));
        sum += 0.012 + near * (0.1 + Math.max(0, lum(x, y) - 0.1) * 1.6 + Math.min(edge, 0.35) * 5);
      }
      cdf[i] = sum;
    }
  }

  // uv, brightness, depth, 4 random, tail
  const out = new Float32Array(count * 9);
  for (let n = 0; n < count; n++) {
    const target = Math.random() * sum;
    let lo = 0;
    let hi = cdf.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cdf[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    const x = lo % w;
    const y = (lo / w) | 0;
    const u = (x + Math.random()) / w;
    const v = (y + Math.random()) / h;
    const r2 = ((u - MOUSE.x) / MOUSE.rx) ** 2 + ((v - MOUSE.y) / MOUSE.ry) ** 2;
    out.set([u, v, Math.min(1, lum(x, y) * 1.25), r2 < 1 ? Math.sqrt(1 - r2) : -0.15, Math.random(), Math.random(), Math.random(), Math.random(), 0], n * 9);
  }
  return out;
}

/** Where the hero photo is, or would be, in CSS pixels. */
function photoBox() {
  const hero = document.querySelector(".hero > img");
  let box = hero?.getBoundingClientRect();
  if (!box || window.scrollY > 4) {
    const top = document.querySelector(".nav")?.getBoundingClientRect().height ?? 68;
    box = new DOMRect(0, top, document.documentElement.clientWidth, window.innerHeight - top);
  }
  const scale = Math.max(box.width / PHOTO_W, box.height / PHOTO_H);
  return { cx: box.x + box.width / 2, cy: box.y + box.height / 2, w: PHOTO_W * scale, h: PHOTO_H * scale };
}

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn("Intro shader:", gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export interface IntroHandlers {
  onProgress: (p: number) => void;
  /** The particles are in place: show the page underneath. */
  onReveal: () => void;
  onDone: () => void;
}

/** Runs the intro inside `host`. If anything is unsupported it goes straight to onDone. */
export function runIntro(host: HTMLElement, { onProgress, onReveal, onDone }: IntroHandlers) {
  const canvas = document.createElement("canvas");
  host.prepend(canvas);
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
  const abort = new AbortController();
  let raf = 0;
  let stopped = false;
  let skipped = false;

  const stop = () => {
    stopped = true;
    cancelAnimationFrame(raf);
    abort.abort();
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
  const finish = () => {
    if (stopped) return;
    stop();
    onDone();
  };
  const skip = () => {
    skipped = true;
  };

  const img = new Image();
  img.src = PHOTO;
  const giveUp = window.setTimeout(finish, MAX_WAIT_MS);
  img
    .decode()
    .then(() => {
      window.clearTimeout(giveUp);
      if (!stopped) start();
    })
    .catch(() => {
      window.clearTimeout(giveUp);
      finish();
    });

  function start() {
    const program = gl && compile(gl);
    if (!gl || !program || skipped) return finish();

    const small = window.innerWidth < 800;
    const count = small ? 34000 : 90000;
    const streaks = small ? 5000 : 14000;
    const dots = samplePhoto(img, count);
    if (!dots) return finish();
    // A streak is the same particle twice, the second a moment behind.
    const lines = new Float32Array(streaks * 18);
    for (let i = 0; i < streaks; i++) {
      const one = dots.subarray(i * 9, i * 9 + 9);
      lines.set(one, i * 18);
      lines.set(one, i * 18 + 9);
      lines[i * 18 + 17] = 1;
    }

    gl.useProgram(program);
    const buffers = [dots, lines].map((data) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    });
    const attribs = ([["aUv", 2, 0], ["aShade", 2, 8], ["aRnd", 4, 16], ["aTail", 1, 32]] as const).map(
      ([name, size, offset]) => ({ at: gl.getAttribLocation(program, name), size, offset })
    );
    attribs.forEach((a) => gl.enableVertexAttribArray(a.at));
    const bind = (buffer: WebGLBuffer | null) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      attribs.forEach((a) => gl.vertexAttribPointer(a.at, a.size, gl.FLOAT, false, 36, a.offset));
    };
    const locations: Record<string, WebGLUniformLocation | null> = {};
    const set = (name: string, ...v: number[]) => {
      const at = (locations[name] ??= gl.getUniformLocation(program, name));
      if (v.length === 2) gl.uniform2f(at, v[0], v[1]);
      else gl.uniform1f(at, v[0]);
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const layout = () => {
      canvas.width = Math.round(host.clientWidth * dpr);
      canvas.height = Math.round(host.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const b = photoBox();
      set("uView", canvas.width, canvas.height);
      set("uCentre", b.cx * dpr, b.cy * dpr);
      set("uSize", b.w * dpr, b.h * dpr);
      set("uFocus", (b.cx + (MOUSE.x - 0.5) * b.w) * dpr, (b.cy + (MOUSE.y - 0.5) * b.h) * dpr);
      // Dots just large enough to close the gaps at this size.
      set("uDot", Math.max(1.1, Math.min(2.4, Math.sqrt((b.w * b.h * 0.1) / count) * 1.15)));
    };
    layout();
    set("uDpr", dpr);

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, push: 0, cx: -9999, cy: -9999, clicked: -9999 };
    const { signal } = abort;
    window.addEventListener("resize", layout, { signal });
    host.addEventListener("pointermove", (e) => {
      if (pointer.push === 0) Object.assign(pointer, { x: e.clientX, y: e.clientY });
      Object.assign(pointer, { tx: e.clientX, ty: e.clientY, push: Math.max(pointer.push, 0.01) });
    }, { signal });
    host.addEventListener("pointerdown", (e) => {
      Object.assign(pointer, { cx: e.clientX, cy: e.clientY, clicked: performance.now() });
    }, { signal });

    let loaded = document.readyState === "complete";
    window.addEventListener("load", () => { loaded = true; }, { signal });

    const began = performance.now();
    let last = began;
    let p = 0;
    let after = 0; // ms since the build completed
    let revealed = false;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      // Wait at 88% if the page itself is not ready.
      const cap = loaded || skipped || now - began > MAX_WAIT_MS ? 1 : 0.88;
      if (p < 1) p = Math.max(p, Math.min(cap, p + (dt / BUILD_MS) * (skipped ? 7 : 1)));
      else after += dt * (skipped ? 1.6 : 1);
      onProgress(p);

      const sweep = Math.min(1, after / HOLD_MS);
      const burst = Math.max(0, Math.min(1, (after - HOLD_MS) / BURST_MS));
      if (burst > 0 && !revealed) {
        revealed = true;
        onReveal();
      }
      if (burst >= 1) return finish();

      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;
      if (pointer.push > 0) pointer.push = Math.min(1, pointer.push + 0.06);

      set("uTime", (now - began) / 1000);
      set("uP", p);
      set("uSweep", sweep);
      set("uBurst", burst);
      set("uPointer", pointer.x * dpr, pointer.y * dpr);
      set("uPush", pointer.push * (1 - burst));
      set("uClick", pointer.cx * dpr, pointer.cy * dpr);
      set("uClickAge", Math.min(1, (now - pointer.clicked) / 1000));

      gl.clear(gl.COLOR_BUFFER_BIT);
      set("uLine", 0);
      bind(buffers[0]);
      gl.drawArrays(gl.POINTS, 0, count);
      set("uLine", 1);
      bind(buffers[1]);
      gl.drawArrays(gl.LINES, 0, streaks * 2);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  return { skip, stop: () => { window.clearTimeout(giveUp); stop(); } };
}
