/**
 * Dot-grid background: a quiet fixed grid of dots behind every page.
 * Near the pointer the dots swell and warm from grey to plum to terracotta.
 * Self-contained, no dependencies, no network, nothing stored. Decorative only (aria-hidden).
 * Static on touch screens and when the visitor prefers reduced motion.
 */
(function () {
  "use strict";
  if (document.getElementById("dot-bg") || !document.body) return;

  const canvas = document.createElement("canvas");
  canvas.id = "dot-bg";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const cx = canvas.getContext("2d");
  if (!cx) { canvas.remove(); return; }

  const STEP = 30;
  const RADIUS = 120;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");

  let W = 0, H = 0, dpr = 1, mx = -9999, my = -9999, frame = 0;

  function paint() {
    frame = 0;
    cx.clearRect(0, 0, W, H);
    for (let x = STEP / 2; x < W; x += STEP) {
      for (let y = STEP / 2; y < H; y += STEP) {
        const dx = x - mx, dy = y - my;
        const k = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / RADIUS);
        cx.beginPath();
        cx.arc(x, y, 1.3 + k * 2.6, 0, 6.2832);
        if (k > 0.5) cx.fillStyle = "rgba(201, 130, 105, " + (0.35 + k * 0.4).toFixed(2) + ")";
        else if (k > 0.1) cx.fillStyle = "rgba(156, 134, 153, " + (0.25 + k * 0.5).toFixed(2) + ")";
        else cx.fillStyle = "rgba(112, 102, 94, 0.5)";
        cx.fill();
      }
    }
  }

  function schedule() { if (!frame) frame = requestAnimationFrame(paint); }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    schedule();
  }

  window.addEventListener("resize", resize);
  if (!reduceMotion.matches && finePointer.matches) {
    document.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; schedule(); }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { mx = my = -9999; schedule(); });
  }
  resize();
})();
