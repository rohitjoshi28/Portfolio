/**
 * Hero "run": the headline is shown as the output of two Python print() calls.
 * The real headline text stays in the DOM (readable by screen readers and search engines);
 * the typed prompt lines are decorative (aria-hidden). With reduced motion, everything shows instantly.
 * Exposes: window.initHeroRun(titleElement)
 */
(function () {
  "use strict";

  function initHeroRun(title) {
    if (!title) return;
    const bold = title.querySelector(".hero-title-bold");
    const italic = title.querySelector(".hero-title-italic");
    if (!bold || !italic) return;

    const steps = [
      { out: bold, code: '>>> print("Learning to build.")' },
      { out: italic, code: '>>> print("Building to learn.")' }
    ];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prompts = steps.map((s) => {
      const p = document.createElement("span");
      p.className = "hero-prompt";
      p.setAttribute("aria-hidden", "true");
      p.textContent = reduce ? s.code : "";
      title.insertBefore(p, s.out);
      if (!reduce) s.out.classList.add("is-pending");
      return p;
    });
    if (reduce) return;

    let cancelled = false;
    const reveal = (out) => { out.classList.remove("is-pending"); out.classList.add("is-shown"); };
    // Safety net: if anything stalls, show the real headline anyway.
    const safety = setTimeout(() => {
      cancelled = true;
      steps.forEach((s, i) => { prompts[i].textContent = s.code; reveal(s.out); });
    }, 6000);

    function type(el, text, done) {
      let i = 0;
      (function tick() {
        if (cancelled) return;
        el.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(tick, 24);
        else setTimeout(done, 220);
      })();
    }

    type(prompts[0], steps[0].code, () => {
      reveal(steps[0].out);
      setTimeout(() => type(prompts[1], steps[1].code, () => {
        reveal(steps[1].out);
        clearTimeout(safety);
      }), 380);
    });
  }

  window.initHeroRun = initHeroRun;
})();
