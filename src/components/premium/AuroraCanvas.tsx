"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a slow aurora of electric blue and violet over ink, drawn by a small
 * hand-written fragment shader (domain-warped noise). The light leans towards the pointer.
 *
 * - Renders at reduced resolution and stops when the hero is off screen or the tab is hidden.
 * - No WebGL → the CSS gradient underneath stays. Reduced motion → one still frame.
 */
const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 r;      // resolution
uniform float t;     // time, seconds
uniform vec2 m;      // pointer, 0..1
uniform vec3 ca;     // first hue
uniform vec3 cb;     // second hue
uniform float amt;   // overall strength

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.0; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec2 p = uv * vec2(r.x / r.y, 1.0) * 1.5;
  float s = t * 0.035;

  // Two layers of warping make the noise flow like silk instead of boiling.
  vec2 q = vec2(fbm(p + vec2(0.0, s)), fbm(p + vec2(5.2, 1.3) - s));
  vec2 w = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + s * 1.4), fbm(p + 3.0 * q + vec2(8.3, 2.8) - s));
  float f = fbm(p + 2.4 * w + (m - 0.5) * 0.6);

  vec3 ink    = vec3(0.027, 0.035, 0.059);
  vec3 ice    = mix(ca, vec3(1.0), 0.6);

  vec3 col = mix(ink, ca, smoothstep(0.42, 0.95, f) * 0.62 * amt);
  col = mix(col, cb, smoothstep(0.45, 1.0, w.x) * 0.50 * amt);
  col += ice * pow(smoothstep(0.62, 1.0, f), 3.0) * 0.30 * amt;

  // Soft light under the pointer.
  float d = distance(uv, m);
  col += vec3(0.30, 0.36, 0.80) * exp(-d * d * 10.0) * 0.14;

  // Keep the left side and the bottom calm, where the text sits.
  float calm = smoothstep(0.0, 0.75, uv.x) * 0.75 + 0.25;
  calm *= smoothstep(-0.15, 0.55, uv.y);
  col = mix(ink, col, calm);

  // Film grain.
  col += (hash(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * Every section of the site has its own shade, always inside the brand family.
 * a / b: the two hues; amount: strength; speed: how fast the silk flows.
 */
export const AURORA_TONES = {
  brand: { a: [0.2, 0.4, 1.0], b: [0.5, 0.32, 1.0], amount: 1, speed: 1 },
  web: { a: [0.18, 0.45, 1.0], b: [0.22, 0.78, 1.0], amount: 1, speed: 1 },
  automation: { a: [0.1, 0.5, 0.9], b: [0.15, 0.85, 0.75], amount: 0.95, speed: 1.1 },
  ai: { a: [0.48, 0.3, 1.0], b: [0.85, 0.35, 0.95], amount: 1, speed: 0.9 },
  seo: { a: [0.2, 0.48, 1.0], b: [0.3, 0.85, 0.5], amount: 0.95, speed: 1 },
  portfolio: { a: [0.3, 0.4, 1.0], b: [0.95, 0.45, 0.65], amount: 0.95, speed: 1 },
  about: { a: [0.42, 0.34, 1.0], b: [0.95, 0.58, 0.42], amount: 0.9, speed: 0.9 },
  contact: { a: [0.2, 0.42, 1.0], b: [0.15, 0.8, 0.55], amount: 0.9, speed: 0.9 },
  calculator: { a: [0.25, 0.45, 1.0], b: [0.95, 0.72, 0.3], amount: 0.9, speed: 1 },
  blog: { a: [0.3, 0.38, 0.95], b: [0.55, 0.45, 0.95], amount: 0.7, speed: 0.6 },
  legal: { a: [0.35, 0.45, 0.8], b: [0.45, 0.5, 0.85], amount: 0.5, speed: 0.45 },
} as const;
export type AuroraTone = keyof typeof AURORA_TONES;

export function AuroraCanvas({ tone = "brand" }: { tone?: AuroraTone }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // One triangle that covers the screen.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");
    const palette = AURORA_TONES[tone];
    gl.uniform3fv(gl.getUniformLocation(prog, "ca"), palette.a as unknown as number[]);
    gl.uniform3fv(gl.getUniformLocation(prog, "cb"), palette.b as unknown as number[]);
    gl.uniform1f(gl.getUniformLocation(prog, "amt"), palette.amount);

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    let visible = true;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      // Half resolution: the image is soft by nature, and this keeps the GPU cool.
      const scale = Math.min(devicePixelRatio || 1, 1.5) * 0.5;
      cv.width = Math.max(1, Math.round(cv.clientWidth * scale));
      cv.height = Math.max(1, Math.round(cv.clientHeight * scale));
      gl.viewport(0, 0, cv.width, cv.height);
    };

    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, calm ? 20 : ((now - start) / 1000) * palette.speed + 20);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      cv.classList.add("on");
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (!calm && !raf) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    play();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
    });
    io.observe(cv);

    const onMove = (e: PointerEvent) => {
      const rect = cv.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    };
    const onResize = () => {
      resize();
      if (calm) draw(performance.now());
    };
    const onVisibility = () => !document.hidden && play();
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [tone]);

  return <canvas ref={canvas} className="aurora" aria-hidden="true" />;
}
