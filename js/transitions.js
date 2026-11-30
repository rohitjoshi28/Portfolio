/**
 * Rohit Joshi — Portfolio Page Transition Engine
 * Supports 5 Transitions:
 *  1. split   — Split-page Reveal
 *  2. terminal — Terminal Route
 *  3. decode   — Title Decode
 *  4. iris     — Iris Portal
 *  5. glitch   — Digital Glitch
 *
 * Provides:
 *  - Adaptive smart routing based on target section
 *  - User-configurable motion mode saved in localStorage
 *  - Entrance reveal on destination page (via sessionStorage)
 *  - Full prefers-reduced-motion accessibility support
 */

(function () {
  "use strict";

  const STORAGE_KEY_MODE = "rj_portfolio_motion_mode";
  const STORAGE_KEY_ACTIVE = "rj_active_transition";

  // Automatically clear any legacy locked preference from removed switcher
  try {
    localStorage.removeItem(STORAGE_KEY_MODE);
  } catch (e) {}

  const DURATIONS = {
    split: 1050,
    terminal: 1100,
    decode: 1150,
    iris: 1000,
    glitch: 900
  };

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function getSavedMode() {
    // Pure adaptive smart route by default
    return "adaptive";
  }

  function setSavedMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEY_MODE, mode);
    } catch (e) {}
  }

  function resolveTargetInfo(url) {
    let cleanPath = "";
    try {
      const parsed = new URL(url, window.location.href);
      cleanPath = (parsed.pathname + parsed.search + parsed.hash).toLowerCase();
    } catch (e) {
      cleanPath = String(url).toLowerCase();
    }

    if (cleanPath.includes("project")) {
      return { id: "projects", name: "Projects", defaultType: "terminal" };
    }
    if (cleanPath.includes("contribution")) {
      return { id: "contributions", name: "Contributions", defaultType: "glitch" };
    }
    if (cleanPath.includes("about")) {
      return { id: "about", name: "About & Background", defaultType: "split" };
    }
    if (cleanPath.includes("learning")) {
      return { id: "learning", name: "Learning & Skills", defaultType: "decode" };
    }
    if (cleanPath.includes("connect")) {
      return { id: "connect", name: "Contact & Connect", defaultType: "iris" };
    }
    if (cleanPath.includes("transition")) {
      return { id: "transitions", name: "Motion Lab / 05", defaultType: "glitch" };
    }

    // Default Home
    return { id: "home", name: "Home / Overview", defaultType: "split" };
  }

  function getOverlayEl() {
    let overlay = document.getElementById("site-transition-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "site-transition-overlay";
      overlay.setAttribute("aria-hidden", "true");
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function renderOverlayMarkup(type, targetName, targetRoute) {
    switch (type) {
      case "split":
        return `
          <div class="overlay-split" id="active-split">
            <div class="split-panel split-left"></div>
            <div class="split-panel split-right"></div>
            <div class="split-badge">NEXT CHAPTER · ${escapeHtml(targetName.toUpperCase())}</div>
          </div>
        `;
      case "terminal":
        const cmdRoute = targetRoute.startsWith("/") ? targetRoute : "/" + targetRoute;
        return `
          <div class="overlay-terminal" id="active-terminal">
            <div class="terminal-box">
              <div class="terminal-prompt">
                <span>$ route --to ${escapeHtml(cmdRoute)}</span>
                <span class="terminal-cursor">_</span>
              </div>
              <div class="terminal-progress"></div>
            </div>
          </div>
        `;
      case "decode":
        return `
          <div class="overlay-decode" id="active-decode">
            <div class="decode-inner">
              <h2 class="decode-heading">${escapeHtml(targetName)}</h2>
              <div class="decode-line"></div>
            </div>
          </div>
        `;
      case "iris":
        return `
          <div class="overlay-iris" id="active-iris">
            <div class="iris-circle"></div>
          </div>
        `;
      case "glitch":
        return `
          <div class="overlay-glitch" id="active-glitch">
            <div class="glitch-text">${escapeHtml(targetName)} // ${escapeHtml(targetName)}</div>
          </div>
        `;
      default:
        return "";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  let isNavigating = false;

  function navigateWithTransition(destination, forcedType) {
    if (isNavigating) return;

    const mode = getSavedMode();
    if (mode === "off" || prefersReducedMotion()) {
      window.location.assign(destination);
      return;
    }

    const targetInfo = resolveTargetInfo(destination);
    const transitionType = forcedType || (mode === "adaptive" ? targetInfo.defaultType : mode);

    if (!DURATIONS[transitionType]) {
      window.location.assign(destination);
      return;
    }

    isNavigating = true;
    const overlay = getOverlayEl();
    const duration = DURATIONS[transitionType];

    // Store transition state for entrance reveal
    try {
      sessionStorage.setItem(STORAGE_KEY_ACTIVE, JSON.stringify({
        type: transitionType,
        targetName: targetInfo.name,
        targetRoute: targetInfo.id,
        timestamp: Date.now()
      }));
    } catch (e) {}

    overlay.innerHTML = renderOverlayMarkup(transitionType, targetInfo.name, targetInfo.id);
    overlay.classList.add("is-active");

    const inner = overlay.querySelector(".overlay-" + transitionType);

    // Trigger run animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (inner) inner.classList.add("run");
      });
    });

    // Dim existing page content in parallel
    const main = document.getElementById("main-content");
    if (main) {
      main.style.transition = `opacity ${duration * 0.8}ms ease`;
      main.style.opacity = "0.2";
    }

    window.setTimeout(() => {
      window.location.assign(destination);
    }, duration);

    // Failsafe in case browser aborts navigation
    window.setTimeout(() => {
      isNavigating = false;
      if (overlay) overlay.classList.remove("is-active");
      if (main) main.style.opacity = "1";
    }, duration + 3000);
  }

  function checkEntranceReveal() {
    if (prefersReducedMotion()) return;

    let saved = null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY_ACTIVE);
      if (raw) {
        saved = JSON.parse(raw);
        sessionStorage.removeItem(STORAGE_KEY_ACTIVE);
      }
    } catch (e) {}

    if (!saved || !saved.type) return;

    // Discard if older than 5 seconds
    if (Date.now() - (saved.timestamp || 0) > 5000) return;

    const overlay = getOverlayEl();
    overlay.innerHTML = renderOverlayMarkup(saved.type, saved.targetName || "", saved.targetRoute || "");
    overlay.classList.add("is-active");

    const inner = overlay.querySelector(".overlay-" + saved.type);
    if (!inner) {
      overlay.classList.remove("is-active");
      return;
    }

    // Set to completed state first
    inner.classList.add("run");

    requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (saved.type === "split") {
          inner.classList.add("part");
        } else if (saved.type === "terminal") {
          inner.classList.add("exit");
        } else if (saved.type === "iris") {
          inner.classList.add("exit");
        } else {
          inner.style.transition = "opacity 0.45s ease";
          inner.style.opacity = "0";
        }

        window.setTimeout(() => {
          overlay.classList.remove("is-active");
          overlay.innerHTML = "";
        }, 780);
      }, 150);
    });
  }

  function isInternalNavigationLink(anchor) {
    if (!anchor || !anchor.getAttribute("href")) return false;
    if (anchor.hasAttribute("download")) return false;
    if (anchor.target && anchor.target !== "_self") return false;

    const href = anchor.getAttribute("href");
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) {
      return false;
    }

    let url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch (err) {
      return false;
    }

    const isSameDomain = (url.protocol === window.location.protocol) && (
      url.protocol === "file:" || url.origin === window.location.origin
    );
    if (!isSameDomain) return false;
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      return false;
    }

    return true;
  }

  function initLinkListeners() {
    document.addEventListener("click", function (event) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target.closest("a[href]");
      if (!isInternalNavigationLink(anchor)) return;

      event.preventDefault();
      const forcedType = anchor.getAttribute("data-transition") || null;
      navigateWithTransition(anchor.href, forcedType);
    });
  }

  // Public API
  window.PortfolioTransitions = {
    navigate: navigateWithTransition,
    getSavedMode: getSavedMode,
    setSavedMode: setSavedMode,
    prefersReducedMotion: prefersReducedMotion
  };

  // Init on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      checkEntranceReveal();
      initLinkListeners();
    });
  } else {
    checkEntranceReveal();
    initLinkListeners();
  }
})();
