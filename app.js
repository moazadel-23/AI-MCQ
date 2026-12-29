(() => {
  const PER_PAGE = 10;
  const QUICK_COUNT = 20;
  const QUICK_SECONDS = 600; // 10 minutes
  const KEY = "ai-exam-state-v2";
  const LEGACY_KEY = "ai-exam-state-v1";
  const $ = id => document.getElementById(id);

  const TR_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;

  // Unified pool for Quick Exam: 100 MCQs + 20 Bonus MCQs = 120 MCQs
  const POOL = [
    ...QUESTIONS.map(q => ({ ...q, poolId: "m" + q.id, source: "100 MCQs · Q" + q.id })),
    ...BONUS_EXAM.sectionA.map(q => ({ ...q, poolId: "b" + q.id, source: "Bonus Exam · Q" + q.id }))
  ];
  const POOL_MAP = new Map(POOL.map(q => [q.poolId, q]));

  const translated = new Set();
  let timerId = null;

  function freshMcq100() {
    return { answers: {}, page: 1, current: 1, showResults: false };
  }
  function freshBonus() {
    return { section: "A", answers: {}, current: 1, showResults: false, showModelB: true, showModelC: true };
  }
  function freshQuick() {
    return { status: "idle", questionIds: [], answers: {}, page: 1, current: 1, remainingSec: QUICK_SECONDS, totalSec: QUICK_SECONDS, timedOut: false, showResults: false };
  }
  function freshAll(theme) {
    return {
      mode: "home",
      theme: theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      mcq100: freshMcq100(),
      bonus: freshBonus(),
      quick: freshQuick()
    };
  }

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.mcq100 && s.bonus && s.quick) {
        return {
          mode: "home",
          theme: s.theme === "dark" ? "dark" : "light",
          mcq100: { ...freshMcq100(), ...s.mcq100 },
          bonus: { ...freshBonus(), ...s.bonus },
          quick: { ...freshQuick(), ...s.quick }
        };
      }
    } catch (e) {}
    // Migrate v1 state if present
    try {
      const old = JSON.parse(localStorage.getItem(LEGACY_KEY));
      if (old && old.answers) {
        const migrated = freshAll(old.theme);
        migrated.mcq100 = {
          answers: old.answers || {},
          page: old.page || 1,
          current: old.current || 1,
          showResults: !!old.showResults
        };
        return migrated;
      }
    } catch (e) {}
    return freshAll();
  }

  let state = load();
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const fmtTime = sec => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  const level = p =>
    p >= 90 ? "Excellent 🏆" :
    p >= 80 ? "Very Good 🥇" :
    p >= 70 ? "Good 🥈" :
    p >= 60 ? "Average 🥉" :
    p >= 50 ? "Needs Improvement" : "Keep Practicing";

  const stat = (cls, v, l) => `<div class="stat ${cls}"><b>${v}</b><span>${l}</span></div>`;

  function getQuickQuestions() {
    return state.quick.questionIds
      .map((pid, idx) => {
        const base = POOL_MAP.get(pid);
        return base ? { ...base, id: idx + 1 } : null;
      })
      .filter(Boolean);
  }

  function calcFor(list, answers) {
    let correct = 0, wrong = 0;
    const total = list.length;
    list.forEach(q => {
      const a = answers[q.id];
      if (a) (a === q.answer ? correct++ : wrong++);
    });
    const answered = correct + wrong;
    return {
      total,
      correct,
      wrong,
      answered,
      remaining: total - answered,
      accuracy: answered ? Math.round(correct / answered * 1000) / 10 : 0,
      score: total ? Math.round(correct / total * 1000) / 10 : 0
    };
  }

  // ---- Timer Engine for Quick Exam ----
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function syncTimerVisuals() {
    const qk = state.quick;
    const quickPills = document.querySelectorAll('[data-pill="quick"]');
    let qText = "10:00", isWarn = false, isDanger = false;
    if (qk.status === "running") {
      qText = "⏱ " + fmtTime(qk.remainingSec);
      isWarn = qk.remainingSec <= 120 && qk.remainingSec > 60;
      isDanger = qk.remainingSec <= 60;
    } else if (qk.status === "finished") {
      const s = calcFor(getQuickQuestions(), qk.answers);
      qText = `${s.correct}/${QUICK_COUNT}`;
    }
    quickPills.forEach(pill => {
      pill.textContent = qText;
      pill.classList.toggle("warn", isWarn);
      pill.classList.toggle("danger", isDanger);
    });

    const clockEl = $("quickClock");
    const timerBar = $("quickTimerFill");
    const timerCard = $("quickTimerBanner");
    if (clockEl && qk.status === "running") {
      clockEl.textContent = fmtTime(qk.remainingSec);
      const pct = (qk.remainingSec / qk.totalSec) * 100;
      if (timerBar) timerBar.style.width = pct + "%";
      if (timerCard) {
        timerCard.classList.toggle("warn", qk.remainingSec <= 120 && qk.remainingSec > 60);
        timerCard.classList.toggle("danger", qk.remainingSec <= 60);
      }
    }
    const statTimer = $("statTimerVal");
    if (statTimer && qk.status === "running") {
      statTimer.textContent = fmtTime(qk.remainingSec);
    }
    const homePill = $("homeQuickPill");
    if (homePill && qk.status === "running") {
      homePill.textContent = "⏱ " + fmtTime(qk.remainingSec) + " Left";
    }
  }

  function ensureTimer() {
    if (state.quick.status !== "running") { stopTimer(); return; }
    if (timerId) return;
    timerId = setInterval(() => {
      if (state.quick.status !== "running") { stopTimer(); return; }
      state.quick.remainingSec = Math.max(0, state.quick.remainingSec - 1);
      save();
      syncTimerVisuals();
      if (state.quick.remainingSec <= 0) {
        finishQuickExam(true);
      }
    }, 1000);
  }

  function startNewQuickExam() {
    stopTimer();
    // Fisher-Yates shuffle on POOL
    const copy = POOL.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const picked = copy.slice(0, QUICK_COUNT).map(q => q.poolId);
    state.quick = {
      status: "running",
      questionIds: picked,
      answers: {},
      page: 1,
      current: 1,
      remainingSec: QUICK_SECONDS,
      totalSec: QUICK_SECONDS,
      timedOut: false,
      showResults: false
    };
    state.mode = "quick";
    save();
    ensureTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finishQuickExam(timedOut) {
    stopTimer();
    state.quick.status = "finished";
    state.quick.timedOut = !!timedOut;
    state.quick.showResults = true;
    save();
    syncTimerVisuals();
    if (state.mode === "quick") {
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ---- Mode Bar & Header Stats ----
  function renderModeBar() {
    document.querySelectorAll(".mode-btn").forEach(btn => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });

    const m100 = calcFor(QUESTIONS, state.mcq100.answers);
    const m100Txt = m100.answered ? `${m100.answered}/100` : "100 Qs";
    document.querySelectorAll('[data-pill="mcq100"]').forEach(el => { el.textContent = m100Txt; });

    const bA = calcFor(BONUS_EXAM.sectionA, state.bonus.answers);
    const bTxt = bA.answered ? `A: ${bA.answered}/20` : "40 Marks";
    document.querySelectorAll('[data-pill="bonus"]').forEach(el => { el.textContent = bTxt; });

    syncTimerVisuals();
  }

  function renderTopStats() {
    const progressRow = $("progressRow");
    if (state.mode === "mcq100") {
      $("brandSub").textContent = "100 Multiple Choice Questions";
      const s = calcFor(QUESTIONS, state.mcq100.answers);
      $("stats").innerHTML =
        stat("", s.total, "Total") +
        stat("p", s.answered, "Answered") +
        stat("g", s.correct, "Correct") +
        stat("r", s.wrong, "Incorrect") +
        stat("", s.remaining, "Remaining") +
        stat("p", s.accuracy + "%", "Accuracy");
      progressRow.hidden = false;
      $("progressFill").style.width = (s.answered / s.total * 100) + "%";
      $("progressText").textContent = `${s.answered}/${s.total} (${Math.round(s.answered / s.total * 100)}%)`;
      $("levelBadge").textContent = s.answered ? level(s.accuracy) : "Not started";
    } else if (state.mode === "bonus") {
      $("brandSub").textContent = "Bonus Exam — Artificial Intelligence (40 Marks)";
      const s = calcFor(BONUS_EXAM.sectionA, state.bonus.answers);
      if (state.bonus.section === "A") {
        $("stats").innerHTML =
          stat("", 20, "Total") +
          stat("p", s.answered, "Answered") +
          stat("g", s.correct, "Correct") +
          stat("r", s.wrong, "Incorrect") +
          stat("", s.remaining, "Remaining") +
          stat("p", s.accuracy + "%", "Accuracy");
        progressRow.hidden = false;
        $("progressFill").style.width = (s.answered / 20 * 100) + "%";
        $("progressText").textContent = `Section A: ${s.answered}/20 (${Math.round(s.answered / 20 * 100)}%)`;
        $("levelBadge").textContent = s.answered ? level(s.accuracy) : "Not started";
      } else {
        $("stats").innerHTML =
          stat("p", "20", "Sec A (MCQ)") +
          stat("g", "10", "Sec B (Short)") +
          stat("p", "10", "Sec C (Long)") +
          stat("g", "40", "Total Marks");
        progressRow.hidden = false;
        $("progressFill").style.width = "100%";
        $("progressText").textContent = "Bonus Exam · Model Solutions";
        $("levelBadge").textContent = "Solved Guide ✅";
      }
    } else {
      $("brandSub").textContent = "Quick Exam — 20 Questions · 10 Minutes";
      const qk = state.quick;
      if (qk.status === "idle") {
        $("stats").innerHTML =
          stat("p", QUICK_COUNT, "Questions") +
          stat("g", "10:00", "Time Limit") +
          stat("", POOL.length, "Pool Size");
        progressRow.hidden = true;
      } else {
        const list = getQuickQuestions();
        const s = calcFor(list, qk.answers);
        const tCls = qk.status === "running"
          ? (qk.remainingSec <= 60 ? "r" : qk.remainingSec <= 120 ? "w" : "p")
          : "p";
        const timeStr = qk.status === "running" ? fmtTime(qk.remainingSec) : fmtTime(qk.totalSec - qk.remainingSec);
        const timeLbl = qk.status === "running" ? "Time Left" : "Time Used";
        if (qk.status === "running") {
          $("stats").innerHTML =
            `<div class="stat ${tCls}"><b id="statTimerVal">${timeStr}</b><span>${timeLbl}</span></div>` +
            stat("p", `${s.answered}/${s.total}`, "Answered") +
            stat("", s.remaining, "Remaining") +
            stat("", s.total, "Total");
        } else {
          $("stats").innerHTML =
            `<div class="stat ${tCls}"><b id="statTimerVal">${timeStr}</b><span>${timeLbl}</span></div>` +
            stat("p", `${s.answered}/${s.total}`, "Answered") +
            stat("g", s.correct, "Correct") +
            stat("r", s.wrong, "Incorrect") +
            stat("p", s.accuracy + "%", "Accuracy");
        }
        progressRow.hidden = false;
        $("progressFill").style.width = (s.answered / s.total * 100) + "%";
        $("progressText").textContent = `${s.answered}/${s.total} (${Math.round(s.answered / s.total * 100)}%)`;
        $("levelBadge").textContent = qk.status === "finished"
          ? (qk.timedOut ? "⏰ Time's Up" : level(s.score))
          : (s.remaining === 0 ? "Ready to Submit ✅" : "Exam in Progress");
      }
    }
  }

  // ---- Reusable MCQ Card ----
  function makeTrKey(prefix, id) { return `${prefix}:${id}`; }

  function mcqCard(q, opts) {
    const { prefix, userAnswer, currentId, revealAnswer, deferGrading, showSource, onAnswer } = opts;
    const trKey = makeTrKey(prefix, q.id);
    const isAr = translated.has(trKey);
    const card = document.createElement("article");
    card.className = "q-card" + (q.id === currentId ? " focus" : "") + (isAr ? " translated" : "");
    card.id = "q" + q.id;

    const srcBadge = showSource && q.source ? `<span class="src-chip">${q.source}</span>` : "";
    card.innerHTML = `<div class="q-title"><span class="q-num">${q.id}</span><div class="q-text-wrap"><span class="q-en"></span>${srcBadge}<span class="q-ar" dir="rtl" lang="ar"></span></div><button type="button" class="tr-btn${isAr ? " active" : ""}" aria-pressed="${isAr}" aria-label="Translate question and answers" title="${isAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات"}">${TR_ICON}<span class="tr-lbl">ع</span></button></div><div class="opts"></div><div class="fb"></div>`;
    card.querySelector(".q-en").textContent = q.text;
    card.querySelector(".q-ar").textContent = q.textAr || "";

    const trBtn = card.querySelector(".tr-btn");
    trBtn.onclick = () => {
      const nowAr = !translated.has(trKey);
      if (nowAr) translated.add(trKey); else translated.delete(trKey);
      card.classList.toggle("translated", nowAr);
      trBtn.classList.toggle("active", nowAr);
      trBtn.setAttribute("aria-pressed", String(nowAr));
      trBtn.title = nowAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات";
    };

    const optsBox = card.querySelector(".opts");
    const locked = deferGrading ? false : (!!userAnswer || !!revealAnswer);
    q.options.forEach(o => {
      const b = document.createElement("button");
      b.className = "opt";
      b.disabled = locked;
      b.innerHTML = `<span class="ltr">${o.letter}</span><span class="opt-body"><span class="opt-en"></span><span class="opt-ar" dir="rtl" lang="ar"></span></span>`;
      b.querySelector(".opt-en").textContent = o.text;
      b.querySelector(".opt-ar").textContent = o.textAr || "";
      if (deferGrading) {
        if (userAnswer && o.letter === userAnswer) b.classList.add("selected");
      } else if (userAnswer) {
        if (o.letter === q.answer) b.classList.add("correct");
        else if (o.letter === userAnswer) b.classList.add("wrong");
      } else if (revealAnswer && o.letter === q.answer) {
        b.classList.add("correct");
      }
      if (!locked && onAnswer) b.onclick = () => onAnswer(q.id, o.letter);
      optsBox.appendChild(b);
    });

    const fb = card.querySelector(".fb");
    const corr = q.options.find(o => o.letter === q.answer);
    if (!deferGrading && userAnswer) {
      const ok = userAnswer === q.answer;
      fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">${ok ? "✔ Correct Answer!" : "✘ Incorrect Answer!"}<small></small><div class="fb-ar" dir="rtl" lang="ar"></div></div>`;
      const smallText = (ok ? "" : `Correct answer: ${corr.letter}. ${corr.text}. `) + (q.explanation || "");
      if (smallText) fb.querySelector("small").textContent = smallText;
      else fb.querySelector("small").remove();
      const arLine = ok
        ? ("✔ إجابة صحيحة!" + (q.explanationAr ? " — " + q.explanationAr : ""))
        : (`✘ إجابة خاطئة! الإجابة الصحيحة: ${corr.letter}. ${corr.textAr || corr.text}` + (q.explanationAr ? " — " + q.explanationAr : ""));
      fb.querySelector(".fb-ar").textContent = arLine;
    } else if (!deferGrading && revealAnswer) {
      fb.innerHTML = `<div class="feedback ok">✔ Model Answer: ${corr.letter}. ${corr.text}<small></small><div class="fb-ar" dir="rtl" lang="ar"></div></div>`;
      if (q.explanation) fb.querySelector("small").textContent = q.explanation;
      else fb.querySelector("small").remove();
      fb.querySelector(".fb-ar").textContent =
        `✔ الإجابة النموذجية: ${corr.letter}. ${corr.textAr || corr.text}` +
        (q.explanationAr ? " — " + q.explanationAr : "");
    }
    return card;
  }

  // ---- Bonus Short & Long Cards ----
  function subjectiveCard(item, sectionKey, defaultVisible) {
    const trKey = makeTrKey("bonus" + sectionKey, item.id);
    const isAr = translated.has(trKey);
    const card = document.createElement("article");
    card.className = "q-card subj-card" + (isAr ? " translated" : "");
    card.id = "q" + item.id;

    card.innerHTML = `
      <div class="q-title">
        <span class="q-num">${item.id}</span>
        <div class="q-text-wrap">
          <span class="q-en"></span>
          <span class="q-ar" dir="rtl" lang="ar"></span>
        </div>
        <button type="button" class="tr-btn${isAr ? " active" : ""}" aria-pressed="${isAr}" aria-label="Translate question and answer" title="${isAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابة"}">${TR_ICON}<span class="tr-lbl">ع</span></button>
      </div>
      <div class="model-ans-wrap">
        <div class="model-ans-head">
          <span class="model-badge">✅ Model Answer</span>
          <button type="button" class="btn-mini toggle-ans">${defaultVisible ? "Hide" : "Show Answer"}</button>
        </div>
        <div class="model-ans-body"${defaultVisible ? "" : " hidden"}></div>
      </div>
    `;
    card.querySelector(".q-en").textContent = item.q;
    card.querySelector(".q-ar").textContent = item.qAr || "";

    const body = card.querySelector(".model-ans-body");
    if (item.a) {
      const pEn = document.createElement("p");
      pEn.className = "ans-en";
      pEn.textContent = item.a;
      const pAr = document.createElement("p");
      pAr.className = "ans-ar";
      pAr.dir = "rtl";
      pAr.lang = "ar";
      pAr.textContent = item.aAr || "";
      body.append(pEn, pAr);
    } else if (item.points) {
      const ulEn = document.createElement("ul");
      ulEn.className = "ans-list";
      item.points.forEach(pt => {
        const li = document.createElement("li");
        if (pt.startsWith("  ")) li.className = "diagram-line";
        li.textContent = pt;
        ulEn.appendChild(li);
      });
      const ulAr = document.createElement("ul");
      ulAr.className = "ans-list ans-ar";
      ulAr.dir = "rtl";
      ulAr.lang = "ar";
      (item.pointsAr || []).forEach(pt => {
        const li = document.createElement("li");
        if (pt.startsWith("  ")) li.className = "diagram-line";
        li.textContent = pt;
        ulAr.appendChild(li);
      });
      body.append(ulEn, ulAr);
    }

    const toggleBtn = card.querySelector(".toggle-ans");
    toggleBtn.onclick = () => {
      const willShow = body.hidden;
      body.hidden = !willShow;
      toggleBtn.textContent = willShow ? "Hide" : "Show Answer";
    };

    const trBtn = card.querySelector(".tr-btn");
    trBtn.onclick = () => {
      const nowAr = !translated.has(trKey);
      if (nowAr) translated.add(trKey); else translated.delete(trKey);
      card.classList.toggle("translated", nowAr);
      trBtn.classList.toggle("active", nowAr);
      trBtn.setAttribute("aria-pressed", String(nowAr));
      trBtn.title = nowAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابة";
    };
    return card;
  }

  // ---- Navigator Rendering ----
  function renderNavFor(items, opts) {
    const { answers, currentId, solvedAll, deferGrading, onJump, title, showLegend } = opts;
    $("navTitle").textContent = title || "Question Navigator";
    const legend = $("navLegend");
    legend.hidden = showLegend === false;
    if (showLegend !== false) {
      legend.innerHTML = deferGrading
        ? `<li><i class="dot answered"></i>Answered</li><li><i class="dot none"></i>Unanswered</li><li><i class="dot current"></i>Current</li>`
        : `<li><i class="dot correct"></i>Correct</li><li><i class="dot wrong"></i>Incorrect</li><li><i class="dot none"></i>Unanswered</li><li><i class="dot current"></i>Current</li>`;
    }
    const grid = $("navGrid");
    grid.innerHTML = "";
    grid.className = "nav-grid" + (items.length <= 20 ? " compact" : "");
    items.forEach(item => {
      const b = document.createElement("button");
      b.textContent = item.id;
      let cls = "";
      if (solvedAll) {
        cls = "correct";
      } else if (answers) {
        const a = answers[item.id];
        if (a) cls = deferGrading ? "answered" : (a === item.answer ? "correct" : "wrong");
      }
      if (item.id === currentId) cls += " current";
      b.className = cls.trim();
      b.title = `Question ${item.id}`;
      b.onclick = () => onJump(item.id);
      grid.appendChild(b);
    });
  }

  // ---- Reusable Results Renderer (100 MCQ, Bonus Sec A, Quick Exam) ----
  function renderResultsFor(cfg) {
    const { title, list, answers, prefix, extraBanner, backLabel, restartLabel, onBack, onRestart } = cfg;
    const s = calcFor(list, answers);
    const v = $("resultsView");
    v.innerHTML = `
      <div class="res-hero">
        ${extraBanner || ""}
        <h2>${title}</h2>
        <div class="res-score">${s.correct}<small style="font-size:.4em;color:var(--muted)"> / ${s.total}</small></div>
        <div class="res-level">${level(s.score)}</div>
        <div class="progress"><div class="progress-fill" style="width:${s.score}%"></div></div>
        <div class="res-grid">
          ${stat("", s.total, "Total Questions") +
            stat("g", s.correct, "Correct") +
            stat("r", s.wrong, "Incorrect") +
            stat("", s.remaining, "Unanswered") +
            stat("p", `${s.correct} / ${s.total}`, "Final Score") +
            stat("p", s.accuracy + "%", "Accuracy") +
            stat("p", s.score + "%", "Overall Score")}
        </div>
        <div class="res-actions">
          ${backLabel ? `<button class="btn" id="backBtn">${backLabel}</button>` : ""}
          <button class="btn primary" id="restartRes">${restartLabel}</button>
        </div>
      </div>
      <div class="review">
        <h3>Detailed Review</h3>
        <div class="filters" id="filters"></div>
        <div id="revList"></div>
      </div>`;

    const draw = f => {
      $("revList").innerHTML = "";
      list.forEach(q => {
        const a = answers[q.id];
        const st = !a ? "none" : a === q.answer ? "correct" : "wrong";
        if (f !== "all" && f !== st) return;
        const get = l => { const o = q.options.find(x => x.letter === l); return o ? `${o.letter}. ${o.text}` : ""; };
        const getAr = l => { const o = q.options.find(x => x.letter === l); return o ? `${o.letter}. ${o.textAr || o.text}` : ""; };
        const trKey = makeTrKey(prefix, q.id);
        const isAr = translated.has(trKey);
        const d = document.createElement("div");
        d.className = "rev-item " + st + (isAr ? " translated" : "");
        d.innerHTML = `<div class="rev-head"><div class="q-text-wrap"><b></b><span class="q-ar" dir="rtl" lang="ar"></span></div><button type="button" class="tr-btn${isAr ? " active" : ""}" aria-pressed="${isAr}" aria-label="Translate question and answers" title="${isAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات"}">${TR_ICON}<span class="tr-lbl">ع</span></button></div><p>Your answer: <span class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}"></span></p><p class="rev-ar" dir="rtl" lang="ar"></p><p>Correct answer: <span class="tag g"></span></p><p class="rev-ar" dir="rtl" lang="ar"></p>${q.explanation ? `<p class="rev-exp"></p>` : ""}<p class="tag ${st === "correct" ? "g" : st === "wrong" ? "r" : "m"}">${st === "correct" ? "✔ Correct" : st === "wrong" ? "✘ Mistake" : "— Unanswered"}</p>`;
        d.querySelector("b").textContent = `${q.id}. ${q.text}`;
        d.querySelector(".q-ar").textContent = q.textAr || "";
        const t = d.querySelectorAll(".tag");
        t[0].textContent = a ? get(a) : "Not answered";
        t[1].textContent = get(q.answer);
        if (q.explanation) d.querySelector(".rev-exp").textContent = "Explanation: " + q.explanation;
        const ars = d.querySelectorAll(".rev-ar");
        ars[0].textContent = "إجابتك: " + (a ? getAr(a) : "لم تتم الإجابة");
        ars[1].textContent = "الإجابة الصحيحة: " + getAr(q.answer);
        const trBtn = d.querySelector(".tr-btn");
        trBtn.onclick = () => {
          const nowAr = !translated.has(trKey);
          if (nowAr) translated.add(trKey); else translated.delete(trKey);
          d.classList.toggle("translated", nowAr);
          trBtn.classList.toggle("active", nowAr);
          trBtn.setAttribute("aria-pressed", String(nowAr));
          trBtn.title = nowAr ? "إخفاء الترجمة" : "ترجمة السؤال والإجابات";
        };
        $("revList").appendChild(d);
      });
    };

    [["all", "All"], ["wrong", "Mistakes"], ["correct", "Correct"], ["none", "Unanswered"]].forEach(([k, l]) => {
      const b = document.createElement("button");
      b.className = "btn" + (k === "all" ? " active" : "");
      b.textContent = l;
      b.onclick = () => {
        document.querySelectorAll("#filters .btn").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        draw(k);
      };
      $("filters").appendChild(b);
    });
    draw("all");
    if (backLabel && $("backBtn")) $("backBtn").onclick = onBack;
    $("restartRes").onclick = onRestart;
  }

  // ---- Mode 1: 100 MCQs ----
  function renderMcq100(scrollTo) {
    const m = state.mcq100;
    const PAGES = Math.ceil(QUESTIONS.length / PER_PAGE);
    $("examView").hidden = m.showResults;
    $("navigator").hidden = m.showResults;
    $("navFab").hidden = m.showResults;
    $("resultsView").hidden = !m.showResults;
    $("mainLayout").classList.toggle("single-col", m.showResults);

    if (m.showResults) {
      renderResultsFor({
        title: "100 MCQs — Final Results",
        list: QUESTIONS,
        answers: m.answers,
        prefix: "m100",
        backLabel: "← Back to Exam",
        restartLabel: "↻ Restart 100 MCQs",
        onBack: () => { m.showResults = false; save(); render(); },
        onRestart: confirmRestart
      });
      return;
    }

    $("modeBanner").innerHTML = "";
    $("pageHead").hidden = false;
    $("pager").hidden = false;
    $("finishWrap").hidden = false;
    $("finishBtn").textContent = "View Results";

    const start = (m.page - 1) * PER_PAGE;
    $("pageTitle").textContent = `Page ${m.page} of ${PAGES}`;
    $("rangeText").textContent = `Questions ${start + 1}–${Math.min(start + PER_PAGE, QUESTIONS.length)}`;
    $("pagerInfo").textContent = `Page ${m.page} of ${PAGES}`;
    $("prevBtn").disabled = m.page === 1;
    $("nextBtn").disabled = m.page === PAGES;

    const box = $("questions");
    box.innerHTML = "";
    QUESTIONS.slice(start, start + PER_PAGE).forEach(q => {
      box.appendChild(mcqCard(q, {
        prefix: "m100",
        userAnswer: m.answers[q.id],
        currentId: m.current,
        revealAnswer: false,
        onAnswer: (id, letter) => {
          if (m.answers[id]) return;
          m.answers[id] = letter;
          m.current = id;
          save();
          const old = $("q" + id);
          if (old) old.replaceWith(mcqCard(QUESTIONS[id - 1], { prefix: "m100", userAnswer: letter, currentId: id }));
          renderModeBar();
          renderTopStats();
          renderMcq100Nav();
          if (calcFor(QUESTIONS, m.answers).answered === QUESTIONS.length) {
            setTimeout(() => { m.showResults = true; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }, 800);
          }
        }
      }));
    });

    renderMcq100Nav();
    if (scrollTo) {
      const el = $("q" + scrollTo);
      el ? el.scrollIntoView({ behavior: "smooth", block: "start" }) : window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderMcq100Nav() {
    const m = state.mcq100;
    renderNavFor(QUESTIONS, {
      answers: m.answers,
      currentId: m.current,
      title: "Question Navigator (100)",
      showLegend: true,
      onJump: id => {
        m.showResults = false;
        m.current = id;
        m.page = Math.ceil(id / PER_PAGE);
        save();
        render(id);
      }
    });
  }

  // ---- Mode 2: BONUS EXAM (Solved) ----
  function renderBonus(scrollTo) {
    const b = state.bonus;
    if (b.section === "A" && b.showResults) {
      $("examView").hidden = true;
      $("navigator").hidden = true;
      $("navFab").hidden = true;
      $("resultsView").hidden = false;
      $("mainLayout").classList.add("single-col");
      renderResultsFor({
        title: "Bonus Exam (Section A) — Results",
        list: BONUS_EXAM.sectionA,
        answers: b.answers,
        prefix: "bA",
        backLabel: "← Back to Bonus Exam",
        restartLabel: "↻ Retry Section A",
        onBack: () => { b.showResults = false; save(); render(); },
        onRestart: () => { b.answers = {}; b.showResults = false; b.current = 1; save(); render(); }
      });
      return;
    }

    $("examView").hidden = false;
    $("navigator").hidden = false;
    $("navFab").hidden = false;
    $("resultsView").hidden = true;
    $("mainLayout").classList.remove("single-col");

    // Bonus Header Banner + Section Tabs
    $("modeBanner").innerHTML = `
      <div class="bonus-hero">
        <div class="bonus-hero-top">
          <div>
            <span class="hero-tag">🏆 BONUS EXAM — ARTIFICIAL INTELLIGENCE</span>
            <h2>Bonus Exam (40 Marks)</h2>
            <p>Section A: 20 Interactive MCQs (20 Marks) · Section B: 10 Short Answers (10 Marks) · Section C: 10 Long/Theoretical (10 Marks)</p>
          </div>
          <div class="bonus-controls" id="bonusControls"></div>
        </div>
        <div class="sec-tabs" role="tablist">
          <button type="button" class="sec-tab${b.section === "A" ? " active" : ""}" data-sec="A">
            <strong>Section A</strong><span>20 MCQs · 20 Marks</span>
          </button>
          <button type="button" class="sec-tab${b.section === "B" ? " active" : ""}" data-sec="B">
            <strong>Section B</strong><span>10 Short Answers · 10 Marks</span>
          </button>
          <button type="button" class="sec-tab${b.section === "C" ? " active" : ""}" data-sec="C">
            <strong>Section C</strong><span>10 Long / Theoretical · 10 Marks</span>
          </button>
        </div>
      </div>`;

    document.querySelectorAll(".sec-tab").forEach(btn => {
      btn.onclick = () => {
        b.section = btn.dataset.sec;
        b.current = 1;
        b.showResults = false;
        save();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    const controls = $("bonusControls");
    const box = $("questions");
    box.innerHTML = "";
    $("pager").hidden = true;

    if (b.section === "A") {
      controls.innerHTML = "";

      $("pageHead").hidden = false;
      $("pageTitle").textContent = "Section A: Multiple Choice Questions";
      $("rangeText").textContent = "20 Questions · 20 Marks (Instant Feedback)";
      $("finishWrap").hidden = false;
      $("finishBtn").textContent = "View Section A Results";

      BONUS_EXAM.sectionA.forEach(q => {
        box.appendChild(mcqCard(q, {
          prefix: "bA",
          userAnswer: b.answers[q.id],
          currentId: b.current,
          revealAnswer: false,
          onAnswer: (id, letter) => {
            if (b.answers[id]) return;
            b.answers[id] = letter;
            b.current = id;
            save();
            const old = $("q" + id);
            if (old) old.replaceWith(mcqCard(BONUS_EXAM.sectionA[id - 1], { prefix: "bA", userAnswer: letter, currentId: id }));
            renderModeBar();
            renderTopStats();
            renderBonusNav();
            if (calcFor(BONUS_EXAM.sectionA, b.answers).answered === BONUS_EXAM.sectionA.length) {
              setTimeout(() => { b.showResults = true; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }, 800);
            }
          }
        }));
      });
    } else if (b.section === "B") {
      controls.innerHTML = `<button type="button" class="btn primary" id="toggleModelB">${b.showModelB ? "🙈 Hide Answers (Self-Test)" : "👁️ Show All Model Answers"}</button>`;
      $("toggleModelB").onclick = () => { b.showModelB = !b.showModelB; save(); render(); };

      $("pageHead").hidden = false;
      $("pageTitle").textContent = "Section B: Short Answer Questions";
      $("rangeText").textContent = "10 Questions · 10 Marks (Solved)";
      $("finishWrap").hidden = true;

      BONUS_EXAM.sectionB.forEach(item => {
        box.appendChild(subjectiveCard(item, "B", b.showModelB));
      });
    } else {
      controls.innerHTML = `<button type="button" class="btn primary" id="toggleModelC">${b.showModelC ? "🙈 Hide Answers (Self-Test)" : "👁️ Show All Model Answers"}</button>`;
      $("toggleModelC").onclick = () => { b.showModelC = !b.showModelC; save(); render(); };

      $("pageHead").hidden = false;
      $("pageTitle").textContent = "Section C: Long / Theoretical Questions";
      $("rangeText").textContent = "10 Questions · 10 Marks (Detailed Model Answers)";
      $("finishWrap").hidden = true;

      BONUS_EXAM.sectionC.forEach(item => {
        box.appendChild(subjectiveCard(item, "C", b.showModelC));
      });
    }

    renderBonusNav();
    if (scrollTo) {
      const el = $("q" + scrollTo);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderBonusNav() {
    const b = state.bonus;
    if (b.section === "A") {
      renderNavFor(BONUS_EXAM.sectionA, {
        answers: b.answers,
        solvedAll: false,
        currentId: b.current,
        title: "Section A Navigator (20)",
        showLegend: true,
        onJump: id => {
          b.current = id;
          save();
          renderBonusNav();
          const el = $("q" + id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else if (b.section === "B") {
      renderNavFor(BONUS_EXAM.sectionB, {
        solvedAll: true,
        currentId: b.current,
        title: "Section B Navigator (10)",
        showLegend: false,
        onJump: id => {
          b.current = id;
          save();
          renderBonusNav();
          const el = $("q" + id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else {
      renderNavFor(BONUS_EXAM.sectionC, {
        solvedAll: true,
        currentId: b.current,
        title: "Section C Navigator (10)",
        showLegend: false,
        onJump: id => {
          b.current = id;
          save();
          renderBonusNav();
          const el = $("q" + id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  }

  // ---- Mode 3: QUICK EXAM (20 Qs · 10 Minutes) ----
  function renderQuick(scrollTo) {
    const qk = state.quick;

    if (qk.status === "idle") {
      $("examView").hidden = false;
      $("navigator").hidden = true;
      $("navFab").hidden = true;
      $("resultsView").hidden = true;
      $("mainLayout").classList.add("single-col");
      $("pageHead").hidden = true;
      $("pager").hidden = true;
      $("finishWrap").hidden = true;
      $("questions").innerHTML = "";

      $("modeBanner").innerHTML = `
        <div class="quick-launch">
          <div class="quick-badge">⚡ TIMED CHALLENGE · امتحان سريع</div>
          <h1>Quick AI Exam</h1>
          <p class="quick-sub">Answer <strong>20 random questions</strong> under a <strong>10-minute countdown</strong>. You can change your choices freely, then click <strong>Submit</strong> to see your score and right/wrong answers.</p>
          <div class="quick-specs">
            <div class="spec-card"><span>📝</span><b>20</b><small>Random MCQs</small></div>
            <div class="spec-card"><span>⏱️</span><b>10:00</b><small>Countdown Timer</small></div>
            <div class="spec-card"><span>🔒</span><b>Exam Mode</b><small>Results After Submit</small></div>
            <div class="spec-card"><span>🌐</span><b>EN / ع</b><small>Instant Translation</small></div>
          </div>
          <button type="button" class="btn primary quick-start-btn" id="startQuickBtn">▶ Start Quick Exam (10:00)</button>
        </div>`;
      $("startQuickBtn").onclick = startNewQuickExam;
      return;
    }

    const list = getQuickQuestions();
    if (qk.status === "finished" && qk.showResults) {
      $("examView").hidden = true;
      $("navigator").hidden = true;
      $("navFab").hidden = true;
      $("resultsView").hidden = false;
      $("mainLayout").classList.add("single-col");
      const usedSec = qk.totalSec - qk.remainingSec;
      const banner = qk.timedOut
        ? `<div class="res-banner warn">⏰ Time's Up! Your Quick Exam was automatically submitted after 10:00.</div>`
        : `<div class="res-banner ok">⚡ Quick Exam Completed in ${fmtTime(usedSec)} (Time remaining: ${fmtTime(qk.remainingSec)})</div>`;
      renderResultsFor({
        title: "Quick Exam — Final Results",
        list,
        answers: qk.answers,
        prefix: "qk",
        extraBanner: banner,
        backLabel: null,
        restartLabel: "⚡ New Quick Exam (20 New Questions)",
        onRestart: startNewQuickExam
      });
      return;
    }

    // Running state
    ensureTimer();
    $("examView").hidden = false;
    $("navigator").hidden = false;
    $("navFab").hidden = false;
    $("resultsView").hidden = true;
    $("mainLayout").classList.remove("single-col");

    const pct = (qk.remainingSec / qk.totalSec) * 100;
    const tState = qk.remainingSec <= 60 ? " danger" : qk.remainingSec <= 120 ? " warn" : "";
    $("modeBanner").innerHTML = `
      <div class="timer-banner${tState}" id="quickTimerBanner">
        <div class="timer-left">
          <span class="timer-dot"></span>
          <div>
            <strong>⚡ Quick Exam in Progress</strong>
            <small>Select your answers freely · Results &amp; corrections appear after Submit</small>
          </div>
        </div>
        <div class="timer-right">
          <div class="clock" id="quickClock">${fmtTime(qk.remainingSec)}</div>
          <button type="button" class="btn success btn-sm" id="submitQuickTop">Submit Exam</button>
        </div>
        <div class="timer-track"><div class="timer-fill" id="quickTimerFill" style="width:${pct}%"></div></div>
      </div>`;
    $("submitQuickTop").onclick = confirmFinishQuick;

    const PAGES = Math.ceil(list.length / PER_PAGE);
    const start = (qk.page - 1) * PER_PAGE;
    $("pageHead").hidden = false;
    $("pageTitle").textContent = `Quick Exam — Page ${qk.page} of ${PAGES}`;
    $("rangeText").textContent = `Questions ${start + 1}–${Math.min(start + PER_PAGE, list.length)} of ${list.length}`;
    $("pager").hidden = false;
    $("pagerInfo").textContent = `Page ${qk.page} of ${PAGES}`;
    $("prevBtn").disabled = qk.page === 1;
    $("nextBtn").disabled = qk.page === PAGES;
    $("finishWrap").hidden = false;
    $("finishBtn").textContent = "Finish & Submit Quick Exam";

    const box = $("questions");
    box.innerHTML = "";
    const handleQuickPick = (id, letter) => {
      if (qk.status !== "running") return;
      qk.answers[id] = letter;
      qk.current = id;
      save();
      const old = $("q" + id);
      if (old) {
        old.replaceWith(mcqCard(list[id - 1], {
          prefix: "qk",
          userAnswer: letter,
          currentId: id,
          deferGrading: true,
          showSource: true,
          onAnswer: handleQuickPick
        }));
      }
      renderModeBar();
      renderTopStats();
      renderQuickNav(list);
    };

    list.slice(start, start + PER_PAGE).forEach(q => {
      box.appendChild(mcqCard(q, {
        prefix: "qk",
        userAnswer: qk.answers[q.id],
        currentId: qk.current,
        revealAnswer: false,
        deferGrading: true,
        showSource: true,
        onAnswer: handleQuickPick
      }));
    });

    renderQuickNav(list);
    if (scrollTo) {
      const el = $("q" + scrollTo);
      el ? el.scrollIntoView({ behavior: "smooth", block: "start" }) : window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderQuickNav(list) {
    const qk = state.quick;
    renderNavFor(list, {
      answers: qk.answers,
      currentId: qk.current,
      deferGrading: true,
      title: "Quick Exam Navigator (20)",
      showLegend: true,
      onJump: id => {
        qk.current = id;
        qk.page = Math.ceil(id / PER_PAGE);
        save();
        render(id);
      }
    });
  }

  function confirmFinishQuick() {
    const list = getQuickQuestions();
    const rem = calcFor(list, state.quick.answers).remaining;
    if (rem) {
      confirmDialog("Submit Quick Exam?", `${rem} question(s) are still unanswered. Submit and see your score now?`, () => finishQuickExam(false));
    } else {
      finishQuickExam(false);
    }
  }

  // ---- Home Landing View ----
  function renderHome() {
    const m100 = calcFor(QUESTIONS, state.mcq100.answers);
    const qk = state.quick;
    const qkList = getQuickQuestions();
    const qkStats = qkList.length ? calcFor(qkList, qk.answers) : null;

    const mcqStatus = m100.answered
      ? `${m100.answered}/100 Answered`
      : "100 Questions · Ready";
    const bA = calcFor(BONUS_EXAM.sectionA, state.bonus.answers);
    const bonusStatus = bA.answered ? `A: ${bA.answered}/20 · 40M` : "20 MCQs · 40 Marks";
    const quickStatus = qk.status === "running"
      ? `⏱ ${fmtTime(qk.remainingSec)} Left`
      : qk.status === "finished" && qkStats
        ? `Score: ${qkStats.correct}/${QUICK_COUNT}`
        : "20 Qs · 10:00";

    const quickCta = qk.status === "running" ? "Resume Quick Exam →" : "Start Quick Exam →";
    const mcqCta = m100.answered ? "Continue 100 MCQs →" : "Start 100 MCQs →";

    $("homeView").innerHTML = `
      <div class="home-hero">
        <h1>Choose Your Exam Mode</h1>
        <p class="home-sub-ar" dir="rtl" lang="ar">اختر نظام الامتحان للبدء</p>
      </div>

      <div class="home-grid">
        <button type="button" class="home-card c-blue" data-open="mcq100">
          <div class="hc-top">
            <span class="hc-icon">📚</span>
            <span class="hc-pill">${mcqStatus}</span>
          </div>
          <div class="hc-head">
            <h2>100 MCQs</h2>
            <span class="hc-ar" dir="rtl" lang="ar">100 سؤال MCQ</span>
          </div>
          <span class="hc-cta">${mcqCta}</span>
        </button>

        <button type="button" class="home-card c-green" data-open="bonus">
          <div class="hc-top">
            <span class="hc-icon">🏆</span>
            <span class="hc-pill green">${bonusStatus}</span>
          </div>
          <div class="hc-head">
            <h2>Bonus Exam</h2>
            <span class="hc-ar" dir="rtl" lang="ar">امتحان البونص</span>
          </div>
          <span class="hc-cta">Open Bonus Exam →</span>
        </button>

        <button type="button" class="home-card c-amber" data-open="quick">
          <div class="hc-top">
            <span class="hc-icon">⚡</span>
            <span class="hc-pill amber" id="homeQuickPill">${quickStatus}</span>
          </div>
          <div class="hc-head">
            <h2>Quick Exam</h2>
            <span class="hc-ar" dir="rtl" lang="ar">امتحان سريع</span>
          </div>
          <span class="hc-cta">${quickCta}</span>
        </button>
      </div>`;

    $("homeView").querySelectorAll("[data-open]").forEach(card => {
      card.onclick = () => {
        state.mode = card.dataset.open;
        save();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  // ---- Mobile Sidebar & Collapsible Stats ----
  const setSide = open => {
    $("mobileSidebar").classList.toggle("open", open);
    $("sideBackdrop").classList.toggle("show", open);
  };
  const setStatsOpen = open => {
    $("topbar").classList.toggle("stats-open", open);
    $("statsToggle").classList.toggle("active", open);
    $("statsToggle").setAttribute("aria-expanded", String(open));
  };

  // ---- Master Render ----
  function render(scrollTo) {
    document.documentElement.dataset.theme = state.theme;
    $("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    const isHome = state.mode === "home";
    const showStatsToggle = !isHome && !(state.mode === "quick" && state.quick.status === "idle");
    $("homeView").hidden = !isHome;
    $("modeBar").hidden = isHome;
    $("stats").hidden = isHome;
    $("homeBtn").hidden = isHome;
    $("menuBtn").hidden = isHome;
    $("statsToggle").hidden = !showStatsToggle;
    if (!showStatsToggle) setStatsOpen(false);
    $("mainLayout").classList.toggle("is-home", isHome);

    if (isHome) {
      $("brandSub").textContent = "Choose Your Exam Mode";
      $("progressRow").hidden = true;
      $("examView").hidden = true;
      $("navigator").hidden = true;
      $("navFab").hidden = true;
      $("resultsView").hidden = true;
      $("mainLayout").classList.add("single-col");
      renderHome();
      syncTimerVisuals();
      return;
    }

    renderModeBar();
    renderTopStats();
    if (state.mode === "mcq100") renderMcq100(scrollTo);
    else if (state.mode === "bonus") renderBonus(scrollTo);
    else renderQuick(scrollTo);
  }

  // ---- Modals & Actions ----
  function confirmDialog(title, msg, onYes) {
    $("modalTitle").textContent = title;
    $("modalMsg").textContent = msg;
    $("modal").hidden = false;
    $("modalNo").onclick = () => $("modal").hidden = true;
    $("modalYes").onclick = () => { $("modal").hidden = true; onYes(); };
  }

  function confirmRestart() {
    if (state.mode === "home") {
      confirmDialog("Reset all progress?", "This will clear your saved answers across 100 MCQs, Bonus Exam, and Quick Exam.", () => {
        stopTimer();
        translated.clear();
        state = freshAll(state.theme);
        save(); render(); window.scrollTo({ top: 0 });
      });
    } else if (state.mode === "mcq100") {
      confirmDialog("Restart 100 MCQs?", "All your answers in the 100 MCQ bank will be erased. This cannot be undone.", () => {
        state.mcq100 = freshMcq100();
        save(); render(); window.scrollTo({ top: 0 });
      });
    } else if (state.mode === "bonus") {
      confirmDialog("Reset Bonus Exam?", "All your answers in Bonus Exam Section A will be erased.", () => {
        state.bonus = freshBonus();
        save(); render(); window.scrollTo({ top: 0 });
      });
    } else {
      confirmDialog("Start Fresh Quick Exam?", "This will generate 20 new random questions and reset the 10:00 timer.", () => {
        startNewQuickExam();
      });
    }
  }

  // ---- Event Wiring ----
  const goHome = () => {
    state.mode = "home";
    save();
    setNav(false);
    setSide(false);
    setStatsOpen(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  $("homeBtn").onclick = goHome;
  $("sideHomeBtn").onclick = goHome;
  $("brandHome").onclick = goHome;
  $("brandHome").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goHome(); } };

  $("menuBtn").onclick = () => { setNav(false); setSide(true); };
  $("sideClose").onclick = $("sideBackdrop").onclick = () => setSide(false);
  $("statsToggle").onclick = () => setStatsOpen(!$("topbar").classList.contains("stats-open"));

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.mode;
      setSide(false);
      setNav(false);
      setStatsOpen(false);
      if (target === state.mode) return;
      state.mode = target;
      save();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });

  const setNav = open => {
    $("navigator").classList.toggle("open", open);
    $("navBackdrop").classList.toggle("show", open);
  };
  $("navFab").onclick = () => setNav(true);
  $("navClose").onclick = $("navBackdrop").onclick = () => setNav(false);
  $("navGrid").addEventListener("click", () => setNav(false));

  $("prevBtn").onclick = () => {
    if (state.mode === "mcq100") {
      const PAGES = Math.ceil(QUESTIONS.length / PER_PAGE);
      state.mcq100.page = Math.min(PAGES, Math.max(1, state.mcq100.page - 1));
      state.mcq100.current = (state.mcq100.page - 1) * PER_PAGE + 1;
    } else if (state.mode === "quick") {
      const PAGES = Math.ceil(QUICK_COUNT / PER_PAGE);
      state.quick.page = Math.min(PAGES, Math.max(1, state.quick.page - 1));
      state.quick.current = (state.quick.page - 1) * PER_PAGE + 1;
    }
    save(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  };

  $("nextBtn").onclick = () => {
    if (state.mode === "mcq100") {
      const PAGES = Math.ceil(QUESTIONS.length / PER_PAGE);
      state.mcq100.page = Math.min(PAGES, Math.max(1, state.mcq100.page + 1));
      state.mcq100.current = (state.mcq100.page - 1) * PER_PAGE + 1;
    } else if (state.mode === "quick") {
      const PAGES = Math.ceil(QUICK_COUNT / PER_PAGE);
      state.quick.page = Math.min(PAGES, Math.max(1, state.quick.page + 1));
      state.quick.current = (state.quick.page - 1) * PER_PAGE + 1;
    }
    save(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
  };

  $("restartTop").onclick = confirmRestart;
  $("themeBtn").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    save(); render();
  };

  $("finishBtn").onclick = () => {
    if (state.mode === "mcq100") {
      const rem = calcFor(QUESTIONS, state.mcq100.answers).remaining;
      const go = () => { state.mcq100.showResults = true; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
      rem ? confirmDialog("Finish early?", `${rem} question(s) are still unanswered. View results anyway?`, go) : go();
    } else if (state.mode === "bonus") {
      const rem = calcFor(BONUS_EXAM.sectionA, state.bonus.answers).remaining;
      const go = () => { state.bonus.showResults = true; save(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
      rem ? confirmDialog("Finish Section A?", `${rem} question(s) are still unanswered. View results anyway?`, go) : go();
    } else if (state.mode === "quick") {
      confirmFinishQuick();
    }
  };

  // Start timer if reloading mid-quick-exam
  if (state.quick.status === "running") ensureTimer();
  render();
})();
