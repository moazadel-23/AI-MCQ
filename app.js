(() => {
  const PER_PAGE = 10, TOTAL = QUESTIONS.length, PAGES = Math.ceil(TOTAL / PER_PAGE);
  const KEY = "ai-exam-state-v1";
  const $ = id => document.getElementById(id);
  const TR_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;
  const translated = new Set();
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
    const a = state.answers[q.id], isAr = translated.has(q.id), card = document.createElement("article");
    card.className = "q-card" + (q.id === state.current ? " focus" : "") + (isAr ? " translated" : "");
    card.id = "q" + q.id;
    card.innerHTML = `<div class="q-title"><span class="q-num">${q.id}</span><div class="q-text-wrap"><span class="q-en"></span><span class="q-ar" dir="rtl" lang="ar"></span></div><button type="button" class="tr-btn${isAr ? " active" : ""}" aria-pressed="${isAr}" aria-label="Translate question and answers" title="${isAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات"}">${TR_ICON}<span class="tr-lbl">ع</span></button></div><div class="opts"></div><div class="fb"></div>`;
    card.querySelector(".q-en").textContent = q.text;
    card.querySelector(".q-ar").textContent = q.textAr || "";
    const trBtn = card.querySelector(".tr-btn");
    trBtn.onclick = () => {
      const nowAr = !translated.has(q.id);
      if (nowAr) translated.add(q.id); else translated.delete(q.id);
      card.classList.toggle("translated", nowAr);
      trBtn.classList.toggle("active", nowAr);
      trBtn.setAttribute("aria-pressed", String(nowAr));
      trBtn.title = nowAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات";
    };
    const opts = card.querySelector(".opts");
    q.options.forEach(o => {
      const b = document.createElement("button");
      b.className = "opt"; b.disabled = !!a;
      b.innerHTML = `<span class="ltr">${o.letter}</span><span class="opt-body"><span class="opt-en"></span><span class="opt-ar" dir="rtl" lang="ar"></span></span>`;
      b.querySelector(".opt-en").textContent = o.text;
      b.querySelector(".opt-ar").textContent = o.textAr || "";
      if (a) { if (o.letter === q.answer) b.classList.add("correct"); else if (o.letter === a) b.classList.add("wrong"); }
      b.onclick = () => answer(q.id, o.letter);
      opts.appendChild(b);
    });
    if (a) {
      const ok = a === q.answer, fb = card.querySelector(".fb");
      const corr = q.options.find(o => o.letter === q.answer);
      fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✔ Correct Answer!" : "✘ Incorrect Answer!"}<small></small><div class="fb-ar" dir="rtl" lang="ar"></div></div>`;
      fb.querySelector("small").textContent = (ok ? "" : `Correct answer: ${corr.letter}. ${corr.text}. `) + (q.explanation || "");
      if (ok && !q.explanation) fb.querySelector("small").remove();
      fb.querySelector(".fb-ar").textContent = ok ? "✔ إجابة صحيحة!" : `✘ إجابة خاطئة! الإجابة الصحيحة: ${corr.letter}. ${corr.textAr || corr.text}`;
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
        const getAr = l => { const o = q.options.find(x => x.letter === l); return o ? `${o.letter}. ${o.textAr || o.text}` : ""; };
        const isAr = translated.has(q.id);
        const d = document.createElement("div"); d.className = "rev-item " + st + (isAr ? " translated" : "");
        d.innerHTML = `<div class="rev-head"><div class="q-text-wrap"><b></b><span class="q-ar" dir="rtl" lang="ar"></span></div><button type="button" class="tr-btn${isAr ? " active" : ""}" aria-pressed="${isAr}" aria-label="Translate question and answers" title="${isAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات"}">${TR_ICON}<span class="tr-lbl">ع</span></button></div><p>Your answer: <span class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}"></span></p><p class="rev-ar" dir="rtl" lang="ar"></p><p>Correct answer: <span class="tag g"></span></p><p class="rev-ar" dir="rtl" lang="ar"></p><p class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}">${st === "correct" ? "✔ Correct" : st === "wrong" ? "✘ Mistake" : "— Unanswered"}</p>`;
        d.querySelector("b").textContent = `${q.id}. ${q.text}`;
        d.querySelector(".q-ar").textContent = q.textAr || "";
        const t = d.querySelectorAll(".tag");
        t[0].textContent = a ? get(a) : "Not answered"; t[1].textContent = get(q.answer);
        const ars = d.querySelectorAll(".rev-ar");
        ars[0].textContent = "إجابتك: " + (a ? getAr(a) : "لم تتم الإجابة");
        ars[1].textContent = "الإجابة الصحيحة: " + getAr(q.answer);
        const trBtn = d.querySelector(".tr-btn");
        trBtn.onclick = () => {
          const nowAr = !translated.has(q.id);
          if (nowAr) translated.add(q.id); else translated.delete(q.id);
          d.classList.toggle("translated", nowAr);
          trBtn.classList.toggle("active", nowAr);
          trBtn.setAttribute("aria-pressed", String(nowAr));
          trBtn.title = nowAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات";
        };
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
      prevTheme = state.theme; translated.clear(); state = fresh(); save(); render(); window.scrollTo({ top: 0 });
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
