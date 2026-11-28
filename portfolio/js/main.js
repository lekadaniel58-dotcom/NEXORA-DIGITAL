const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.getElementById("yr").textContent = new Date().getFullYear();

// reveal on scroll
const els = document.querySelectorAll("[data-r], .big");
if (calm || !("IntersectionObserver" in window)) {
  els.forEach((e) => e.classList.add("on"));
} else {
  const io = new IntersectionObserver((list) => {
    list.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  els.forEach((e) => io.observe(e));
  requestAnimationFrame(() => document.querySelector(".big").classList.add("on"));
}

// scroll-linked bits: the real site scrolls inside its frame, margin line grows, photo straightens
const jobs = [...document.querySelectorAll(".job")];
const pic = document.querySelector(".pic");
const hdr = document.querySelector(".top");
let lastY = 0, ticking = false;

const clamp = (v) => Math.max(0, Math.min(1, v));
const progress = (el) => {
  const r = el.getBoundingClientRect();
  return clamp((innerHeight - r.top) / (innerHeight + r.height));
};

function frame() {
  ticking = false;
  const y = scrollY;
  hdr.classList.toggle("line", y > 10);
  hdr.classList.toggle("away", y > lastY && y > 400);
  lastY = y;
  if (calm) return;

  for (const j of jobs) {
    const p = progress(j);
    j.querySelector(".meta").style.setProperty("--p", clamp(p * 1.6 - 0.2).toFixed(3));
    const win = j.querySelector(".win"), img = win.querySelector("img");
    const max = img.offsetHeight - win.offsetHeight;
    if (max > 0) img.style.setProperty("--s", (clamp(p * 1.5 - 0.25) * max).toFixed(1));
  }
  if (pic) pic.style.setProperty("--p", clamp(progress(pic) * 2 - 0.3).toFixed(3));
}

addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(frame); }
}, { passive: true });
addEventListener("resize", frame);
addEventListener("load", frame);
frame();

// cursor dot, only with a real mouse
const dot = document.querySelector(".dot");
if (!calm && matchMedia("(pointer: fine)").matches) {
  let mx = 0, my = 0, dx = 0, dy = 0;
  addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.classList.add("on");
    dot.classList.toggle("big", !!e.target.closest("a, button, .shot"));
  });
  document.addEventListener("mouseleave", () => dot.classList.remove("on"));
  (function loop() {
    dx += (mx - dx) * 0.2; dy += (my - dy) * 0.2;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;
    requestAnimationFrame(loop);
  })();
}
