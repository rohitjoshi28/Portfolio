/**
 * "Trace the output": a small Python quiz game for the homepage.
 * Self-contained: no dependencies, no network, no storage. All text comes from
 * PORTFOLIO_CONTENT.home.challenge (rendered with textContent, never as HTML).
 * Every round draws random questions from the bank and shuffles the answer order,
 * so each visit (and each "Play again") is different. Nothing is stored.
 * Exposes one function: window.initPythonChallenge(root, data)
 */
(function () {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Fisher-Yates shuffle on a copy.
  function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function initPythonChallenge(root, data) {
    if (!root || !data || !Array.isArray(data.questions) || data.questions.length === 0) return;

    const bank = data.questions;
    const roundSize = Math.min(data.roundSize || bank.length, bank.length);
    let seen = new Set();   // ids used so far this page view, so "Play again" prefers fresh questions
    let questions = [];
    let total = 0;
    let index = 0;
    let score = 0;
    let answered = false;

    function newRound() {
      let pool = bank.filter(q => !seen.has(q.id));
      if (pool.length < roundSize) { seen = new Set(); pool = bank.slice(); }   // bank exhausted: start over
      questions = shuffled(pool).slice(0, roundSize).map(q => {
        seen.add(q.id);
        return Object.assign({}, q, { options: shuffled(q.options) });
      });
      total = questions.length;
      index = 0;
      score = 0;
    }

    function renderQuestion() {
      const q = questions[index];
      answered = false;
      root.replaceChildren();

      const head = el("div", "challenge-head");
      head.append(el("span", "challenge-label", "Mini challenge"));
      const progress = el("span", "challenge-progress", `Question ${index + 1} of ${total} · Score ${score}`);
      progress.setAttribute("aria-live", "polite");
      head.append(progress);

      const title = el("h2", "challenge-title", data.title || "Trace the output");
      const topic = el("p", "challenge-topic", `${q.topic}: what does this print?`);
      topic.id = "challenge-question";

      const pre = el("pre", "challenge-code");
      pre.setAttribute("tabindex", "0");
      pre.setAttribute("aria-label", "Python code");
      pre.append(el("code", "", q.code));

      const group = el("div", "challenge-options");
      group.setAttribute("role", "group");
      group.setAttribute("aria-labelledby", "challenge-question");
      q.options.forEach((opt, i) => {
        const btn = el("button", "challenge-option");
        btn.type = "button";
        btn.dataset.option = String(i);
        btn.append(el("span", "challenge-key", String(i + 1)), el("code", "challenge-option-text", opt));
        btn.addEventListener("click", () => choose(i));
        group.append(btn);
      });

      const feedback = el("div", "challenge-feedback");
      feedback.id = "challenge-feedback";
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");

      const actions = el("div", "challenge-actions");
      const hint = el("span", "challenge-hint", "Tip: press 1 to 4 to answer.");
      actions.append(hint);

      root.append(head, title, topic, pre, group, feedback, actions);
      if (index === 0) root.insertBefore(el("p", "challenge-intro", data.intro || ""), topic);
    }

    function choose(choice) {
      if (answered) return;
      answered = true;
      const q = questions[index];
      const correctIndex = q.options.indexOf(q.answer);
      const isRight = choice === correctIndex;
      if (isRight) score += 1;

      root.querySelectorAll(".challenge-option").forEach((btn, i) => {
        btn.disabled = true;
        if (i === correctIndex) {
          btn.classList.add("is-correct");
          btn.append(el("span", "challenge-mark", "Correct"));
        } else if (i === choice) {
          btn.classList.add("is-wrong");
          btn.append(el("span", "challenge-mark", "Your answer"));
        }
      });

      const feedback = root.querySelector(".challenge-feedback");
      feedback.append(
        el("strong", "challenge-verdict", isRight ? "Correct. " : `Not quite. It prints ${q.answer}. `),
        document.createTextNode(q.why)
      );
      root.querySelector(".challenge-progress").textContent = `Question ${index + 1} of ${total} · Score ${score}`;

      const actions = root.querySelector(".challenge-actions");
      actions.replaceChildren();
      const isLast = index === total - 1;
      const next = el("button", "btn btn-secondary challenge-next", isLast ? "See my score" : "Next question");
      next.type = "button";
      next.addEventListener("click", () => {
        if (isLast) renderResult();
        else { index += 1; renderQuestion(); focusFirst(); }
      });
      actions.append(next);
      next.focus();
    }

    function renderResult() {
      root.replaceChildren();
      const head = el("div", "challenge-head");
      head.append(el("span", "challenge-label", "Mini challenge"), el("span", "challenge-progress", "Finished"));
      const note =
        score === total ? "A clean sweep." :
        score >= Math.ceil(total * 0.67) ? "Solid. A couple of traps got through." :
        "These traps catch most beginners. Worth another try.";
      const result = el("div", "challenge-result");
      result.setAttribute("role", "status");
      result.append(
        el("p", "challenge-score", `${score} / ${total}`),
        el("p", "challenge-result-note", note)
      );
      const again = el("button", "btn btn-primary challenge-restart", "Play again");
      again.type = "button";
      again.addEventListener("click", () => { newRound(); renderQuestion(); focusFirst(); });
      root.append(head, el("h2", "challenge-title", data.title || "Trace the output"), result, again);
      again.focus();
    }

    function focusFirst() {
      const first = root.querySelector(".challenge-option");
      if (first) first.focus({ preventScroll: true });
    }

    // Keyboard shortcut: digits 1-4 pick an answer while the challenge has focus.
    root.addEventListener("keydown", (e) => {
      if (answered || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = Number(e.key);
      const q = questions[index];
      if (q && Number.isInteger(n) && n >= 1 && n <= q.options.length && root.querySelector(".challenge-option")) {
        e.preventDefault();
        choose(n - 1);
      }
    });

    newRound();
    renderQuestion();
  }

  window.initPythonChallenge = initPythonChallenge;
})();
