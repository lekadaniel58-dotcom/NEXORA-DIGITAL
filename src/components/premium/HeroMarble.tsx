"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/config/brand";
import { DROP, FRAGMENT, lift, VERTEX } from "./hero-marble-shader";

const TURN = 0.9; // seconds to go from one picture to the next

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/**
 * One huge glass marble in an opening. It falls in, mirrors `images[active]`, follows the pointer
 * with its light and rolls away as the page scrolls. It draws only while something moves, and the
 * picture under it stays in place without WebGL 2. Reduced motion gets one still frame.
 */
export function HeroMarble({ images, active = 0, day = false }: { images: string[]; active?: number; /** On a coloured page. */ day?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const want = useRef({ active, day });
  const wake = useRef(() => {});
  const sources = images.join("|");

  useEffect(() => {
    want.current = { active, day };
    wake.current();
  }, [active, day]);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const spot = section?.querySelector<HTMLElement>(".hero-spot");
    const gl = canvas?.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "high-performance" });
    if (!canvas || !section || !spot) return;
    const still = () => section.classList.add("still"); // show the picture instead
    if (!gl) return still();

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Hero marble:", gl.getProgramInfoLog(program));
      return still();
    }
    gl.useProgram(program);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const u = { center: at("uCenter"), radius: at("uRadius"), spin: at("uSpin"), light: at("uLight"), lift: at("uLift"), mix: at("uMix"), screen: at("uScreen"), day: at("uDay"), a: at("uA"), b: at("uB") };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(gl.getAttribLocation(program, "p"));
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);

    let raf = 0, visible = true, closed = false;
    let start = 0, screenAt = 0, last = 0, slow = 0, quality = 1;
    let place = { x: 0, y: 0, r: 1, w: 1, h: 1 };
    const light = { x: 0, y: 0, tx: 0, ty: 0 };
    let roll = 0;
    let from = want.current.active, to = from, turnAt = 0;
    let day = Number(want.current.day);

    const measure = () => {
      const s = section.getBoundingClientRect(), b = spot.getBoundingClientRect();
      place = { x: b.left - s.left + b.width / 2, y: b.top - s.top + b.height / 2, r: b.width / 2, w: s.width, h: s.height };
      const dpr = Math.min(devicePixelRatio, 1.75) * quality;
      const [w, h] = [Math.round(s.width * dpr), Math.round(s.height * dpr)];
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      start ||= now;
      const t = calm ? 99 : (now - start) / 1000;
      const k = canvas.width / place.w;
      light.x += (light.tx - light.x) * 0.08;
      light.y += (light.ty - light.y) * 0.08;
      // Scrolling rolls it to the right, out of the screen: distance travelled = angle times radius.
      const goal = calm ? 0 : clamp(scrollY / place.h) * (place.w - place.x + place.r * 1.2);
      roll += (goal - roll) * 0.2;
      const s = screenAt ? (now - screenAt) / 1000 : 0;
      if (want.current.active !== to) {
        from = to;
        to = want.current.active;
        turnAt = now;
      }
      const turn = calm || !turnAt ? 1 : clamp((now - turnAt) / 1000 / TURN);
      const dayGoal = Number(want.current.day);
      day = calm ? dayGoal : day + (dayGoal - day) * 0.12;
      const a = -roll / place.r - ease(clamp(t / DROP)) * 1.1 - (from + (to - from) * ease(turn)) * 0.9 + light.x * 0.25;
      const b = 0.5 + light.y * 0.2;
      const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
      gl.viewport(0, 0, canvas.width, canvas.height);
      const up = calm ? 0 : lift(t);
      gl.uniform2f(u.center, (place.x + roll) * k, canvas.height - (place.y - up * place.r) * k);
      gl.uniform1f(u.radius, place.r * k);
      gl.uniform1f(u.lift, up);
      gl.uniformMatrix3fv(u.spin, false, [ca, sa * cb, sa * sb, -sa, ca * cb, ca * sb, 0, -sb, cb]);
      gl.uniform2f(u.light, light.x, light.y);
      gl.uniform1f(u.screen, calm && screenAt ? 1 : ease(clamp(s / 0.9)));
      gl.uniform1i(u.a, from);
      gl.uniform1i(u.b, to);
      gl.uniform1f(u.mix, ease(turn));
      gl.uniform1f(u.day, day);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("on");

      // Weak graphics cards: fewer pixels before fewer frames.
      if (last && now - last > 34 && now - last < 400) slow++;
      last = now;
      if (slow > 12 && quality > 0.45) {
        slow = 0;
        quality *= 0.7;
        measure();
      }
      const moving = Math.abs(goal - roll) > 0.3 || Math.abs(light.tx - light.x) + Math.abs(light.ty - light.y) > 0.002;
      if (!calm && (t < DROP || (screenAt && s < 1) || turn < 1 || Math.abs(dayGoal - day) > 0.004 || moving)) kick();
      else last = 0;
    };
    const kick = () => {
      if (!raf && visible && !closed) raf = requestAnimationFrame(frame);
    };

    wake.current = kick;

    Promise.all(
      sources.split("|").map(async (src, i) => {
        const img = new Image();
        img.src = asset(`${src}.webp`);
        await img.decode();
        if (closed) return;
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }),
    ).then(() => {
      screenAt = performance.now();
      kick();
    }, () => {}); // without the pictures the marble simply mirrors the lights

    const onMove = (e: PointerEvent) => {
      if (calm || e.pointerType !== "mouse") return;
      light.tx = (e.clientX / innerWidth) * 2 - 1;
      light.ty = 1 - (e.clientY / innerHeight) * 2;
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    const ro = new ResizeObserver(measure);
    const lost = () => {
      closed = true;
      canvas.classList.remove("on");
      still();
    };
    io.observe(section);
    ro.observe(section);
    section.addEventListener("pointermove", onMove);
    addEventListener("scroll", kick, { passive: true });
    canvas.addEventListener("webglcontextlost", lost);
    measure();

    return () => {
      closed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointermove", onMove);
      removeEventListener("scroll", kick);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [sources]);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
