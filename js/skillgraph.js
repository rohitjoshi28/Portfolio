/**
 * Skills-to-evidence graph: each skill is linked to the S&AI pull requests that demonstrate it.
 * Built entirely from PORTFOLIO_CONTENT (skills' evidence links and the contribution list), so it
 * never claims a link that the skill list does not already contain.
 * Hover, focus or tap a skill or a PR to highlight its connections; PR nodes link to their card.
 * Exposes: window.initSkillGraph(root, learning, contributions, contributionsHref)
 */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";

  function svg(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => e.setAttribute(k, attrs[k]));
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function initSkillGraph(root, learning, contributions, contributionsHref) {
    if (!root || !learning || !contributions) return false;

    const prs = (contributions.items || []).map(i => ({ number: i.pr.number, id: i.id, task: i.taskId }));
    const known = new Set(prs.map(p => p.number));
    const skills = [];
    (learning.used || []).forEach(group => (group.skills || []).forEach(sk => {
      const nums = [];
      (sk.evidence || []).forEach(ev => {
        const m = /\/pull\/(\d+)/.exec(ev.url || "");
        if (m && known.has(+m[1]) && nums.indexOf(+m[1]) === -1) nums.push(+m[1]);
      });
      if (nums.length) skills.push({ name: sk.name, prs: nums });
    }));
    if (!skills.length || !prs.length) return false;

    const W = 720, ROW = 27, PAD = 22;
    const n = Math.max(skills.length, prs.length);
    const H = PAD * 2 + (n - 1) * ROW;
    const yOf = (i, count) => count === 1 ? H / 2 : PAD + i * ((H - PAD * 2) / (count - 1));
    const XS = 282, XP = 470;

    const graph = svg("svg", { "class": "skill-graph", viewBox: "0 0 " + W + " " + H, role: "group", "aria-label": "Graph linking each skill to the pull requests that demonstrate it" });
    const edges = [], skillNodes = [], prNodes = [];

    skills.forEach((s, si) => s.prs.forEach(num => {
      const pi = prs.findIndex(p => p.number === num);
      const path = svg("path", { "class": "sg-edge", d: "M" + XS + "," + yOf(si, skills.length) + " C" + (XS + 90) + "," + yOf(si, skills.length) + " " + (XP - 90) + "," + yOf(pi, prs.length) + " " + XP + "," + yOf(pi, prs.length), pathLength: 1 });
      path.dataset.s = si; path.dataset.p = pi;
      path.style.transitionDelay = (si * 55) + "ms";
      graph.appendChild(path); edges.push(path);
    }));

    const readout = document.createElement("p");
    readout.className = "sg-readout";
    readout.setAttribute("aria-live", "polite");
    const idle = "Hover, focus or tap a skill or a pull request to see how they connect.";
    readout.textContent = idle;
    let pinned = null;

    function apply(sel) {
      const on = { s: {}, p: {} };
      edges.forEach(e => {
        const hit = sel && ((sel.kind === "s" && +e.dataset.s === sel.i) || (sel.kind === "p" && +e.dataset.p === sel.i));
        e.classList.toggle("is-on", !!hit);
        e.classList.toggle("is-dim", !!sel && !hit);
        if (hit) { on.s[e.dataset.s] = 1; on.p[e.dataset.p] = 1; }
      });
      skillNodes.forEach((g, i) => g.classList.toggle("is-on", !!on.s[i]));
      prNodes.forEach((g, i) => g.classList.toggle("is-on", !!on.p[i]));
      if (!sel) readout.textContent = idle;
      else if (sel.kind === "s") readout.textContent = skills[sel.i].name + " is shown in " + skills[sel.i].prs.map(x => "PR #" + x).join(", ") + ".";
      else readout.textContent = "PR #" + prs[sel.i].number + " (" + prs[sel.i].task + ") shows: " + Object.keys(on.s).map(k => skills[k].name).join(", ") + ".";
    }
    const hover = (sel) => apply(sel);
    const leave = () => apply(pinned);

    skills.forEach((s, i) => {
      const g = svg("g", { "class": "sg-node sg-skill", tabindex: 0, role: "img", "aria-label": s.name + ": " + s.prs.map(x => "PR " + x).join(", ") });
      g.append(svg("text", { x: XS - 12, y: yOf(i, skills.length) + 4, "text-anchor": "end" }, s.name), svg("circle", { cx: XS, cy: yOf(i, skills.length), r: 5 }));
      g.addEventListener("mouseenter", () => hover({ kind: "s", i }));
      g.addEventListener("focus", () => hover({ kind: "s", i }));
      g.addEventListener("mouseleave", leave);
      g.addEventListener("blur", leave);
      g.addEventListener("click", () => { pinned = (pinned && pinned.kind === "s" && pinned.i === i) ? null : { kind: "s", i }; apply(pinned); });
      graph.appendChild(g); skillNodes.push(g);
    });
    prs.forEach((p, i) => {
      const a = svg("a", { href: contributionsHref + "#contribution-" + p.id, "class": "sg-node sg-pr", "aria-label": "Pull request " + p.number + ", " + p.task + ". Opens its card." });
      a.append(svg("circle", { cx: XP, cy: yOf(i, prs.length), r: 5 }), svg("text", { x: XP + 12, y: yOf(i, prs.length) + 4 }, p.task + "  #" + p.number));
      a.addEventListener("mouseenter", () => hover({ kind: "p", i }));
      a.addEventListener("focus", () => hover({ kind: "p", i }));
      a.addEventListener("mouseleave", leave);
      a.addEventListener("blur", leave);
      graph.appendChild(a); prNodes.push(a);
    });

    const scroller = document.createElement("div");
    scroller.className = "skill-graph-scroll";
    scroller.appendChild(graph);
    root.replaceChildren(scroller, readout);

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) { graph.classList.add("is-drawn"); io.disconnect(); }
      }, { threshold: 0.2 });
      io.observe(graph);
    } else graph.classList.add("is-drawn");
    return true;
  }

  window.initSkillGraph = initSkillGraph;
})();
