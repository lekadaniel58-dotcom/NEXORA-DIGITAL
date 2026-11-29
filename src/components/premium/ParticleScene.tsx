"use client";

import { useEffect, useRef, useState } from "react";
import { AURORA_TONES, type AuroraTone } from "./AuroraCanvas";

/**
 * A live 3D object made of glowing particles, drawn with three.js and a small hand-written
 * shader. Every section of the site gets its own shape and its own shade:
 *
 *   orb      a breathing sphere that ripples like liquid metal (home, about)
 *   layers   stacked panels that pull apart when you hover (web development)
 *   network  hubs linked by lines, with pulses running along them (automation)
 *   brain    two hemispheres with folds and flickering synapses (AI)
 *   wave     a field of points rising like a growth curve (SEO)
 *   galaxy   a spiral whose inner arms turn faster than the outer ones (contact, blog)
 *   knot     a torus knot of light (portfolio, calculator)
 *
 * The object leans towards the pointer and turns slowly on its own. three.js is loaded only
 * when the scene is about to appear, the loop stops off screen, and with reduced motion one
 * still frame is drawn. The children (a static image) sit underneath and stay visible
 * whenever the scene cannot run.
 */
export type ParticleShape = "orb" | "layers" | "network" | "brain" | "wave" | "galaxy" | "knot";

const VERT = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uHover;
uniform float uWobble;
uniform float uSpread;
attribute vec3 aRand;
attribute vec3 aTo;
attribute float aMode;   // 0 static · 1 flow along a link · 2 wave · 3 galaxy swirl
attribute float aLayer;
varying float vGlow;
varying float vMix;

void main() {
  vec3 p = position;
  float t = uTime;

  if (aMode < 0.5) {
    // Liquid ripple over the surface.
    float w = sin(p.x * 3.1 + t * 0.9) * sin(p.y * 2.7 + t * 1.1) * sin(p.z * 3.3 + t * 0.7);
    p *= 1.0 + w * (uWobble + uHover * 0.08);
  } else if (aMode < 1.5) {
    // Pulses travel from one hub to the next.
    float k = fract(aRand.x + t * (0.18 + aRand.y * 0.12));
    p = mix(position, aTo, k);
  } else if (aMode < 2.5) {
    // A field that rises from left to right, rolling like a slow sea.
    p.y += sin(p.x * 2.2 + t * 0.9) * 0.12 + sin(p.z * 3.0 + t * 1.2) * 0.08 + p.x * 0.22;
  } else {
    // Galaxy: inner arms turn faster than the outer ones.
    float r = length(p.xz);
    float a = t * 0.22 / (r + 0.35);
    p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
  }

  // Stacked layers pull apart on hover.
  p.y += (aLayer - 1.5) * 0.12 * uSpread * (1.0 + uHover * 1.4);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float flicker = 0.75 + 0.25 * sin(t * (1.5 + aRand.z * 4.0) + aRand.x * 40.0);
  vGlow = (0.55 + aRand.z * 0.6) * flicker * (aMode > 0.5 && aMode < 1.5 ? 1.8 : 1.0);
  vMix = clamp(aRand.y * 0.7 + (p.y + 1.2) * 0.25, 0.0, 1.0);
  gl_PointSize = uSize * (0.55 + aRand.z) * (aMode > 0.5 && aMode < 1.5 ? 1.8 : 1.0) / -mv.z;
}`;

const FRAG = /* glsl */ `
uniform vec3 uColA;
uniform vec3 uColB;
varying float vGlow;
varying float vMix;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  vec3 col = mix(uColA, uColB, vMix);
  col = mix(col, vec3(1.0), 0.25 * a);  // a white-hot core
  gl_FragColor = vec4(col * vGlow, a * 0.9);
}`;

/* ---------- Shapes: each returns positions plus per-point data ---------- */

type Cloud = { pos: number[]; to: number[]; mode: number[]; layer: number[] };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function build(shape: ParticleShape, n: number): Cloud {
  const R = rng(4242 + shape.length * 97);
  const c: Cloud = { pos: [], to: [], mode: [], layer: [] };
  const add = (x: number, y: number, z: number, mode = 0, layer = 1.5, to: [number, number, number] = [x, y, z]) => {
    c.pos.push(x, y, z);
    c.to.push(...to);
    c.mode.push(mode);
    c.layer.push(layer);
  };
  const onSphere = () => {
    const u = R() * 2 - 1;
    const th = R() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    return [s * Math.cos(th), u, s * Math.sin(th)];
  };

  switch (shape) {
    case "orb": {
      for (let i = 0; i < n; i++) {
        const [x, y, z] = onSphere();
        const r = i % 7 === 0 ? 0.55 + R() * 0.35 : 1.05 + (R() - 0.5) * 0.05;
        add(x * r, y * r, z * r);
      }
      break;
    }
    case "layers": {
      // Four panels; points crowd towards the edges and along "circuit" lines.
      for (let i = 0; i < n; i++) {
        const layer = i % 4;
        let x = R() * 2 - 1;
        let z = R() * 2 - 1;
        const pick = R();
        if (pick < 0.35) {
          if (R() < 0.5) x = Math.sign(x) * (0.98 + R() * 0.02);
          else z = Math.sign(z) * (0.98 + R() * 0.02);
        } else if (pick < 0.55) {
          x = Math.round(x * 4) / 4 + (R() - 0.5) * 0.01;
        }
        add(x * 1.05, 0, z * 1.05, 0, layer);
      }
      break;
    }
    case "network": {
      const hubs: [number, number, number][] = [];
      for (let h = 0; h < 8; h++) {
        const [x, y, z] = onSphere();
        hubs.push([x * 1.3, y * 0.95, z * 1.3]);
      }
      hubs.push([0, 0, 0]);
      const links: [number, number][] = [];
      for (let a = 0; a < hubs.length - 1; a++) {
        links.push([a, hubs.length - 1]);
        links.push([a, (a + 1) % (hubs.length - 1)]);
      }
      const perHub = Math.floor(n * 0.4 / hubs.length);
      hubs.forEach(([hx, hy, hz], i) => {
        const size = i === hubs.length - 1 ? 0.22 : 0.12;
        for (let k = 0; k < perHub; k++) {
          const [x, y, z] = onSphere();
          const r = size * Math.cbrt(R());
          add(hx + x * r, hy + y * r, hz + z * r);
        }
      });
      const perLink = Math.floor(n * 0.6 / links.length);
      for (const [a, b] of links) {
        const A = hubs[a];
        const B = hubs[b];
        for (let k = 0; k < perLink; k++) {
          const flow = k % 6 === 0;
          const t = R();
          const p: [number, number, number] = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
          if (flow) add(A[0], A[1], A[2], 1, 1.5, B);
          else add(p[0], p[1], p[2], 0);
        }
      }
      break;
    }
    case "brain": {
      for (let i = 0; i < n; i++) {
        if (i % 25 === 0) {
          // brain stem
          const t = R();
          add((R() - 0.5) * 0.18, -0.55 - t * 0.55, -0.25 + (R() - 0.5) * 0.18);
          continue;
        }
        const side = i % 2 ? 1 : -1;
        const [x, y, z] = onSphere();
        const th = Math.atan2(z, x);
        const ph = Math.acos(y);
        const fold = 1 + 0.07 * Math.sin(th * 9 + ph * 4) * Math.sin(ph * 11) + 0.04 * Math.sin(th * 23);
        const shell = i % 6 === 0 ? 0.6 + R() * 0.35 : 1;
        const r = fold * shell;
        add(side * 0.52 + x * 0.55 * r, y * 0.72 * r + 0.08, z * 0.95 * r);
      }
      break;
    }
    case "wave": {
      const cols = Math.floor(Math.sqrt(n * 2));
      const rows = Math.floor(n / cols);
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++) add((i / (cols - 1)) * 3.2 - 1.6, -0.2, (j / (rows - 1)) * 1.6 - 0.8, 2);
      break;
    }
    case "galaxy": {
      const arms = 3;
      for (let i = 0; i < n; i++) {
        const r = Math.pow(R(), 0.7) * 1.7;
        const arm = (i % arms) * ((Math.PI * 2) / arms);
        const ang = arm + r * 2.4 + (R() - 0.5) * (0.5 / (r + 0.3));
        const spread = (R() - 0.5) * 0.12 * (1.8 - r);
        add(Math.cos(ang) * r + spread, (R() - 0.5) * 0.12 * (1.8 - r), Math.sin(ang) * r + spread, 3);
      }
      break;
    }
    case "knot": {
      const p = 2;
      const q = 3;
      for (let i = 0; i < n; i++) {
        const t = R() * Math.PI * 2;
        const rr = 0.75 + 0.28 * Math.cos(q * t);
        const cx = rr * Math.cos(p * t);
        const cy = rr * Math.sin(p * t);
        const cz = 0.28 * Math.sin(q * t);
        const [x, y, z] = onSphere();
        const tube = 0.09 * Math.cbrt(R());
        add(cx + x * tube, cy + y * tube, cz + z * tube);
      }
      break;
    }
  }
  return c;
}

/** Per shape: ripple strength, layer spread, resting tilt, point size, camera distance. */
const SETTINGS: Record<ParticleShape, { wobble: number; spread: number; tiltX: number; size: number; cam: number }> = {
  orb: { wobble: 0.08, spread: 0, tiltX: 0.15, size: 26, cam: 3.7 },
  layers: { wobble: 0.0, spread: 3.2, tiltX: 0.62, size: 22, cam: 4.3 },
  network: { wobble: 0.0, spread: 0, tiltX: 0.2, size: 26, cam: 3.6 },
  brain: { wobble: 0.015, spread: 0, tiltX: 0.1, size: 22, cam: 3.4 },
  wave: { wobble: 0, spread: 0, tiltX: 0.42, size: 22, cam: 3.9 },
  galaxy: { wobble: 0, spread: 0, tiltX: 0.95, size: 22, cam: 4.2 },
  knot: { wobble: 0.02, spread: 0, tiltX: 0.25, size: 24, cam: 3.8 },
};

export function ParticleScene({
  shape,
  tone = "brand",
  className = "",
  children,
}: {
  shape: ParticleShape;
  tone?: AuroraTone;
  className?: string;
  /** Static fallback shown when WebGL is not available. */
  children?: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "live" | "fallback">("idle");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const test = document.createElement("canvas").getContext("webgl");
      if (!test) {
        setState("fallback");
        return;
      }
      const THREE = await import("three");
      if (disposed) return;

      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = innerWidth < 768;
      const count = small ? 5000 : 9000;
      const set = SETTINGS[shape];
      const cloud = build(shape, count);
      const total = cloud.mode.length;

      const geo = new THREE.BufferGeometry();
      const rand = new Float32Array(total * 3);
      const R = rng(99);
      for (let i = 0; i < rand.length; i++) rand[i] = R();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(cloud.pos, 3));
      geo.setAttribute("aTo", new THREE.Float32BufferAttribute(cloud.to, 3));
      geo.setAttribute("aMode", new THREE.Float32BufferAttribute(cloud.mode, 1));
      geo.setAttribute("aLayer", new THREE.Float32BufferAttribute(cloud.layer, 1));
      geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 3));

      const palette = AURORA_TONES[tone];
      const uniforms = {
        uTime: { value: 0 },
        uSize: { value: set.size * Math.min(devicePixelRatio || 1, 1.75) * (small ? 0.9 : 1) },
        uHover: { value: 0 },
        uWobble: { value: set.wobble },
        uSpread: { value: set.spread },
        uColA: { value: new THREE.Color(palette.a[0], palette.a[1], palette.a[2]) },
        uColB: { value: new THREE.Color(palette.b[0], palette.b[1], palette.b[2]) },
      };
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      const group = new THREE.Group();
      group.add(points);
      group.rotation.x = set.tiltX;

      const scene = new THREE.Scene();
      scene.add(group);
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
      camera.position.set(0, 0, set.cam);

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
      } catch {
        setState("fallback");
        return;
      }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = "particles-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");
      el.appendChild(renderer.domElement);

      const resize = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();

      // Pointer: the object leans towards it; hovering wakes it up.
      const aim = { x: 0, y: 0, hover: 0 };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        aim.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        aim.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
        const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
        aim.hover = inside ? 1 : 0;
      };

      let visible = true;
      let raf = 0;
      let last = performance.now();
      let time = 0;
      const frame = (now: number) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt;
        uniforms.uTime.value = time;
        uniforms.uHover.value += (aim.hover - uniforms.uHover.value) * 0.06;
        group.rotation.y += dt * (shape === "galaxy" ? 0.04 : 0.12);
        const targetX = set.tiltX + aim.y * 0.25;
        group.rotation.x += (targetX - group.rotation.x) * 0.05;
        group.rotation.z += (-aim.x * 0.12 - group.rotation.z) * 0.05;
        group.position.x += (aim.x * 0.12 - group.position.x) * 0.05;
        renderer.render(scene, camera);
        if (!calm && visible && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      };

      if (calm) {
        uniforms.uTime.value = 2;
        renderer.render(scene, camera);
      } else play();
      setState("live");

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !calm) play();
      });
      io.observe(el);
      const onVis = () => !document.hidden && !calm && play();
      const onResize = () => {
        resize();
        if (calm) renderer.render(scene, camera);
      };
      addEventListener("pointermove", onMove, { passive: true });
      addEventListener("resize", onResize);
      document.addEventListener("visibilitychange", onVis);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        removeEventListener("pointermove", onMove);
        removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    };

    // Load three.js only when the scene is close to the screen.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start().catch(() => setState("fallback"));
      },
      { rootMargin: "300px" },
    );
    near.observe(el);

    return () => {
      disposed = true;
      near.disconnect();
      cleanup();
    };
  }, [shape, tone]);

  return (
    <div ref={box} className={`particles ${state === "live" ? "is-live" : ""} ${className}`}>
      {/* The static image stays underneath: visible without JavaScript or WebGL, faded out once the scene runs. */}
      {children && <div className="particles-fallback">{children}</div>}
    </div>
  );
}
