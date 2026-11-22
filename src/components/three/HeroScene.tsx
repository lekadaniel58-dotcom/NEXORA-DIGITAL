"use client";

import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
  DodecahedronGeometry,
  CanvasTexture,
  Sprite,
  SpriteMaterial,
  type Material,
} from "three";

/* Ashima 3D simplex noise (MIT) — compact */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const coreVertex = /* glsl */ `
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${NOISE}
void main(){
  float n = snoise(normal * 1.6 + vec3(uTime * 0.22));
  float n2 = snoise(normal * 3.4 - vec3(uTime * 0.15)) * 0.35;
  float d = (n + n2) * 0.16;
  vNoise = n;
  vec3 pos = position + normal * d;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const coreFragment = /* glsl */ `
uniform vec3 uBlue;
uniform vec3 uViolet;
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
  vec3 base = mix(uBlue, uViolet, smoothstep(-0.6, 0.8, vNoise + sin(uTime*0.4)*0.2));
  vec3 col = base * (0.22 + 0.7 * fres) + vec3(0.75, 0.8, 1.0) * pow(fres, 4.0) * 0.45;
  float bands = smoothstep(0.92, 1.0, sin(vNoise * 22.0 + uTime * 1.2)) * 0.25;
  col += base * bands;
  gl_FragColor = vec4(col, 0.7 + fres * 0.3);
}`;

const pointsVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uSize;
attribute float aScale;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.6 + 0.4 * sin(uTime * 1.4 + aScale * 40.0);
  gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / -mv.z) * tw;
  vColor = aColor;
  vAlpha = tw;
}`;

const pointsFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, a * a * vAlpha);
}`;

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const lowPower = small || (navigator.hardwareConcurrency || 8) <= 4;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: !lowPower, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // WebGL unavailable: the CSS fallback stays visible.
    }
    const pixelRatio = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    mount.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const blue = new Color("#386BFF");
    const violet = new Color("#8757FF");

    const root = new Group();
    const rig = new Group();
    root.add(rig);
    scene.add(root);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

    // 1. Living core (noise-displaced, fresnel-lit)
    const coreMat = track(
      new ShaderMaterial({
        vertexShader: coreVertex,
        fragmentShader: coreFragment,
        uniforms: { uTime: { value: 0 }, uBlue: { value: blue }, uViolet: { value: violet } },
        transparent: true,
        depthWrite: false,
      }),
    );
    const core = new Mesh(track(new IcosahedronGeometry(1.25, lowPower ? 14 : 40)), coreMat);
    rig.add(core);

    // Soft volumetric halo (sprite with a radial-gradient texture)
    const haloCanvas = document.createElement("canvas");
    haloCanvas.width = haloCanvas.height = 128;
    const hctx = haloCanvas.getContext("2d")!;
    const grad = hctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(170,150,255,0.85)");
    grad.addColorStop(0.35, "rgba(110,100,255,0.35)");
    grad.addColorStop(1, "rgba(56,107,255,0)");
    hctx.fillStyle = grad;
    hctx.fillRect(0, 0, 128, 128);
    const haloTex = track(new CanvasTexture(haloCanvas));
    const glow = new Sprite(track(new SpriteMaterial({ map: haloTex, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.55 })));
    glow.scale.setScalar(5.2);
    root.add(glow);

    // 2. Geodesic wire shell with luminous nodes
    const shellGeo = track(new IcosahedronGeometry(2.05, 1));
    const shell = new LineSegments(
      track(new EdgesGeometry(shellGeo)),
      track(new LineBasicMaterial({ color: "#5d82ff", transparent: true, opacity: 0.38, blending: AdditiveBlending, depthWrite: false })),
    );
    rig.add(shell);

    const nodeGeo = track(new BufferGeometry());
    const nodePos = shellGeo.getAttribute("position").array as Float32Array;
    // dedupe vertices
    const seen = new Set<string>();
    const nodes: number[] = [];
    for (let i = 0; i < nodePos.length; i += 3) {
      const k = `${nodePos[i].toFixed(3)},${nodePos[i + 1].toFixed(3)},${nodePos[i + 2].toFixed(3)}`;
      if (!seen.has(k)) {
        seen.add(k);
        nodes.push(nodePos[i], nodePos[i + 1], nodePos[i + 2]);
      }
    }
    nodeGeo.setAttribute("position", new BufferAttribute(new Float32Array(nodes), 3));
    const nodeCount = nodes.length / 3;
    const nodeScale = new Float32Array(nodeCount).map(() => 0.9 + Math.random() * 0.8);
    const nodeColor = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const c = Math.random() > 0.5 ? new Color("#ffffff") : violet;
      nodeColor.set([c.r, c.g, c.b], i * 3);
    }
    nodeGeo.setAttribute("aScale", new BufferAttribute(nodeScale, 1));
    nodeGeo.setAttribute("aColor", new BufferAttribute(nodeColor, 3));
    const pointsMatShared = {
      vertexShader: pointsVertex,
      fragmentShader: pointsFragment,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    };
    const nodeMat = track(
      new ShaderMaterial({ ...pointsMatShared, uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio }, uSize: { value: 120 } } }),
    );
    rig.add(new Points(nodeGeo, nodeMat));

    // 3. Outer counter-rotating dodecahedron frame
    const outer = new LineSegments(
      track(new EdgesGeometry(track(new DodecahedronGeometry(2.9, 0)))),
      track(new LineBasicMaterial({ color: "#8757FF", transparent: true, opacity: 0.16, blending: AdditiveBlending, depthWrite: false })),
    );
    rig.add(outer);

    // 4. Orbital rings
    const rings: Mesh[] = [];
    const ringDefs = [
      { r: 2.55, tilt: [1.25, 0.2, 0], color: "#386BFF", op: 0.55 },
      { r: 3.15, tilt: [1.0, -0.6, 0.3], color: "#8757FF", op: 0.4 },
      { r: 3.7, tilt: [1.45, 0.7, -0.2], color: "#9db3ff", op: 0.22 },
    ];
    for (const d of ringDefs) {
      const ring = new Mesh(
        track(new TorusGeometry(d.r, 0.008, 6, lowPower ? 120 : 220)),
        track(new MeshBasicMaterial({ color: d.color, transparent: true, opacity: d.op, blending: AdditiveBlending, depthWrite: false })),
      );
      ring.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2]);
      rings.push(ring);
      rig.add(ring);
    }

    // Satellites travelling on the rings
    const satGeo = track(new SphereGeometry(0.06, 12, 12));
    const satellites = ringDefs.map((d, i) => {
      const m = new Mesh(satGeo, track(new MeshBasicMaterial({ color: i === 1 ? "#c8b6ff" : "#ffffff" })));
      rings[i].add(m);
      return { mesh: m, r: d.r, speed: 0.35 + i * 0.12, phase: i * 2.1 };
    });

    // 5. Particle field
    const count = lowPower ? 500 : 1600;
    const pGeo = track(new BufferGeometry());
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const white = new Color("#dfe6ff");
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.pow(Math.random(), 0.7) * 9;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.4;
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.8;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 2;
      scl[i] = 0.25 + Math.random() * 0.9;
      const c = Math.random();
      const cc = c < 0.45 ? blue : c < 0.8 ? violet : white;
      col.set([cc.r, cc.g, cc.b], i * 3);
    }
    pGeo.setAttribute("position", new BufferAttribute(pos, 3));
    pGeo.setAttribute("aScale", new BufferAttribute(scl, 1));
    pGeo.setAttribute("aColor", new BufferAttribute(col, 3));
    const pMat = track(
      new ShaderMaterial({ ...pointsMatShared, uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio }, uSize: { value: 70 } } }),
    );
    const field = new Points(pGeo, pMat);
    scene.add(field);

    /* ---------- Layout & interaction ---------- */
    let width = 0;
    let height = 0;
    const layout = () => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const wide = camera.aspect > 1.15;
      root.position.set(wide ? 2.35 : 0, wide ? 0 : 2.1, 0);
      root.scale.setScalar(wide ? 1 : 0.62);
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(mount);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let scrollP = 0;
    const onScroll = () => {
      scrollP = Math.min(window.scrollY / Math.max(height, 1), 1.2);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---------- Loop ---------- */
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let t = 0;
    let readySent = false;

    const minFrame = lowPower ? 1000 / 31 : 0; // ~30 fps cap on low-power devices
    const frame = (now: number) => {
      if (minFrame && now - last < minFrame && readySent) {
        if (visible && !reduceMotion) raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      coreMat.uniforms.uTime.value = t;
      nodeMat.uniforms.uTime.value = t;
      pMat.uniforms.uTime.value = t;

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      rig.rotation.y = t * 0.12 + pointer.x * 0.45;
      rig.rotation.x = Math.sin(t * 0.2) * 0.12 + pointer.y * 0.3;
      shell.rotation.y = t * 0.05;
      outer.rotation.set(-t * 0.04, -t * 0.07, 0);
      rings[0].rotation.z = t * 0.18;
      rings[1].rotation.z = -t * 0.12;
      rings[2].rotation.z = t * 0.08;
      for (const s of satellites) {
        const a = t * s.speed + s.phase;
        s.mesh.position.set(Math.cos(a) * s.r, Math.sin(a) * s.r, 0);
      }
      glow.scale.setScalar(5.2 * (1 + Math.sin(t * 1.6) * 0.05));
      field.rotation.y = t * 0.015 + pointer.x * 0.08;
      field.rotation.x = pointer.y * 0.05;

      // cinematic scroll exit
      root.rotation.x = scrollP * 0.6;
      root.position.z = -scrollP * 3;
      camera.position.x = pointer.x * 0.35;
      camera.position.y = -pointer.y * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!readySent) {
        readySent = true;
        onReady?.();
      }
      if (visible && !reduceMotion) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => cancelAnimationFrame(raf);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && document.visibilityState === "visible";
        if (visible) start();
        else stop();
      },
      { threshold: 0.01 },
    );
    io.observe(mount);
    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduceMotion) {
      t = 2;
      requestAnimationFrame(frame);
    } else start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      for (const d of disposables) d.dispose();
      scene.traverse((o) => {
        const m = (o as Mesh).material as Material | Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={mountRef} className="absolute inset-0" />;
}
