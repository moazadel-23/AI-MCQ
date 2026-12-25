(() => {
  const PER_PAGE = 10, TOTAL = QUESTIONS.length, PAGES = Math.ceil(TOTAL / PER_PAGE);
  const KEY = "ai-exam-state-v1";
  const $ = id => document.getElementById(id);
  let prevTheme = null;
  let state = load();

  function fresh() { return { answers: {}, page: 1, current: 1, theme: prevTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), showResults: false }; }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.answers) return s; } catch (e) {}
    return fresh();
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const level = p => p >= 90 ? "Excellent 🏆" : p >= 80 ? "Very Good 🥇" : p >= 70 ? "Good 🥈" : p >= 60 ? "Average 🥉" : p >= 50 ? "Needs Improvement" : "Keep Practicing";
  function calc() {
    let correct = 0, wrong = 0;
    QUESTIONS.forEach(q => { const a = state.answers[q.id]; if (a) a === q.answer ? correct++ : wrong++; });
    const answered = correct + wrong;
    return { correct, wrong, answered, remaining: TOTAL - answered, accuracy: answered ? Math.round(correct / answered * 1000) / 10 : 0, score: Math.round(correct / TOTAL * 1000) / 10 };
  }
  const stat = (cls, v, l) => `<div class="stat ${cls}"><b>${v}</b><span>${l}</span></div>`;

  function renderStats() {
    const s = calc();
    $("stats").innerHTML = stat("", TOTAL, "Total") + stat("p", s.answered, "Answered") + stat("g", s.correct, "Correct") + stat("r", s.wrong, "Incorrect") + stat("", s.remaining, "Remaining") + stat("p", s.accuracy + "%", "Accuracy");
    $("progressFill").style.width = (s.answered / TOTAL * 100) + "%";
    $("progressText").textContent = `${s.answered}/${TOTAL} (${Math.round(s.answered / TOTAL * 100)}%)`;
    $("levelBadge").textContent = s.answered ? level(s.accuracy) : "Not started";
  }

  function renderNav() {
    $("navGrid").innerHTML = "";
    QUESTIONS.forEach(q => {
      const a = state.answers[q.id], b = document.createElement("button");
      b.textContent = q.id;
      b.className = (a ? (a === q.answer ? "correct" : "wrong") : "") + (q.id === state.current ? " current" : "");
      b.title = `Question ${q.id}`;
      b.onclick = () => goToQuestion(q.id);
      $("navGrid").appendChild(b);
    });
  }

  function questionCard(q) {
    const a = state.answers[q.id], card = document.createElement("article");
    card.className = "q-card" + (q.id === state.current ? " focus" : "");
    card.id = "q" + q.id;
    card.innerHTML = `<div class="q-title"><span class="q-num">${q.id}</span><span></span></div><div class="opts"></div><div class="fb"></div>`;
    card.querySelector(".q-title span:last-child").textContent = q.text;
    const opts = card.querySelector(".opts");
    q.options.forEach(o => {
      const b = document.createElement("button");
      b.className = "opt"; b.disabled = !!a;
      b.innerHTML = `<span class="ltr">${o.letter}</span><span></span>`;
      b.lastChild.textContent = o.text;
      if (a) { if (o.letter === q.answer) b.classList.add("correct"); else if (o.letter === a) b.classList.add("wrong"); }
      b.onclick = () => answer(q.id, o.letter);
      opts.appendChild(b);
    });
    if (a) {
      const ok = a === q.answer, fb = card.querySelector(".fb");
      const corr = q.options.find(o => o.letter === q.answer);
      fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✔ Correct Answer!" : "✘ Incorrect Answer!"}<small></small></div>`;
      fb.querySelector("small").textContent = (ok ? "" : `Correct answer: ${corr.letter}. ${corr.text}. `) + (q.explanation || "");
      if (ok && !q.explanation) fb.querySelector("small").remove();
    }
    return card;
  }

  function renderPage(scrollTo) {
    const start = (state.page - 1) * PER_PAGE;
    $("pageTitle").textContent = `Page ${state.page} of ${PAGES}`;
    $("rangeText").textContent = `Questions ${start + 1}–${start + PER_PAGE}`;
    $("pagerInfo").textContent = `Page ${state.page} of ${PAGES}`;
    $("prevBtn").disabled = state.page === 1;
    $("nextBtn").disabled = state.page === PAGES;
    const box = $("questions"); box.innerHTML = "";
    QUESTIONS.slice(start, start + PER_PAGE).forEach(q => box.appendChild(questionCard(q)));
    if (scrollTo) { const el = $("q" + scrollTo); el ? el.scrollIntoView({ behavior: "smooth", block: "start" }) : window.scrollTo({ top: 0, behavior: "smooth" }); }
  }

  function answer(id, letter) {
    if (state.answers[id]) return; // locked
    state.answers[id] = letter; state.current = id; save();
    const q = QUESTIONS[id - 1], old = $("q" + id);
    old.replaceWith(questionCard(q));
    renderStats(); renderNav();
    if (calc().answered === TOTAL) setTimeout(() => { state.showResults = true; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }, 900);
  }

  function goToQuestion(id) {
    state.showResults = false; state.current = id; state.page = Math.ceil(id / PER_PAGE); save();
    render(id);
  }
  function goPage(p) { state.page = Math.min(PAGES, Math.max(1, p)); state.current = (state.page - 1) * PER_PAGE + 1; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }

  function renderResults() {
    const s = calc(), v = $("resultsView");
    v.innerHTML = `<div class="res-hero"><h2>Final Results</h2><div class="res-score">${s.correct}<small style="font-size:.4em;color:var(--muted)"> / ${TOTAL}</small></div>
      <div class="res-level">${level(s.score)}</div>
      <div class="progress"><div class="progress-fill" style="width:${s.score}%"></div></div>
      <div class="res-grid">${stat("", TOTAL, "Total Questions") + stat("g", s.correct, "Correct") + stat("r", s.wrong, "Incorrect") + stat("", s.remaining, "Unanswered") + stat("p", s.correct + " / " + TOTAL, "Final Score") + stat("p", s.accuracy + "%", "Accuracy (answered)") + stat("p", s.score + "%", "Overall Score")}</div>
      <div class="res-actions"><button class="btn" id="backBtn">← Back to Exam</button><button class="btn danger" id="restartRes">↻ Restart Exam</button></div></div>
      <div class="review"><h3>Detailed Review</h3><div class="filters" id="filters"></div><div id="revList"></div></div>`;
    const draw = f => {
      $("revList").innerHTML = "";
      QUESTIONS.forEach(q => {
        const a = state.answers[q.id], st = !a ? "none" : a === q.answer ? "correct" : "wrong";
        if (f !== "all" && f !== st) return;
        const get = l => { const o = q.options.find(x => x.letter === l); return o ? `${o.letter}. ${o.text}` : ""; };
        const d = document.createElement("div"); d.className = "rev-item " + st;
        d.innerHTML = `<b></b><p>Your answer: <span class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}"></span></p><p>Correct answer: <span class="tag g"></span></p><p class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}">${st === "correct" ? "✔ Correct" : st === "wrong" ? "✘ Mistake" : "— Unanswered"}</p>`;
        d.querySelector("b").textContent = `${q.id}. ${q.text}`;
        const t = d.querySelectorAll(".tag");
        t[0].textContent = a ? get(a) : "Not answered"; t[1].textContent = get(q.answer);
        $("revList").appendChild(d);
      });
    };
    [["all", "All"], ["wrong", "Mistakes"], ["correct", "Correct"], ["none", "Unanswered"]].forEach(([k, l]) => {
      const b = document.createElement("button"); b.className = "btn" + (k === "all" ? " active" : ""); b.textContent = l;
      b.onclick = () => { document.querySelectorAll("#filters .btn").forEach(x => x.classList.remove("active")); b.classList.add("active"); draw(k); };
      $("filters").appendChild(b);
    });
    draw("all");
    $("backBtn").onclick = () => { state.showResults = false; save(); render(); };
    $("restartRes").onclick = confirmRestart;
  }

  function render(scrollTo) {
    document.documentElement.dataset.theme = state.theme;
    $("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    renderStats();
    $("examView").hidden = state.showResults; document.querySelector(".navigator").hidden = state.showResults; $("navFab").hidden = state.showResults;
    $("resultsView").hidden = !state.showResults;
    if (state.showResults) renderResults(); else { renderNav(); renderPage(scrollTo); }
  }

  function confirmDialog(title, msg, onYes) {
    $("modalTitle").textContent = title; $("modalMsg").textContent = msg; $("modal").hidden = false;
    $("modalNo").onclick = () => $("modal").hidden = true;
    $("modalYes").onclick = () => { $("modal").hidden = true; onYes(); };
  }
  function confirmRestart() {
    confirmDialog("Restart exam?", "All your answers and progress will be erased. This cannot be undone.", () => {
      prevTheme = state.theme; state = fresh(); save(); render(); window.scrollTo({ top: 0 });
    });
  }

  const setNav = open => { document.querySelector(".navigator").classList.toggle("open", open); $("navBackdrop").classList.toggle("show", open); };
  $("navFab").onclick = () => setNav(true);
  $("navClose").onclick = $("navBackdrop").onclick = () => setNav(false);
  $("navGrid").addEventListener("click", () => setNav(false));
  $("prevBtn").onclick = () => goPage(state.page - 1);
  $("nextBtn").onclick = () => goPage(state.page + 1);
  $("restartTop").onclick = confirmRestart;
  $("themeBtn").onclick = () => { state.theme = state.theme === "dark" ? "light" : "dark"; save(); render(); };
  $("finishBtn").onclick = () => {
    const rem = calc().remaining;
    const go = () => { state.showResults = true; save(); render(); window.scrollTo({ top: 0 }); };
    rem ? confirmDialog("Finish early?", `${rem} question(s) are still unanswered. View results anyway?`, go) : go();
  };
  render();
})();
