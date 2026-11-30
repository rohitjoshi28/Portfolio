# Rohit Joshi — Portfolio

Personal portfolio of a first-year B.Tech student (AI & ML track) at Newton School of Technology, Pune. It documents what I am learning and links each claim to code or a pull request.

Live site: https://portfolio-rohit-joshi1.vercel.app

## Pages
| Page | Folder | Purpose |
|---|---|---|
| Home | `index.html` | Introduction and featured work |
| About | `about/` | Background, focus, goals, Education & Achievements |
| Projects | `projects/` | Built projects and concepts |
| Contributions | `contributions/` | S&AI ML-CaPsule pull requests |
| Learning & Skills | `learning/` | Skills with evidence, current learning, next direction |
| Contact | `connect/` | Email, GitHub, LinkedIn |
| Motion Lab | `transitions/` | 5 motion directions & transitions study |

## How it works
A static site with no build step and no framework.

- `js/content.js` is the single source of truth: all page text lives in `window.PORTFOLIO_CONTENT`.
- `js/render.js` reads `document.body.dataset.page`, then builds the header, footer and that page's HTML from the content. Text is escaped before it is inserted into the DOM.
- `js/transitions.js` handles page transitions across routes (Split-page Reveal, Terminal Route, Title Decode, Iris Portal, and Digital Glitch) with persistent user preference and `prefers-reduced-motion` compliance.
- Small self-contained modules, each loaded only where used: `js/challenge.js` (home game), `js/herorun.js` (hero headline), `js/dotgrid.js` (background, all pages), `js/skillgraph.js` (Contributions evidence map), `js/idcard.js` (Contact card). `assets/` holds the portrait.
- `styles/main.css` holds every style, built on CSS custom properties (colours, type scale, spacing).
- Each page is a small HTML shell with a `data-page` attribute and a container the renderer fills.

## Editing content
- **Add a contribution:** append an object to `contributions.items` in `js/content.js`.
- **Add a project:** append to `projects.items` (`kind: "built"` or `"concept"`).
- **Add a skill:** add it under `learning.used` with at least one evidence link.
- Lines marked `TODO(user)` in `content.js` are facts that still need to be filled in or confirmed.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Tech
HTML5, CSS3, vanilla JavaScript, hosted on Vercel.
