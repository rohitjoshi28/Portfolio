/**
 * Rohit Joshi — Personal Portfolio Renderer
 * Renders global navigation, footer, and page-specific content
 * from window.PORTFOLIO_CONTENT based on document.body.dataset.page.
 */

const PAGE_TRANSITION_MS = 180;
const NAVIGATION_FAILSAFE_MS = 600;
const GITHUB_PROFILE_URL = "https://github.com/rohitjoshi28";
const GITHUB_REPO_URL = "https://github.com/rohitjoshi28/projects";
const GITHUB_URL = GITHUB_REPO_URL;
const SITE_PAGES = {
  home: "index.html",
  about: "about/index.html",
  learning: "learning/index.html",
  journey: "journey/index.html",
  projects: "projects/index.html",
  connect: "connect/index.html"
};
const GITHUB_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.68 7.68 0 0 1 8 3.77c.68.003 1.36.092 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;
const LINKEDIN_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M14.82 0H1.18C.53 0 0 .52 0 1.15v13.7C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.15V1.15C16 .52 15.47 0 14.82 0zM4.74 13.65H2.37V6h2.37v7.65zM3.56 4.96a1.37 1.37 0 1 1 0-2.75 1.37 1.37 0 0 1 0 2.75zM13.63 13.65h-2.37V9.93c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.78H6.22V6h2.27v1.04h.03c.32-.6 1.09-1.24 2.24-1.24 2.4 0 2.84 1.58 2.84 3.63v4.22z"/></svg>`;
const EMAIL_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2zM1.5 4.027V3.75a.25.25 0 0 1 .25-.25h12.5a.25.25 0 0 1 .25.25v.277L8.13 8.04a.25.25 0 0 1-.26 0L1.5 4.027zm0 1.878 5.62 3.59c.45.287 1.01.287 1.46 0l5.62-3.59v6.345a.25.25 0 0 1-.25.25H1.75a.25.25 0 0 1-.25-.25V5.905z"/></svg>`;

let isNavigating = false;

document.addEventListener("DOMContentLoaded", () => {
  const content = window.PORTFOLIO_CONTENT;
  if (!content) {
    console.error("Portfolio: window.PORTFOLIO_CONTENT is not defined.");
    return;
  }

  const page = document.body.dataset.page || "home";
  const isSubpage = page !== "home";

  renderHeader(content.brand, content.navigation, page, isSubpage);
  renderFooter(content.brand, content.connect?.social);

  switch (page) {
    case "home":
      renderHome(content.home, content.brand, isSubpage);
      break;
    case "about":
      renderAbout(content.about);
      break;
    case "learning":
      renderLearning(content.learning);
      break;
    case "journey":
      renderJourney(content.journey);
      break;
    case "projects":
      renderProjects(content.projects);
      break;
    case "connect":
      renderConnect(content.connect);
      break;
  }

  fixNameJ();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fixNameJ);
    document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", fixNameJ);
  }

  initMobileNav();
  initPageTransitions();
  initScrollReveal();
  playPageEnter();
});

window.addEventListener("pageshow", (event) => {
  isNavigating = false;
  const main = document.getElementById("main-content");
  if (main) {
    main.classList.remove("page-leaving");
  }
  if (event.persisted) {
    playPageEnter();
  }
});

function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


/**
 * Escape a person's name and wrap the capital "J" of "Joshi" in a span,
 * so its alignment and spacing can be corrected in CSS.
 */
function formatName(name) {
  return escapeHtml(name).replace(/\bJ(?=oshi\b)/g, '<span class="name-j">J</span>');
}


/**
 * Make the "J" in the author name sit on the baseline.
 * Measures the glyph in the font actually in use; if it descends below the
 * baseline it is scaled/shifted to span baseline -> cap height instead.
 */
function fixNameJ() {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return;

  document.querySelectorAll(".name-j").forEach((el) => {
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);
    if (!size) return;

    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    const j = ctx.measureText("J");
    const h = ctx.measureText("H");
    if (j.actualBoundingBoxAscent === undefined || j.fontBoundingBoxAscent === undefined) return;

    const asc = j.actualBoundingBoxAscent / size;
    const desc = j.actualBoundingBoxDescent / size;
    const cap = h.actualBoundingBoxAscent / size;

    if (desc < 0.02 || !cap) {
      el.style.removeProperty("--j-shift");
      el.style.removeProperty("--j-scale");
      el.style.removeProperty("--j-origin");
      return;
    }

    const fontAsc = j.fontBoundingBoxAscent / size;
    const fontDesc = j.fontBoundingBoxDescent / size;
    const baselineFromTop = (1 - (fontAsc + fontDesc)) / 2 + fontAsc; // in em, box height = 1em
    const scale = cap / (asc + desc);

    el.style.setProperty("--j-scale", scale.toFixed(4));
    el.style.setProperty("--j-shift", (-scale * desc).toFixed(4) + "em");
    el.style.setProperty("--j-origin", (baselineFromTop * 100).toFixed(2) + "%");
  });
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Build an explicit HTML document path for multi-page navigation.
 * Root pages use sibling/child files; nested pages use ../ to reach siblings.
 */
function resolveUrl(targetId, isSubpage) {
  const prefix = isSubpage ? "../" : "";
  if (!targetId || targetId === "home") {
    return prefix + "index.html";
  }
  return prefix + targetId + "/index.html";
}

function renderHeader(brand, navigation, currentPage, isSubpage) {
  const headerEl = document.getElementById("site-header");
  if (!headerEl) return;

  const author = brand.author || "Rohit Joshi";
  const monogram = brand.monogram || "RJ";
  const homeHref = resolveUrl("home", isSubpage);

  const desktopNavLinks = (navigation || []).map(item => {
    const href = resolveUrl(item.id, isSubpage);
    const isActive = item.id === currentPage;
    return `
      <a href="${escapeHtml(href)}" class="nav-link ${isActive ? "active" : ""}"${isActive ? ' aria-current="page"' : ""}>
        ${escapeHtml(item.label)}
      </a>
    `;
  }).join("");

  const mobileNavLinks = (navigation || []).map(item => {
    const href = resolveUrl(item.id, isSubpage);
    const isActive = item.id === currentPage;
    return `
      <li>
        <a href="${escapeHtml(href)}" class="mobile-menu-link ${isActive ? "active" : ""}"${isActive ? ' aria-current="page"' : ""}>
          <span>${escapeHtml(item.label)}</span>
          <span class="mobile-menu-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    `;
  }).join("");

  headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="${escapeHtml(homeHref)}" class="brand" aria-label="${escapeHtml(author)} — Home">
        <div class="brand-monogram" aria-hidden="true">${escapeHtml(monogram)}</div>
        <span class="brand-name">${formatName(author)}</span>
      </a>

      <nav class="nav-desktop" aria-label="Primary">
        ${desktopNavLinks}
      </nav>

      <button type="button" class="mobile-nav-toggle" id="mobile-nav-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle navigation menu">
        <span class="mobile-toggle-bars" aria-hidden="true">
          <span class="mobile-bar"></span>
          <span class="mobile-bar"></span>
        </span>
        <span>MENU</span>
      </button>
    </div>

    <div class="mobile-menu" id="mobile-menu" hidden>
      <div class="mobile-menu-header">
        <span>Navigation</span>
      </div>
      <ul class="mobile-menu-list">
        ${mobileNavLinks}
      </ul>
    </div>
  `;
}

function renderFooter(brand, social) {
  const footerEl = document.getElementById("site-footer");
  if (!footerEl) return;

  const currentYear = new Date().getFullYear();
  const author = brand.author || "Rohit Joshi";
  const githubUrl = typeof social?.github === "string" && social.github.trim()
    ? social.github.trim()
    : GITHUB_URL;
  const linkedinUrl = typeof social?.linkedin === "string" ? social.linkedin.trim() : "";
  const emailText = typeof social?.email === "string" ? social.email.trim() : "";

  const linkedinLink = linkedinUrl
    ? `<a href="${escapeHtml(linkedinUrl)}" class="footer-link" target="_blank" rel="noopener noreferrer">
        ${LINKEDIN_ICON}
        <span>LinkedIn</span>
      </a>`
    : "";

  const emailLink = emailText
    ? `<span class="footer-link footer-email">
        ${EMAIL_ICON}
        <span class="footer-email-text">${escapeHtml(emailText)}</span>
      </span>`
    : "";

  footerEl.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-identity">
        <span class="footer-brand">${formatName(author)}</span>
        <span class="footer-sep">•</span>
        <span class="footer-copy">© ${currentYear}</span>
      </div>
      <div class="footer-links">
        <a href="${escapeHtml(githubUrl)}" class="footer-link" target="_blank" rel="noopener noreferrer">
          ${GITHUB_ICON}
          <span>GitHub</span>
        </a>
        ${linkedinLink}
        ${emailLink}
      </div>
    </div>
  `;
}

function renderHome(home, brand, isSubpage) {
  const heroEl = document.getElementById("home-hero");
  const exploringEl = document.getElementById("home-exploring");
  const previewsEl = document.getElementById("home-previews");

  if (heroEl && home) {
    const chipsHtml = (home.metadataChips || []).map(chip => `
      <span class="meta-chip">${escapeHtml(chip)}</span>
    `).join("");

    const ctasHtml = (home.ctas || []).map(cta => {
      const href = resolveUrl(cta.href, isSubpage);
      const cls = cta.primary ? "btn btn-primary" : "btn btn-secondary";
      return `
        <a href="${escapeHtml(href)}" class="${cls}">
          <span>${escapeHtml(cta.label)}</span>
          <span class="btn-arrow" aria-hidden="true">→</span>
        </a>
      `;
    }).join("");

    const slides = home.heroSlides || [];
    const slidesHtml = slides.map((slide, i) => `
        <article class="hero-slide${i === 0 ? " is-active" : ""}" id="hero-slide-${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}"${i === 0 ? "" : ' aria-hidden="true"'}>
          <span class="hero-slide-label">${escapeHtml(slide.label)}</span>
          <h3 class="hero-slide-title">${escapeHtml(slide.title)}</h3>
          <p class="hero-slide-text">${escapeHtml(slide.text)}</p>
          <ul class="hero-slide-tags">
            ${(slide.tags || []).map(t => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </article>
    `).join("");
    const dotsHtml = slides.map((slide, i) => `
        <button type="button" class="hero-dot${i === 0 ? " is-active" : ""}" data-slide="${i}" aria-label="Show slide ${i + 1}: ${escapeHtml(slide.title)}" aria-controls="hero-slide-${i}"${i === 0 ? ' aria-current="true"' : ""}></button>
    `).join("");
    const sliderHtml = slides.length ? `
      <aside class="hero-slider" id="hero-slider" role="region" aria-roledescription="carousel" aria-label="Highlights">
        <div class="hero-slider-frame">
          <div class="hero-slides">${slidesHtml}</div>
          <div class="hero-slider-footer">
            <div class="hero-dots">${dotsHtml}</div>
            <span class="hero-slider-count" aria-hidden="true">01 / ${String(slides.length).padStart(2, "0")}</span>
          </div>
          <span class="hero-progress" aria-hidden="true"></span>
        </div>
      </aside>` : "";

    heroEl.innerHTML = `
      <div class="hero-copy">
      <div class="hero-meta-strip" aria-label="Background">
        ${chipsHtml}
      </div>
      <h1 class="hero-author-identity">${formatName(brand.author || home.heroName || "Rohit Joshi")}</h1>
      <h2 class="hero-display-title">
        <span class="hero-title-bold">Learning to build.</span>
        <span class="hero-title-italic">Building to learn.</span>
      </h2>
      <p class="hero-lead-prose">${escapeHtml(home.supportingCopy)}</p>
      <div class="hero-actions-row">
        ${ctasHtml}
      </div>
      </div>
      ${sliderHtml}
    `;
    initHeroSlider();
  }

  if (exploringEl && home) {
    const exploringCardsHtml = (home.currentlyExploring || []).map(item => `
      <div class="exploring-card reveal-on-scroll">
        <div class="exploring-topic">
          <span class="exploring-dot" aria-hidden="true"></span>
          <span>${escapeHtml(item.topic)}</span>
        </div>
        <p class="exploring-desc">${escapeHtml(item.desc)}</p>
      </div>
    `).join("");

    exploringEl.innerHTML = `
      <div class="section-label-header">
        <span>01 // Active inquiries</span>
        <span>Currently Exploring</span>
      </div>
      <div class="exploring-grid">
        ${exploringCardsHtml}
      </div>
    `;
  }

  if (previewsEl && home) {
    const previewCardsHtml = (home.previews || []).map(preview => `
      <a href="${escapeHtml(resolveUrl(preview.id, isSubpage))}" class="preview-card reveal-on-scroll">
        <div class="preview-header">
          <span class="preview-num">${escapeHtml(preview.number)}</span>
          <span class="preview-label">${escapeHtml(preview.label)}</span>
        </div>
        <h2 class="preview-title">${escapeHtml(preview.title)}</h2>
        <p class="preview-summary">${escapeHtml(preview.summary)}</p>
        <span class="preview-action">
          <span>${escapeHtml(preview.linkText)}</span>
          <span class="preview-action-arrow" aria-hidden="true">→</span>
        </span>
      </a>
    `).join("");

    previewsEl.innerHTML = `
      <div class="section-label-header">
        <span>02 // Sections</span>
        <span>Continue reading</span>
      </div>
      <div class="previews-grid">
        ${previewCardsHtml}
      </div>
    `;
  }
}


/**
 * Hero slider: auto-advances every few seconds with a crossfade/slide,
 * pauses on hover/focus, supports dots, and respects reduced motion.
 */
function initHeroSlider() {
  const root = document.getElementById("hero-slider");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll(".hero-slide"));
  const dots = Array.from(root.querySelectorAll(".hero-dot"));
  const countEl = root.querySelector(".hero-slider-count");
  const INTERVAL_MS = 5000;
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  let paused = false;
  const reduced = prefersReducedMotion();
  root.style.setProperty("--slide-interval", INTERVAL_MS + "ms");

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    if (countEl) {
      countEl.textContent = String(current + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    }
    // restart progress bar animation
    root.classList.remove("is-running");
    void root.offsetWidth;
    if (!paused && !reduced) root.classList.add("is-running");
  }

  function start() {
    stop();
    if (reduced || paused) return;
    root.classList.add("is-running");
    timer = setInterval(() => show(current + 1), INTERVAL_MS);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    root.classList.remove("is-running");
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      show(i);
      start();
    });
  });

  root.addEventListener("mouseenter", () => { paused = true; stop(); });
  root.addEventListener("mouseleave", () => { paused = false; start(); });
  root.addEventListener("focusin", () => { paused = true; stop(); });
  root.addEventListener("focusout", () => { paused = false; start(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (!paused) start();
  });

  start();
}

function renderAbout(about) {
  const contentEl = document.getElementById("about-content");
  if (!contentEl || !about) return;

  const paragraphsHtml = (about.paragraphs || []).map(p => `
    <p class="about-body-prose">${escapeHtml(p)}</p>
  `).join("");

  const interestsHtml = (about.technicalInterests || []).map(item => `
    <li class="bullet-item">
      <span class="bullet-arrow" aria-hidden="true">→</span>
      <span>${escapeHtml(item)}</span>
    </li>
  `).join("");

  const approachHtml = (about.studyApproach?.points || []).map(pt => `
    <li class="bullet-item">
      <span class="bullet-arrow" aria-hidden="true">→</span>
      <span>${escapeHtml(pt)}</span>
    </li>
  `).join("");

  const growthHtml = (about.growthDirection || []).map(g => `
    <li class="bullet-item">
      <span class="bullet-arrow" aria-hidden="true">→</span>
      <span>${escapeHtml(g)}</span>
    </li>
  `).join("");

  contentEl.innerHTML = `
    <div class="about-layout-grid">
      <div class="about-main-col reveal-on-scroll">
        <div class="about-bio-block">
          <p class="about-lead-prose">${escapeHtml(about.lead)}</p>
          ${paragraphsHtml}
        </div>

        ${about.originNote ? `
          <div class="origin-stamp">
            <span class="origin-tag">[ Origin note ]</span>
            <span>${escapeHtml(about.originNote)}</span>
          </div>
        ` : ""}

        <div class="about-card-section">
          <h2 class="section-card-title">The direction I want to grow toward</h2>
          <ul class="bullet-list">
            ${growthHtml}
          </ul>
        </div>
      </div>

      <aside class="about-side-col">
        <div class="about-card-section reveal-on-scroll">
          <h2 class="section-card-title">${escapeHtml(about.currentStage?.title || "Current Learning Stage")}</h2>
          <p class="about-body-prose" style="font-size: var(--text-sm);">${escapeHtml(about.currentStage?.desc || "")}</p>
        </div>

        <div class="about-card-section reveal-on-scroll">
          <h2 class="section-card-title">Technical interests</h2>
          <ul class="bullet-list">
            ${interestsHtml}
          </ul>
        </div>

        <div class="about-card-section reveal-on-scroll">
          <h2 class="section-card-title">${escapeHtml(about.studyApproach?.title || "Problem-Solving Approach")}</h2>
          <ul class="bullet-list">
            ${approachHtml}
          </ul>
        </div>
      </aside>
    </div>
  `;
}

function renderLearning(learning) {
  const contentEl = document.getElementById("learning-content");
  if (!contentEl || !learning) return;

  const categoriesHtml = (learning.categories || []).map(cat => {
    const topicsHtml = (cat.topics || []).map(t => `
      <div class="topic-item-box">
        <div class="topic-name">${escapeHtml(t.name)}</div>
        <div class="topic-notes">${escapeHtml(t.notes)}</div>
      </div>
    `).join("");

    return `
      <section class="learning-category-card reveal-on-scroll" id="category-${escapeHtml(cat.id)}">
        <div class="category-masthead">
          <div class="category-label">${escapeHtml(cat.label)}</div>
          <h2 class="category-title">${escapeHtml(cat.title)}</h2>
          <p class="category-desc">${escapeHtml(cat.description)}</p>
        </div>
        <div class="topics-grid">
          ${topicsHtml}
        </div>
      </section>
    `;
  }).join("");

  contentEl.innerHTML = `
    <div class="learning-categories-stack">
      ${categoriesHtml}
    </div>
  `;
}

function renderJourney(journey) {
  const contentEl = document.getElementById("journey-content");
  if (!contentEl || !journey) return;

  const story = journey.story;
  const storyBodyHtml = (story?.body || []).map(p => `
    <p class="journey-story-body">${escapeHtml(p)}</p>
  `).join("");

  const storyHtml = story ? `
    <section class="journey-story-card reveal-on-scroll" aria-label="Learning story">
      <h2 class="journey-story-headline">${escapeHtml(story.headline)}</h2>
      <p class="journey-story-lead">${escapeHtml(story.lead)}</p>
      ${storyBodyHtml}
    </section>
  ` : "";

  const entriesHtml = (journey.entries || []).map(entry => `
    <article class="journey-entry-card reveal-on-scroll">
      <div class="journey-card-header">
        <span class="journey-period">${escapeHtml(entry.period)}</span>
        <span class="journey-entry-kind">Milestone record</span>
      </div>

      <h2 class="journey-topic-title">${escapeHtml(entry.topic)}</h2>

      <div class="journey-details-grid">
        <div class="journey-detail-block">
          <div class="detail-label">What I was trying to understand</div>
          <p class="detail-text">${escapeHtml(entry.understanding)}</p>
        </div>

        <div class="journey-detail-block">
          <div class="detail-label">What I found difficult</div>
          <p class="detail-text">${escapeHtml(entry.difficult)}</p>
        </div>

        <div class="journey-detail-block">
          <div class="detail-label">What I practiced</div>
          <p class="detail-text">${escapeHtml(entry.practiced)}</p>
        </div>

        <div class="journey-detail-block">
          <div class="detail-label">What I learned</div>
          <p class="detail-text">${escapeHtml(entry.learned)}</p>
        </div>
      </div>

      <div class="journey-footer-block">
        <span class="footer-label">Next focus:</span>
        <span>${escapeHtml(entry.next)}</span>
      </div>
    </article>
  `).join("");

  contentEl.innerHTML = `
    ${storyHtml}
    <div class="journey-log-stack">
      ${entriesHtml}
    </div>
  `;
}

function renderProjects(projects) {
  const contentEl = document.getElementById("projects-content");
  if (!contentEl || !projects) return;

  const itemsHtml = (projects.items || []).map(p => {
    if (p.id === "teamforge") {
      const mvpHtml = (p.proposedMvpDirection || []).map(f => `
        <li class="spec-item">${escapeHtml(f)}</li>
      `).join("");

      return `
        <article class="project-card reveal-on-scroll" id="project-teamforge">
          <div class="project-card-header">
            <span class="project-tag">${escapeHtml(p.tag)}</span>
            <span class="status-pill status-idea">${escapeHtml(p.status)}</span>
          </div>

          <h2 class="project-title">${escapeHtml(p.title)}</h2>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <p class="project-desc">${escapeHtml(p.description)}</p>

          <div class="unbuilt-notice-banner" role="note">
            <strong>${escapeHtml(p.explicitNotice)}</strong>
          </div>

          <div class="spec-grid">
            <div class="spec-box">
              <div class="spec-box-label">Problem hypothesis (needs validation)</div>
              <p class="spec-box-body">${escapeHtml(p.problemHypothesis)}</p>
            </div>

            <div class="spec-box">
              <div class="spec-box-label">Proposed MVP direction (unimplemented)</div>
              <ul class="spec-list">
                ${mvpHtml}
              </ul>
            </div>
          </div>

          <div class="research-statement-ribbon">
            <div><strong>Research status:</strong> ${escapeHtml(p.researchStatement)}</div>
            <div><strong>Next step:</strong> ${escapeHtml(p.nextStep)}</div>
          </div>
        </article>
      `;
    }

    if (p.id === "vyaparmitra-ai") {
      return `
        <article class="project-card reveal-on-scroll" id="project-vyaparmitra">
          <div class="project-card-header">
            <span class="project-tag">${escapeHtml(p.tag)}</span>
            <span class="status-pill status-prep">${escapeHtml(p.status)}</span>
          </div>

          <h2 class="project-title">${escapeHtml(p.title)}</h2>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <p class="project-desc">${escapeHtml(p.description)}</p>

          <div class="unbuilt-notice-banner" role="note">
            ${escapeHtml(p.explicitNotice)}
          </div>
        </article>
      `;
    }

    const repoUrl = p.link?.url || GITHUB_URL;
    const repoLabel = p.link?.label || "View repository on GitHub";

    return `
      <article class="project-card reveal-on-scroll" id="project-${escapeHtml(p.id)}">
        <div class="project-card-header">
          <span class="project-tag">${escapeHtml(p.tag)}</span>
          <span class="status-pill status-active">${escapeHtml(p.status)}</span>
        </div>

        <h2 class="project-title">${escapeHtml(p.title)}</h2>
        <p class="project-summary">${escapeHtml(p.summary)}</p>
        <p class="project-desc">${escapeHtml(p.description)}</p>
        ${p.examples ? `<p class="project-examples">${escapeHtml(p.examples)}</p>` : ""}

        <div>
          <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <span>${escapeHtml(repoLabel)}</span>
            <span class="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    `;
  }).join("");

  contentEl.innerHTML = `
    <div class="projects-stack">
      ${itemsHtml}
    </div>
  `;
}

function renderConnect(connect) {
  const contentEl = document.getElementById("connect-content");
  if (!contentEl || !connect) return;

  const profileTiles = (connect.profiles || []).map(prof => {
    // Entries without a url (the email) are shown as plain text with a Copy button.
    if (!prof.url) {
      return `
    <div class="connect-tile connect-tile-static reveal-on-scroll">
      <div class="connect-tile-top">
        <span class="connect-platform">${escapeHtml(prof.platform)}</span>
        <button type="button" class="connect-copy-btn" data-copy="${escapeHtml(prof.handle)}" aria-label="Copy ${escapeHtml(prof.platform)} address to clipboard">Copy</button>
      </div>
      <div class="connect-handle connect-handle-static">${escapeHtml(prof.handle)}</div>
      <p class="connect-desc">${escapeHtml(prof.description)}</p>
    </div>
  `;
    }
    return `
    <a href="${escapeHtml(prof.url)}" target="_blank" rel="noopener noreferrer" class="connect-tile reveal-on-scroll">
      <div class="connect-tile-top">
        <span class="connect-platform">${escapeHtml(prof.platform)}</span>
        <span class="connect-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="connect-handle">${escapeHtml(prof.handle)}</div>
      <p class="connect-desc">${escapeHtml(prof.description)}</p>
    </a>
  `;
  }).join("");

  contentEl.innerHTML = `
    <div class="connect-channels-grid">
      ${profileTiles}
    </div>
  `;

  contentEl.querySelectorAll(".connect-copy-btn").forEach(btn => {
    btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy || "", btn));
  });
}

function copyToClipboard(text, btn) {
  const done = (ok) => {
    const original = btn.dataset.label || btn.textContent;
    btn.dataset.label = original;
    btn.textContent = ok ? "Copied" : "Press Ctrl+C";
    window.setTimeout(() => { btn.textContent = original; }, 1800);
  };

  const fallback = () => {
    const handle = btn.closest(".connect-tile")?.querySelector(".connect-handle");
    if (!handle) return done(false);
    const range = document.createRange();
    range.selectNodeContents(handle);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    done(ok);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => done(true), fallback);
  } else {
    fallback();
  }
}

function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("open", open);
    mobileMenu.hidden = !open;
  };

  setOpen(false);

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function playPageEnter() {
  const main = document.getElementById("main-content");
  if (!main || prefersReducedMotion()) {
    if (main) {
      main.classList.remove("page-entering", "page-leaving");
    }
    return;
  }

  main.classList.remove("page-leaving");
  main.classList.add("page-entering");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      main.classList.remove("page-entering");
    });
  });
}

function isInternalDocumentLink(anchor) {
  if (!anchor || !anchor.getAttribute("href")) return false;
  if (anchor.hasAttribute("download")) return false;
  if (anchor.target && anchor.target !== "_self") return false;

  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch (err) {
    return false;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (url.origin !== window.location.origin) return false;
  if (url.pathname === window.location.pathname && url.search === window.location.search) {
    return false;
  }

  return true;
}

function initPageTransitions() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (isNavigating) return;

    const anchor = event.target.closest("a[href]");
    if (!isInternalDocumentLink(anchor)) return;

    const destination = anchor.href;

    if (prefersReducedMotion()) {
      return;
    }

    const main = document.getElementById("main-content");
    if (!main) return;

    event.preventDefault();
    isNavigating = true;
    main.classList.add("page-leaving");

    const navigate = () => {
      window.location.assign(destination);
    };

    window.setTimeout(navigate, PAGE_TRANSITION_MS);
  });
}

function initScrollReveal() {
  const pageHeader = document.querySelector(".page-header");
  if (pageHeader) {
    pageHeader.classList.add("reveal-on-scroll");
  }

  const nodes = document.querySelectorAll(".reveal-on-scroll");
  if (!nodes.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px"
  });

  nodes.forEach((el) => observer.observe(el));
}
