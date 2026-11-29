/**
 * Contact card: a photo ID card that tilts with the pointer and flips to show contact links.
 * Self-contained, no dependencies, no network. Text is set with textContent (never as HTML).
 * Exposes: window.initIdCard(root, data, assetPrefix)
 *
 * Accessibility: the hidden face is inert (links not focusable), a real button flips the card,
 * and tilt/flip animation is disabled when the visitor prefers reduced motion.
 */
(function () {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(href, text, className, external) {
    const a = el("a", className, text);
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  function initIdCard(root, data, assetPrefix) {
    if (!root || !data) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    const stage = el("div", "idcard-stage");
    const card = el("div", "idcard");

    // ---- Front
    const front = el("div", "idcard-face idcard-front");
    const photo = el("img", "idcard-photo");
    photo.src = (assetPrefix || "") + data.photo;
    photo.alt = data.photoAlt || "";
    photo.width = 600;
    photo.height = 750;
    photo.decoding = "async";
    const info = el("div", "idcard-info");
    info.append(
      el("div", "idcard-name", data.name),
      el("div", "idcard-role", data.role),
      el("div", "idcard-line", data.institution),
      el("div", "idcard-line", data.city)
    );
    const top = el("div", "idcard-top");
    top.append(photo, info);
    const bars = el("div", "idcard-bars");
    bars.setAttribute("aria-hidden", "true");
    [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1].forEach(w => {
      const b = el("span");
      b.style.width = w + "px";
      bars.appendChild(b);
    });
    front.append(top, link(data.github.url, data.github.label, "idcard-github", true), bars);

    // ---- Back
    const back = el("div", "idcard-face idcard-back");
    back.append(
      el("div", "idcard-back-label", "GET IN TOUCH"),
      link("mailto:" + data.email, data.email, "idcard-back-link", false),
      link(data.linkedin.url, data.linkedin.label, "idcard-back-link idcard-back-link-muted", true)
    );

    card.append(front, back);
    stage.appendChild(card);

    const flipBtn = el("button", "btn btn-secondary idcard-flip", "Flip card");
    flipBtn.type = "button";
    flipBtn.setAttribute("aria-pressed", "false");
    flipBtn.setAttribute("aria-label", "Flip the card to show contact details");

    let flipped = false;

    function setFaces() {
      front.inert = flipped;
      back.inert = !flipped;
      front.setAttribute("aria-hidden", String(flipped));
      back.setAttribute("aria-hidden", String(!flipped));
      flipBtn.setAttribute("aria-pressed", String(flipped));
      flipBtn.setAttribute("aria-label", flipped ? "Flip the card back to the front" : "Flip the card to show contact details");
      flipBtn.textContent = flipped ? "Show front" : "Flip card";
    }

    function setTilt(rx, ry) {
      card.style.setProperty("--rx", rx.toFixed(2) + "deg");
      card.style.setProperty("--ry", ry.toFixed(2) + "deg");
    }

    flipBtn.addEventListener("click", () => {
      flipped = !flipped;
      card.classList.toggle("is-flipped", flipped);
      card.classList.add("is-flipping");
      setTilt(0, 0);
      setFaces();
    });

    stage.addEventListener("pointermove", (e) => {
      if (reduceMotion.matches || !finePointer.matches) return;
      card.classList.remove("is-flipping");
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setTilt(-y * 14, x * 18);
    });
    stage.addEventListener("pointerleave", () => {
      card.classList.add("is-flipping");
      setTilt(0, 0);
    });

    setFaces();
    root.replaceChildren(stage, flipBtn);
  }

  window.initIdCard = initIdCard;
})();
