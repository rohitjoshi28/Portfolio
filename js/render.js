/**
 * Rohit Joshi — Personal Portfolio Renderer
 * Renders global navigation, footer, and page-specific content
 * from window.PORTFOLIO_CONTENT based on document.body.dataset.page.
 */

const PAGE_TRANSITION_MS = 180;
const NAVIGATION_FAILSAFE_MS = 600;
const GITHUB_PROFILE_URL = "https://github.com/rohitjoshi28";
const GITHUB_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.68 7.68 0 0 1 8 3.77c.68.003 1.36.092 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;
const LINKEDIN_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M14.82 0H1.18C.53 0 0 .52 0 1.15v13.7C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.15V1.15C16 .52 15.47 0 14.82 0zM4.74 13.65H2.37V6h2.37v7.65zM3.56 4.96a1.37 1.37 0 1 1 0-2.75 1.37 1.37 0 0 1 0 2.75zM13.63 13.65h-2.37V9.93c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.78H6.22V6h2.27v1.04h.03c.32-.6 1.09-1.24 2.24-1.24 2.4 0 2.84 1.58 2.84 3.63v4.22z"/></svg>`;
const EMAIL_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2zM1.5 4.027V3.75a.25.25 0 0 1 .25-.25h12.5a.25.25 0 0 1 .25.25v.277L8.13 8.04a.25.25 0 0 1-.26 0L1.5 4.027zm0 1.878 5.62 3.59c.45.287 1.01.287 1.46 0l5.62-3.59v6.345a.25.25 0 0 1-.25.25H1.75a.25.25 0 0 1-.25-.25V5.905z"/></svg>`;

let isNavigating = false;

function safely(label, fn) {
  try {
    fn();
    return true;
  } catch (err) {
    console.error("Portfolio: " + label + " failed:", err);
    return false;
  }
}

function showRenderFallback(isSubpage) {
  const main = document.getElementById("main-content");
  if (!main || main.querySelector(".render-error")) return;
  const pages = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["contributions", "Contributions"], ["learning", "Learning & Skills"], ["connect", "Contact"]];
  const links = pages.map(([id, label]) => `<li><a href="${escapeHtml(resolveUrl(id, isSubpage))}">${label}</a></li>`).join("");
  const box = document.createElement("div");
  box.className = "container render-error";
  box.setAttribute("role", "alert");
  box.innerHTML = `<p>Something went wrong while loading this page. Try refreshing, or go to another page:</p><ul>${links}</ul>`;
  main.prepend(box);
  main.classList.remove("page-entering", "page-leaving");
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";
  const isSubpage = page !== "home";
  const content = window.PORTFOLIO_CONTENT;

  if (!content) {
    console.error("Portfolio: window.PORTFOLIO_CONTENT is not defined (js/content.js failed to load or run).");
    showRenderFallback(isSubpage);
    return;
  }

  const headerOk = safely("header", () => renderHeader(content.brand, content.navigation, page, isSubpage));
  safely("footer", () => renderFooter(content.brand, content.connect?.social, isSubpage));

  const contentOk = safely("page content (" + page + ")", () => {
    switch (page) {
      case "home":
        renderHome(content.home, content.brand, isSubpage, content.connect && content.connect.social);
        break;
      case "about":
        renderAbout(content.about);
        break;
      case "contributions":
        renderContributions(content.contributions, content.learning);
        break;
      case "learning":
        renderLearning(content.learning);
        break;
      case "projects":
        renderProjects(content.projects);
        break;
      case "connect":
        renderConnect(content.connect, isSubpage);
        break;
      case "transitions":
        // Handled directly by Motion Lab page
        break;
    }
  });

  if (!contentOk || !headerOk) showRenderFallback(isSubpage);

  safely("name alignment", () => {
    fixNameJ();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fixNameJ);
      document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", fixNameJ);
    }
  });

  safely("mobile navigation", initMobileNav);
  safely("page transitions", initPageTransitions);
  safely("scroll reveal", initScrollReveal);
  safely("page enter", playPageEnter);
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

      <button type="button" class="mobile-nav-toggle" id="mobile-nav-toggle" aria-expanded="false" aria-controls="mobile-menu">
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

function renderFooter(brand, social, isSubpage) {
  const footerEl = document.getElementById("site-footer");
  if (!footerEl) return;

  const currentYear = new Date().getFullYear();
  const author = brand.author || "Rohit Joshi";
  const githubUrl = typeof social?.github === "string" && social.github.trim()
    ? social.github.trim()
    : GITHUB_PROFILE_URL;
  const linkedinUrl = typeof social?.linkedin === "string" ? social.linkedin.trim() : "";
  const emailText = typeof social?.email === "string" ? social.email.trim() : "";

  const linkedinLink = linkedinUrl
    ? `<a href="${escapeHtml(linkedinUrl)}" class="footer-link" target="_blank" rel="noopener noreferrer">
        ${LINKEDIN_ICON}
        <span>LinkedIn</span>
      </a>`
    : "";

  const emailLink = emailText
    ? `<a href="mailto:${escapeHtml(emailText)}" class="footer-link footer-email">
        ${EMAIL_ICON}
        <span class="footer-email-text">${escapeHtml(emailText)}</span>
      </a>`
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

function homeSectionHead(label, title) {
  return `
    <div class="home-section-head">
      <span class="home-section-label">${escapeHtml(label)}</span>
      <h2 class="home-section-title">${escapeHtml(title)}</h2>
    </div>`;
}

function renderHome(home, brand, isSubpage, social) {
  const heroEl = document.getElementById("home-hero");
  const focusEl = document.getElementById("home-focus");
  const featuredEl = document.getElementById("home-featured");
  const backgroundEl = document.getElementById("home-background");
  const closingEl = document.getElementById("home-closing");
  if (!home) return;

  const socialLinks = social || {};
  const emailAddress = socialLinks.email || "";

  if (heroEl) {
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

    const socialHtml = `
      <div class="hero-social" aria-label="Profiles">
        ${socialLinks.github ? `<a href="${escapeHtml(socialLinks.github)}" class="footer-link" target="_blank" rel="noopener noreferrer">${GITHUB_ICON}<span>GitHub</span></a>` : ""}
        ${socialLinks.linkedin ? `<a href="${escapeHtml(socialLinks.linkedin)}" class="footer-link" target="_blank" rel="noopener noreferrer">${LINKEDIN_ICON}<span>LinkedIn</span></a>` : ""}
      </div>`;

    heroEl.innerHTML = `
      <div class="hero-copy">
        <div class="hero-meta-strip" role="group" aria-label="Background">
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
        ${socialHtml}
      </div>
      <aside class="hero-challenge" id="home-challenge" role="region" aria-label="Interactive Python challenge"></aside>
    `;

    if (typeof window.initHeroRun === "function") {
      window.initHeroRun(heroEl.querySelector(".hero-display-title"));
    }

    const challengeRoot = document.getElementById("home-challenge");
    if (challengeRoot && typeof window.initPythonChallenge === "function") {
      window.initPythonChallenge(challengeRoot, home.challenge);
    } else if (challengeRoot) {
      challengeRoot.hidden = true;
    }
  }

  if (focusEl && home.focus) {
    const itemsHtml = (home.focus.items || []).map((item, i) => `
      <li class="focus-item reveal-on-scroll">
        <span class="focus-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="focus-title">${escapeHtml(item.title)}</h3>
        <p class="focus-text">${escapeHtml(item.text)}</p>
      </li>
    `).join("");
    focusEl.innerHTML = `
      ${homeSectionHead(home.focus.label, home.focus.title)}
      <ol class="focus-list">${itemsHtml}</ol>
    `;
  }

  if (featuredEl && home.featured) {
    const rowsHtml = (home.featured.items || []).map(item => {
      const href = resolveUrl(item.href, isSubpage) + (item.hash ? "#" + item.hash : "");
      return `
        <li class="featured-row reveal-on-scroll">
          <div class="featured-main">
            <div class="featured-top">
              <h3 class="featured-title">${escapeHtml(item.title)}</h3>
              <span class="status-pill status-active">${escapeHtml(item.status)}</span>
            </div>
            <p class="featured-text">${escapeHtml(item.text)}</p>
            <ul class="contrib-chips">${(item.tech || []).map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
          </div>
          <a href="${escapeHtml(href)}" class="featured-link">
            <span>${escapeHtml(item.linkText)}</span>
            <span class="preview-action-arrow" aria-hidden="true">→</span>
          </a>
        </li>
      `;
    }).join("");
    featuredEl.innerHTML = `
      ${homeSectionHead(home.featured.label, home.featured.title)}
      <ul class="featured-list">${rowsHtml}</ul>
    `;
  }

  if (backgroundEl && home.background) {
    const bg = home.background;
    backgroundEl.innerHTML = `
      <div class="home-background reveal-on-scroll">
        <div>
          <span class="home-section-label">${escapeHtml(bg.label)}</span>
          <h2 class="home-section-title">${escapeHtml(bg.title)}</h2>
        </div>
        <div>
          <p class="home-background-text">${escapeHtml(bg.text)}</p>
          <a href="${escapeHtml(resolveUrl(bg.link.href, isSubpage))}" class="featured-link">
            <span>${escapeHtml(bg.link.label)}</span>
            <span class="preview-action-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    `;
  }

  if (closingEl && home.closing) {
    closingEl.innerHTML = `
      <div class="home-closing reveal-on-scroll">
        <h2 class="home-closing-title">${escapeHtml(home.closing.title)}</h2>
        <p class="home-closing-text">${escapeHtml(home.closing.text)}</p>
        <div class="hero-actions-row">
          ${emailAddress ? `<a href="mailto:${escapeHtml(emailAddress)}" class="btn btn-primary"><span>Email me</span><span class="btn-arrow" aria-hidden="true">→</span></a>` : ""}
          <a href="${escapeHtml(resolveUrl("connect", isSubpage))}" class="btn btn-secondary"><span>All contact links</span><span class="btn-arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    `;
  }
}

function renderAbout(about) {
  const contentEl = document.getElementById("about-content");
  if (!contentEl || !about) return;

  const edu = about.education || {};
  const facts = [
    ["Degree", edu.degree],
    ["Institution", edu.institution],
    ["Current academic year", edu.year],
    ["Expected graduation", edu.expectedGraduation]
  ].filter(([, v]) => typeof v === "string" && v.trim());

  const factsHtml = facts.map(([label, value]) => `
    <div class="topic-item-box">
      <div class="topic-notes">${escapeHtml(label)}</div>
      <div class="topic-name">${escapeHtml(value)}</div>
    </div>
  `).join("");

  const achievementsHtml = (edu.achievements || []).map(a => `
    <article class="topic-item-box achievement-box">
      <div class="achievement-meta">
        <span class="project-tag">${escapeHtml(a.category)}</span>
        <span class="achievement-date">${escapeHtml(a.date)}</span>
      </div>
      <h3 class="achievement-title">${escapeHtml(a.title)}</h3>
      <div class="topic-notes">${escapeHtml(a.organization)}</div>
      <p class="achievement-desc">${escapeHtml(a.description)}</p>
      ${a.link && a.link.url ? `<div class="skill-evidence"><span class="skill-evidence-label">Verify</span><a href="${escapeHtml(a.link.url)}" target="_blank" rel="noopener noreferrer" class="evidence-link">${escapeHtml(a.link.label)}<span aria-hidden="true"> ↗</span></a></div>` : ""}
    </article>
  `).join("");

  contentEl.innerHTML = `
    <div class="about-bio-block reveal-on-scroll">
      <p class="about-lead-prose">${escapeHtml(about.lead)}</p>
    </div>

    <section class="about-card-section reveal-on-scroll" id="education" aria-labelledby="education-heading">
      <h2 class="section-card-title" id="education-heading">Education &amp; Achievements</h2>
      <div class="topics-grid">${factsHtml}</div>
      <div class="edu-subhead">Achievements</div>
      <div class="achievements-list">${achievementsHtml}</div>
    </section>
  `;
}

function renderLearning(learning) {
  const contentEl = document.getElementById("learning-content");
  if (!contentEl || !learning) return;

  const groupsHtml = (learning.used || []).map(group => `
    <div class="edu-subhead">${escapeHtml(group.title)}</div>
    <div class="skill-rows">
      ${(group.skills || []).map(sk => {
        const links = (sk.evidence || []).map(ev => `<a href="${escapeHtml(ev.url)}" target="_blank" rel="noopener noreferrer" class="evidence-link">${escapeHtml(ev.label)}<span aria-hidden="true"> ↗</span></a>`).join("");
        return `
          <div class="skill-row">
            <span class="skill-row-name">${escapeHtml(sk.name)}</span>
            <span class="skill-row-note">${escapeHtml(sk.note)}</span>
            <span class="skill-row-links">${links || '<span class="skill-no-evidence">No evidence linked yet</span>'}</span>
          </div>`;
      }).join("")}
    </div>
  `).join("");

  const learningHtml = (learning.currentlyLearning || []).map(t => `
    <li class="bullet-item">
      <span class="bullet-arrow" aria-hidden="true">→</span>
      <span><strong>${escapeHtml(t.name)}</strong>: ${escapeHtml(t.note)}</span>
    </li>
  `).join("");

  contentEl.innerHTML = `
    <div class="learning-categories-stack">
      <section class="learning-category-card reveal-on-scroll" id="skills-used">
        <div class="category-masthead">
          <div class="category-label">USED</div>
          <h2 class="category-title">Skills I have used</h2>
          <p class="category-desc">${escapeHtml(learning.usedIntro || "")}</p>
        </div>
        ${groupsHtml}
      </section>

      <section class="learning-category-card reveal-on-scroll" id="currently-learning">
        <div class="category-masthead">
          <div class="category-label">IN PROGRESS</div>
          <h2 class="category-title">Currently learning</h2>
          <p class="category-desc">${escapeHtml(learning.learningIntro || "")}</p>
        </div>
        <ul class="bullet-list">${learningHtml}</ul>
      </section>

      <section class="learning-category-card reveal-on-scroll" id="next-direction">
        <div class="category-masthead">
          <div class="category-label">AHEAD</div>
          <h2 class="category-title">Next direction</h2>
        </div>
        <p class="about-body-prose">${escapeHtml(learning.nextDirection || "")}</p>
      </section>
    </div>
  `;
}

function renderContributions(data, learning) {
  const contentEl = document.getElementById("contributions-content");
  if (!contentEl || !data) return;

  const items = data.items || [];
  const count = (status) => items.filter(i => i.pr && i.pr.status === status).length;
  const statusParts = [`${count("Open")} open`, `${count("Merged")} merged`];
  if (count("Closed")) statusParts.push(`${count("Closed")} closed`);

  const statusClass = (status) =>
    status === "Merged" ? "status-active" : status === "Closed" ? "status-idea" : "status-prep";
  const statusText = (status) =>
    status === "Open" ? "PR open · not merged" : status === "Merged" ? "PR merged" : "PR closed";

  const overviewHtml = `
    <section class="contrib-overview reveal-on-scroll" aria-label="Overview">
      <p class="contrib-repo-line">
        <a class="evidence-link" href="${escapeHtml(data.repo.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.repo.name)}<span aria-hidden="true"> ↗</span></a>
        <span class="contrib-sep" aria-hidden="true">·</span>
        <span>${items.length} pull requests: ${escapeHtml(statusParts.join(", "))} (checked on GitHub, ${escapeHtml(data.statusCheckedOn || "")})</span>
        <span class="contrib-sep" aria-hidden="true">·</span>
        <a class="evidence-link" href="${escapeHtml(data.prListUrl)}" target="_blank" rel="noopener noreferrer">All on GitHub<span aria-hidden="true"> ↗</span></a>
      </p>
      <p class="about-body-prose">${escapeHtml(data.intro || "")}</p>
      <button type="button" class="connect-copy-btn" id="contrib-toggle-all" aria-pressed="false">Expand all details</button>
    </section>
  `;

  const cardsHtml = items.map(i => {
    const pr = i.pr;
    const steps = (i.implementation || []).map(t => `<li class="spec-item">${formatInlineCode(t)}</li>`).join("");
    const chips = (i.concepts || []).map(c => `<li>${escapeHtml(c)}</li>`).join("");
    const testsLine = i.tests
      ? `<div><strong>Tests:</strong> ${escapeHtml(String(i.tests))} unit tests, all passing. Run: <code class="inline-code">${escapeHtml(i.testCommand || "")}</code></div>`
      : "";
    const reviewLine = i.reviewNote ? `<div><strong>Review:</strong> ${escapeHtml(i.reviewNote)}</div>` : "";

    return `
      <article class="project-card contribution-card reveal-on-scroll" id="contribution-${escapeHtml(i.id)}">
        <div class="project-card-header">
          <span class="project-tag">Task ${escapeHtml(i.taskId)}</span>
          <span class="status-pill ${statusClass(pr.status)}">${escapeHtml(statusText(pr.status))}</span>
        </div>

        <h2 class="project-title contrib-title">${escapeHtml(i.title)}</h2>
        <p class="contrib-pr-line">
          <a class="evidence-link" href="${escapeHtml(pr.url)}" target="_blank" rel="noopener noreferrer">PR #${escapeHtml(String(pr.number))}<span aria-hidden="true"> ↗</span></a>
          <span class="contrib-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(pr.title)}</span>
          <span class="contrib-sep" aria-hidden="true">·</span>
          <span>${escapeHtml(data.repo.name)}</span>
          <span class="contrib-sep" aria-hidden="true">·</span>
          <span>opened ${escapeHtml(pr.opened || "")}</span>
        </p>

        <p class="project-desc contrib-summary">${formatInlineCode(i.summary)}</p>

        <details class="contrib-details">
          <summary>Implementation and rationale</summary>
          <div class="contrib-details-body">
            <div class="spec-box-label">How I implemented it</div>
            <ul class="spec-list contrib-steps">${steps}</ul>
            <div class="spec-box-label">Why this approach</div>
            <p class="project-desc">${formatInlineCode(i.rationale)}</p>
            <ul class="contrib-chips">${chips}</ul>
            <div class="research-statement-ribbon">
              ${testsLine}
              <div><strong>PR status:</strong> ${escapeHtml(pr.status)}${pr.status === "Open" ? " (not merged)" : ""}, checked ${escapeHtml(data.statusCheckedOn || "")}</div>
              ${reviewLine}
            </div>
          </div>
        </details>
      </article>
    `;
  }).join("");

  const mapHtml = `
    <section class="learning-category-card contrib-map reveal-on-scroll" id="skill-graph-section" aria-label="Evidence map">
      <div class="category-masthead">
        <div class="category-label">EVIDENCE MAP</div>
        <h2 class="category-title">Skills and the PRs behind them</h2>
        <p class="category-desc">Each skill connects to the pull requests that show it. Select a pull request to jump to its card below.</p>
      </div>
      <div id="skill-graph-root"></div>
    </section>
  `;

  contentEl.innerHTML = `
    ${overviewHtml}
    ${mapHtml}
    <div class="projects-stack contributions-stack">
      ${cardsHtml}
    </div>
  `;

  const graphRoot = document.getElementById("skill-graph-root");
  const graphOk = graphRoot && learning && typeof window.initSkillGraph === "function" &&
    window.initSkillGraph(graphRoot, learning, data, "");
  if (!graphOk) {
    const mapSection = document.getElementById("skill-graph-section");
    if (mapSection) mapSection.remove();
  }

  const toggleBtn = document.getElementById("contrib-toggle-all");
  if (toggleBtn) {
    const all = () => Array.from(contentEl.querySelectorAll(".contrib-details"));
    const sync = () => {
      const allOpen = all().length > 0 && all().every(d => d.open);
      toggleBtn.textContent = allOpen ? "Collapse all details" : "Expand all details";
      toggleBtn.setAttribute("aria-pressed", String(allOpen));
    };
    toggleBtn.addEventListener("click", () => {
      const open = !all().every(d => d.open);
      all().forEach(d => { d.open = open; });
      sync();
    });
    all().forEach(d => d.addEventListener("toggle", sync));
  }
}

function renderBuiltProject(p) {
  const chips = (p.techStack || []).map(x => `<li>${escapeHtml(x)}</li>`).join("");
  const ev = p.evidence || {};
  const links = [
    ev.repo ? externalLink(ev.repo.url, ev.repo.label || "Repository") : "",
    ev.docs ? externalLink(ev.docs.url, ev.docs.label || "Documentation") : "",
    ev.demo ? externalLink(ev.demo.url, ev.demo.label || "Live demo") : ""
  ].join("");

  return `
    <article class="project-card reveal-on-scroll" id="project-${escapeHtml(p.id)}">
      <div class="project-card-header">
        <span class="project-tag">Project</span>
        <span class="status-pill status-active">${escapeHtml(p.status)}</span>
      </div>

      <h2 class="project-title">${escapeHtml(p.title)}</h2>

      <dl class="fact-list">
        <div><dt>Problem</dt><dd>${escapeHtml(p.problem)}</dd></div>
        <div><dt>Solution</dt><dd>${escapeHtml(p.solution)}</dd></div>
        <div><dt>Architecture</dt><dd>${escapeHtml(p.architecture)}</dd></div>
        <div><dt>Tech stack</dt><dd><ul class="contrib-chips">${chips}</ul></dd></div>
        <div><dt>My contribution</dt><dd>${escapeHtml(p.contribution)}</dd></div>
      </dl>

      <div class="contrib-actions">${links}</div>
    </article>
  `;
}

function renderConceptProject(p) {
  return `
    <article class="project-card concept-card reveal-on-scroll" id="project-${escapeHtml(p.id)}">
      <div class="project-card-header">
        <span class="project-tag">Idea</span>
        <span class="status-pill status-idea">${escapeHtml(p.status)}</span>
      </div>
      <h2 class="project-title concept-title">${escapeHtml(p.title)}</h2>
      <p class="project-desc">${escapeHtml(p.summary)}</p>
      <div class="unbuilt-notice-banner" role="note">${escapeHtml(p.explicitNotice)}${p.nextStep ? " Next step: " + escapeHtml(p.nextStep) : ""}</div>
    </article>
  `;
}

function formatInlineCode(str) {
  return escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function externalLink(url, label, className) {
  return `
    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="${className || "btn btn-secondary"}">
      <span>${escapeHtml(label)}</span>
      <span class="btn-arrow" aria-hidden="true">↗</span>
    </a>`;
}

function renderProjects(projects) {
  const contentEl = document.getElementById("projects-content");
  if (!contentEl || !projects) return;

  const items = projects.items || [];
  const built = items.filter(p => p.kind !== "concept");
  const concepts = items.filter(p => p.kind === "concept");

  const builtHtml = built.length ? `
    <div class="section-label-header">
      <span>01 // Built</span>
      <span>Projects with evidence</span>
    </div>
    <div class="projects-stack">${built.map(renderBuiltProject).join("")}</div>
  ` : "";

  const conceptsHtml = concepts.length ? `
    <div class="section-label-header projects-section-gap">
      <span>02 // Concepts</span>
      <span>Ideas, not built</span>
    </div>
    <div class="projects-stack">${concepts.map(renderConceptProject).join("")}</div>
  ` : "";

  contentEl.innerHTML = builtHtml + conceptsHtml;
}

function renderConnect(connect, isSubpage) {
  const contentEl = document.getElementById("connect-content");
  if (!contentEl || !connect) return;

  const profileTiles = (connect.profiles || []).map(prof => {
    // mailto: entries open the mail app from the address itself and keep a Copy button.
    if (typeof prof.url === "string" && prof.url.indexOf("mailto:") === 0) {
      return `
    <div class="connect-tile connect-tile-static reveal-on-scroll">
      <div class="connect-tile-top">
        <span class="connect-platform">${escapeHtml(prof.platform)}</span>
        <button type="button" class="connect-copy-btn" data-copy="${escapeHtml(prof.handle)}" aria-label="Copy ${escapeHtml(prof.platform)} address to clipboard">Copy</button>
      </div>
      <a class="connect-handle connect-handle-static connect-handle-link" href="${escapeHtml(prof.url)}">${escapeHtml(prof.handle)}</a>
      ${prof.description ? `<p class="connect-desc">${escapeHtml(prof.description)}</p>` : ""}
    </div>
  `;
    }

    // Entries without any url are shown as plain text with a Copy button.
    if (!prof.url) {
      return `
    <div class="connect-tile connect-tile-static reveal-on-scroll">
      <div class="connect-tile-top">
        <span class="connect-platform">${escapeHtml(prof.platform)}</span>
        <button type="button" class="connect-copy-btn" data-copy="${escapeHtml(prof.handle)}" aria-label="Copy ${escapeHtml(prof.platform)} address to clipboard">Copy</button>
      </div>
      <div class="connect-handle connect-handle-static">${escapeHtml(prof.handle)}</div>
      ${prof.description ? `<p class="connect-desc">${escapeHtml(prof.description)}</p>` : ""}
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
      ${prof.description ? `<p class="connect-desc">${escapeHtml(prof.description)}</p>` : ""}
    </a>
  `;
  }).join("");

  contentEl.innerHTML = `
    <div class="contact-intro">
      <div class="idcard-root" id="idcard-root"></div>
      ${connect.intro ? `
      <div class="contact-intro-text reveal-on-scroll">
        <h2 class="contact-intro-title">${escapeHtml(connect.intro.title)}</h2>
        <p class="contact-intro-lead">${escapeHtml(connect.intro.lead)}</p>
        <ul class="bullet-list">
          ${(connect.intro.reasons || []).map(t => `
            <li class="bullet-item"><span class="bullet-arrow" aria-hidden="true">→</span><span>${escapeHtml(t)}</span></li>
          `).join("")}
        </ul>
        <p class="contact-intro-closing">${escapeHtml(connect.intro.closing)}</p>
      </div>` : ""}
    </div>
    <div class="connect-channels-grid">
      ${profileTiles}
    </div>
  `;

  const cardRoot = document.getElementById("idcard-root");
  if (cardRoot && connect.idCard && typeof window.initIdCard === "function") {
    window.initIdCard(cardRoot, connect.idCard, isSubpage ? "../" : "");
  } else if (cardRoot) {
    cardRoot.remove();
  }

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

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && mobileMenu.classList.contains("open")) {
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
  if (window.PortfolioTransitions) {
    // Handled by js/transitions.js
    return;
  }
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

    // Failsafe: if we are still on this page shortly after navigating (cancelled,
    // blocked or failed navigation), restore the page so links keep working.
    // If navigation succeeds, the page unloads and this timer never fires.
    window.setTimeout(() => {
      isNavigating = false;
      main.classList.remove("page-leaving");
    }, PAGE_TRANSITION_MS + NAVIGATION_FAILSAFE_MS);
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
