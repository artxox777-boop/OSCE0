/* Peds OSCE Sim: app engine */
(function () {
  const CASES = [];
  const byId = {};
  let session = null;
  let timerHandle = null;
  let filter = "All";

  const SYS_COLORS = {
    Respiratory: "#e8745a", Cardiology: "#d9485f", Gastroenterology: "#e0a03a", Neurology: "#7a5cc7",
    Nephrology: "#3a8fd9", Haematology: "#c0392b", Endocrinology: "#2e9e8f", Nutrition: "#8a9a2b",
    Neonatology: "#e58fb0", Counselling: "#5a6fa8", Infectious: "#4f9d5d", Development: "#c77c2e"
  };
  function sysColor(s) {
    if (SYS_COLORS[s]) return SYS_COLORS[s];
    let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360;
    return `hsl(${h} 55% 50%)`;
  }

  /* ---------- storage (best scores) ---------- */
  const KEY = "pedsosce.best.v1";
  function loadBest() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function saveBest(id, score) {
    const b = loadBest();
    b[id] = Math.max(b[id] || 0, score);
    try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) { }
  }

  /* ---------- case loading ---------- */
  window.registerCase = function (c) {
    if (!c || !c.id || byId[c.id]) return;
    CASES.push(c); byId[c.id] = c;
  };
  window.loadCases = function () {
    const files = window.CASE_FILES || [];
    let left = files.length;
    if (!left) return start();
    files.forEach(f => {
      const s = document.createElement("script");
      s.src = "cases/" + f;
      s.onload = s.onerror = () => { if (--left === 0) start(); };
      document.body.appendChild(s);
    });
  };
  function start() {
    const order = (window.CASE_FILES || []);
    window.addEventListener("hashchange", route);
    route();
  }

  /* ---------- helpers ---------- */
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const go = h => { location.hash = h; };
  function groupBy(arr, key) {
    const m = new Map();
    arr.forEach((x, i) => { const k = x[key] || "Other"; if (!m.has(k)) m.set(k, []); m.get(k).push([x, i]); });
    return m;
  }
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    history: '<svg viewBox="0 0 24 24"><path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    exam: '<svg viewBox="0 0 24 24"><path d="M6 3v6a4 4 0 008 0V3M10 13v3a4 4 0 008 0v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    tests: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 10a2 2 0 002 2h10a2 2 0 002-2l-5-10V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 15h10" stroke="currentColor" stroke-width="2"/></svg>',
    discuss: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    talk: '<svg viewBox="0 0 24 24"><path d="M3 6h12v8H8l-4 3V6zM9 17h7l4 3v-9h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 2h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  const REGION_LABEL = {
    general: "General", vitals: "Vital signs", growth: "Growth", head: "Head, eyes, ENT", chest: "Chest / Respiratory",
    heart: "Cardiovascular", abdomen: "Abdomen", limbs: "Limbs", skin: "Skin", neuro: "Neurological", other: "Other"
  };

  /* ---------- router ---------- */
  function route() {
    clearInterval(timerHandle);
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const [view, id] = parts;
    window.scrollTo(0, 0);
    if (view === "case" && byId[id]) return brief(byId[id]);
    if (view === "play" && byId[id]) return play(byId[id]);
    if (view === "debrief" && byId[id] && session && session.id === id && session.done) return debrief(byId[id]);
    home();
  }

  /* ---------- HOME ---------- */
  function home() {
    const best = loadBest();
    const systems = ["All", ...new Set(CASES.map(c => c.system))];
    const shown = CASES.filter(c => filter === "All" || c.system === filter);
    const done = CASES.filter(c => best[c.id] != null).length;
    const counters = {};
    $("#app").innerHTML = `
      <header class="hero">
        <div class="hero-text">
          <div class="brand">Peds <b>OSCE</b> Sim</div>
          <p>Pediatric OSCE stations: history, examination, discussion and counselling, with explained answers.</p>
          <div class="hero-stats"><span><b>${CASES.length}</b> cases</span><span><b>${done}</b> completed</span></div>
        </div>
        <div class="hero-art">${Art.examinerAvatar()}</div>
      </header>
      <nav class="chips">${systems.map(s => `<button class="chip ${s === filter ? "on" : ""}" data-sys="${esc(s)}">${esc(s)}</button>`).join("")}</nav>
      <main class="grid">
        ${shown.map(c => {
          counters[c.system] = (counters[c.system] || 0) + 1;
          const n = CASES.filter(x => x.system === c.system).indexOf(c) + 1;
          const col = sysColor(c.system);
          const b = best[c.id];
          return `<button class="card" data-id="${esc(c.id)}" style="--sys:${col}">
            <div class="card-art">${Art.drawPerson(c.patient.avatar, "patient")}
              ${b != null ? `<span class="best">${b}%</span>` : ""}
              <span class="card-station">${esc(c.type === "counselling" ? "Counselling" : c.station)}</span></div>
            <div class="card-cap"><div class="card-sys">${esc(c.system)} #${n}</div><div class="card-title">${esc(c.title)}</div></div>
          </button>`;
        }).join("")}
      </main>
      <footer class="foot">For study only. Cases follow common guidelines (WHO, NICE, standard textbooks). Always check with your lecturers and current local protocols.</footer>`;
    document.querySelectorAll(".chip").forEach(b => b.onclick = () => { filter = b.dataset.sys; home(); });
    document.querySelectorAll(".card").forEach(b => b.onclick = () => go("/case/" + b.dataset.id));
  }

  /* ---------- BRIEFING ---------- */
  function brief(c) {
    const col = sysColor(c.system);
    const resumable = session && session.id === c.id && !session.done;
    const comp = c.companion;
    $("#app").innerHTML = `
      <div class="topbar" style="--sys:${col}"><button class="icon-btn" id="back">${ICON.back}</button><span>${esc(c.system)}</span></div>
      <div class="stage brief-stage">${Art.drawScene(c)}</div>
      <section class="brief" style="--sys:${col}">
        <div class="tag">${esc(c.station)}</div>
        <h1>${esc(c.title)}</h1>
        <div class="who">
          <div class="who-item"><div class="mini">${Art.drawPerson(c.patient.avatar, "patient")}</div><div><b>${esc(c.patient.name)}</b><span>${esc(c.patient.age)} · Patient</span></div></div>
          ${comp ? `<div class="who-item"><div class="mini">${Art.drawPerson(comp.avatar, "companion")}</div><div><b>${esc(comp.name)}</b><span>${esc(comp.role)}</span></div></div>` : ""}
        </div>
        <div class="box"><h3>Scenario</h3><p>${esc(c.stem)}</p></div>
        <div class="box task"><h3>Your task</h3><p>${esc(c.task)}</p></div>
        <div class="meta">${ICON.clock}<span>${c.minutes || 8} minutes</span></div>
        <button class="primary" id="startBtn">${resumable ? "Resume station" : "Start station"}</button>
        ${resumable ? `<button class="ghost" id="restartBtn">Start again</button>` : ""}
      </section>`;
    $("#back").onclick = () => go("/");
    $("#startBtn").onclick = () => { if (!resumable) newSession(c); go("/play/" + c.id); };
    if (resumable) $("#restartBtn").onclick = () => { newSession(c); go("/play/" + c.id); };
  }

  function newSession(c) {
    session = {
      id: c.id, asked: new Set(), examined: new Set(), ordered: new Set(),
      disc: {}, dlg: {}, start: Date.now(), done: false,
      tab: c.type === "counselling" ? "talk" : (c.history ? "history" : c.exam ? "exam" : "discuss"),
      bubble: null
    };
  }

  /* ---------- PLAY ---------- */
  function tabsFor(c) {
    const t = [];
    if (c.type === "counselling" || c.dialogue) t.push(["talk", "Talk", ICON.talk]);
    if (c.history && c.history.length) t.push(["history", "History", ICON.history]);
    if (c.exam && c.exam.length) t.push(["exam", "Exam", ICON.exam]);
    if (c.investigations && c.investigations.length) t.push(["tests", "Tests", ICON.tests]);
    if (c.discussion && c.discussion.length) t.push(["discuss", "Discuss", ICON.discuss]);
    return t;
  }

  function play(c) {
    if (!session || session.id !== c.id || session.done) newSession(c);
    const col = sysColor(c.system);
    const tabs = tabsFor(c);
    if (!tabs.find(t => t[0] === session.tab)) session.tab = tabs[0][0];
    const comp = c.companion;
    $("#app").innerHTML = `
      <div class="play" style="--sys:${col}">
        <div class="stage play-stage">
          ${Art.drawScene(c)}
          <div class="stage-top">
            <button class="icon-btn dark" id="back">${ICON.back}</button>
            <div class="timer" id="timer">--:--</div>
          </div>
          <div class="cast cast-l"><div class="cast-face">${Art.examinerAvatar()}</div><span>Examiner</span></div>
          ${comp ? `<div class="cast cast-r"><div class="cast-face">${Art.drawPerson(comp.avatar, "companion")}</div><span>${esc(comp.role)}</span></div>` : ""}
          <div class="bubble" id="bubble" hidden></div>
        </div>
        <nav class="tabs">${tabs.map(([k, label, ic]) => `<button class="tab ${k === session.tab ? "on" : ""}" data-tab="${k}">${ic}<span>${label}</span><i class="count" data-count="${k}"></i></button>`).join("")}</nav>
        <div class="panel" id="panel"></div>
        <div class="finish-bar"><button class="primary" id="finish">Finish station</button></div>
      </div>
      <div class="modal" id="modal" hidden></div>`;
    $("#back").onclick = () => go("/case/" + c.id);
    document.querySelectorAll(".tab").forEach(b => b.onclick = () => {
      session.tab = b.dataset.tab;
      document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === b));
      renderPanel(c, true);
    });
    $("#finish").onclick = () => confirmFinish(c);
    $("#bubble").onclick = () => { $("#bubble").hidden = true; session.bubble = null; };
    if (session.bubble) showBubble(session.bubble.who, session.bubble.text, true);
    renderPanel(c, true);
    tick(c);
    timerHandle = setInterval(() => tick(c), 1000);
  }

  function tick(c) {
    const el = $("#timer"); if (!el) return;
    const total = (c.minutes || 8) * 60;
    const left = total - Math.floor((Date.now() - session.start) / 1000);
    const a = Math.abs(left), m = Math.floor(a / 60), s = a % 60;
    el.textContent = (left < 0 ? "+" : "") + m + ":" + String(s).padStart(2, "0");
    el.classList.toggle("warn", left <= 60 && left >= 0);
    el.classList.toggle("over", left < 0);
  }

  function showBubble(who, text, silent) {
    session.bubble = { who, text };
    const b = $("#bubble"); if (!b) return;
    b.hidden = false;
    b.className = "bubble " + (who === "Examiner" ? "from-ex" : "from-comp");
    b.innerHTML = `<b>${esc(who)}</b><p>${esc(text)}</p>`;
    if (!silent) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
  }

  function updateCounts(c) {
    const set = (k, v) => { const el = document.querySelector(`[data-count="${k}"]`); if (el) el.textContent = v || ""; };
    set("history", session.asked.size);
    set("exam", session.examined.size);
    set("tests", session.ordered.size);
    set("discuss", c.discussion ? `${Object.keys(session.disc).length}/${c.discussion.length}` : "");
    set("talk", c.dialogue ? `${Object.keys(session.dlg).length}/${c.dialogue.length}` : "");
  }

  function renderPanel(c, resetScroll) {
    const p = $("#panel"); if (!p) return;
    const keep = p.scrollTop;
    const t = session.tab;
    let h = "";
    if (t === "history") {
      h += `<p class="hint">Tap a question to ask ${esc(c.companion ? c.companion.name : "the patient")}.</p>`;
      for (const [cat, items] of groupBy(c.history, "cat")) {
        h += `<h4 class="grp">${esc(cat)}</h4>`;
        h += items.map(([x, i]) => {
          const done = session.asked.has(i);
          return `<button class="item ${done ? "done" : ""}" data-act="ask" data-i="${i}">
            <span class="q">${done ? ICON.check : ""}${esc(x.q)}</span>${done ? `<span class="ans">“${esc(x.a)}”</span>` : ""}</button>`;
        }).join("");
      }
    } else if (t === "exam") {
      h += `<p class="hint">Tap to examine. Findings appear on screen.</p>`;
      const g = groupBy(c.exam.map(e => ({ ...e, region: REGION_LABEL[e.region] || e.region || "Other" })), "region");
      for (const [reg, items] of g) {
        h += `<h4 class="grp">${esc(reg)}</h4>`;
        h += items.map(([x, i]) => {
          const done = session.examined.has(i);
          return `<button class="item ${done ? "done" : ""}" data-act="exam" data-i="${i}">
            <span class="q">${done ? ICON.check : ""}${esc(x.item)}</span>${done ? `<span class="ans finding">${esc(x.finding)}</span>` : ""}</button>`;
        }).join("");
      }
    } else if (t === "tests") {
      h += `<p class="hint">Order only what you need. Unnecessary tests lose marks.</p>`;
      h += c.investigations.map((x, i) => {
        const done = session.ordered.has(i);
        return `<button class="item ${done ? "done" : ""}" data-act="order" data-i="${i}">
          <span class="q">${done ? ICON.check : ""}${esc(x.name)}</span>${done ? `<span class="ans finding">${esc(x.result)}</span>` : `<span class="order-pill">Order</span>`}</button>`;
      }).join("");
    } else if (t === "discuss") {
      h += renderMCQs(c);
    } else if (t === "talk") {
      h += renderDialogue(c);
    }
    p.innerHTML = h;
    p.scrollTop = resetScroll ? 0 : keep;
    p.querySelectorAll("[data-act]").forEach(el => el.onclick = () => act(c, el));
    updateCounts(c);
  }

  function renderMCQs(c) {
    const qs = c.discussion;
    let h = "";
    let firstOpen = qs.findIndex((_, i) => session.disc[i] == null);
    qs.forEach((q, i) => {
      const chosen = session.disc[i];
      if (chosen == null && i !== firstOpen) return;
      h += `<div class="mcq ${chosen != null ? "answered" : ""}"><div class="mcq-n">Question ${i + 1} of ${qs.length}</div><div class="mcq-q">${esc(q.q)}</div>`;
      h += q.options.map((o, j) => {
        let cls = "";
        if (chosen != null) cls = j === q.answer ? "right" : (j === chosen ? "wrong" : "dim");
        return `<button class="opt ${cls}" ${chosen != null ? "disabled" : `data-act="mcq" data-i="${i}" data-j="${j}"`}><span class="letter">${"ABCDEFG"[j]}</span><span>${esc(o)}</span></button>`;
      }).join("");
      if (chosen != null) h += `<div class="explain ${chosen === q.answer ? "ok" : "no"}"><b>${chosen === q.answer ? "Correct." : "Not quite. The answer is " + "ABCDEFG"[q.answer] + "."}</b> ${esc(q.explain)}</div>`;
      h += `</div>`;
    });
    if (firstOpen === -1) h += `<div class="done-note">All examiner questions answered. Tap <b>Finish station</b> for your debrief.</div>`;
    return h;
  }

  function renderDialogue(c) {
    const st = c.dialogue;
    let h = "";
    const firstOpen = st.findIndex((_, i) => session.dlg[i] == null);
    st.forEach((s, i) => {
      const chosen = session.dlg[i];
      if (chosen == null && i !== firstOpen) return;
      h += `<div class="mcq dlg ${chosen != null ? "answered" : ""}"><div class="mcq-n">Step ${i + 1} of ${st.length} · ${esc(s.step)}</div>`;
      if (s.scene) h += `<div class="scene-note">${esc(s.scene)}</div>`;
      if (s.line) h += `<div class="say"><b>${esc(c.companion ? c.companion.role : "Patient")}:</b> “${esc(s.line)}”</div>`;
      h += `<div class="mcq-q small">What do you say or do?</div>`;
      const bestScore = Math.max(...s.options.map(o => o.score));
      h += s.options.map((o, j) => {
        let cls = "";
        if (chosen != null) cls = o.score === bestScore ? "right" : (j === chosen ? (o.score > 0 ? "partial" : "wrong") : "dim");
        return `<button class="opt ${cls}" ${chosen != null ? "disabled" : `data-act="dlg" data-i="${i}" data-j="${j}"`}><span class="letter">${"ABCDEFG"[j]}</span><span>${esc(o.text)}</span></button>`;
      }).join("");
      if (chosen != null) {
        const o = s.options[chosen];
        const bestO = s.options.find(x => x.score === bestScore);
        h += `<div class="explain ${o.score === bestScore ? "ok" : o.score > 0 ? "mid" : "no"}"><b>${o.score === bestScore ? "Best response." : o.score > 0 ? "Acceptable, but not the best." : "Poor response."}</b> ${esc(o.feedback)}${o.score !== bestScore && bestO ? `<div class="better"><b>Best:</b> ${esc(bestO.text)}<br><span>${esc(bestO.feedback)}</span></div>` : ""}</div>`;
      }
      h += `</div>`;
    });
    if (firstOpen === -1) h += `<div class="done-note">Conversation complete. ${c.discussion ? "Now answer the examiner in <b>Discuss</b>." : "Tap <b>Finish station</b>."}</div>`;
    return h;
  }

  function act(c, el) {
    const i = +el.dataset.i, j = +el.dataset.j;
    switch (el.dataset.act) {
      case "ask": {
        session.asked.add(i);
        const comp = c.companion;
        showBubble(comp ? `${comp.name} (${comp.role})` : c.patient.name, c.history[i].a);
        break;
      }
      case "exam": session.examined.add(i); showBubble("Examiner", c.exam[i].finding); break;
      case "order": session.ordered.add(i); showBubble("Examiner", c.investigations[i].name + ": " + c.investigations[i].result); break;
      case "mcq": session.disc[i] = j; break;
      case "dlg": {
        session.dlg[i] = j;
        const s = c.dialogue[i], o = s.options[j];
        const next = c.dialogue[i + 1];
        if (next && next.line) setTimeout(() => showBubble(c.companion ? c.companion.role : "Patient", next.line), 50);
        break;
      }
    }
    renderPanel(c, false);
    if (el.dataset.act === "mcq" || el.dataset.act === "dlg") {
      const last = document.querySelector(".panel .mcq.answered:last-of-type, .panel .explain:last-of-type");
      const ex = document.querySelectorAll(".panel .explain");
      if (ex.length) ex[ex.length - 1].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function confirmFinish(c) {
    const missing = [];
    if (c.discussion && Object.keys(session.disc).length < c.discussion.length) missing.push(`${c.discussion.length - Object.keys(session.disc).length} examiner question(s)`);
    if (c.dialogue && Object.keys(session.dlg).length < c.dialogue.length) missing.push(`${c.dialogue.length - Object.keys(session.dlg).length} conversation step(s)`);
    if (!missing.length) return finish(c);
    const m = $("#modal");
    m.hidden = false;
    m.innerHTML = `<div class="sheet"><h3>Finish now?</h3><p>You still have ${missing.join(" and ")} left. Unanswered items score zero.</p>
      <button class="primary" id="mYes">Finish and see debrief</button><button class="ghost" id="mNo">Keep going</button></div>`;
    $("#mNo").onclick = () => { m.hidden = true; };
    $("#mYes").onclick = () => finish(c);
  }

  /* ---------- SCORING ---------- */
  function score(c) {
    const parts = [];
    const pct = (a, b) => b ? a / b : 1;
    if (c.history && c.history.length) {
      const keys = c.history.map((x, i) => [x, i]).filter(([x]) => x.key);
      const got = keys.filter(([, i]) => session.asked.has(i)).length;
      parts.push({ name: "History", w: 30, v: pct(got, keys.length), detail: `${got}/${keys.length} key questions` });
    }
    if (c.exam && c.exam.length) {
      const keys = c.exam.map((x, i) => [x, i]).filter(([x]) => x.key);
      const got = keys.filter(([, i]) => session.examined.has(i)).length;
      parts.push({ name: "Examination", w: 25, v: pct(got, keys.length), detail: `${got}/${keys.length} key findings` });
    }
    if (c.investigations && c.investigations.length) {
      const keys = c.investigations.map((x, i) => [x, i]).filter(([x]) => x.key);
      const got = keys.filter(([, i]) => session.ordered.has(i)).length;
      const bad = c.investigations.filter((x, i) => x.avoid && session.ordered.has(i)).length;
      const v = keys.length ? Math.max(0, (got - 0.5 * bad) / keys.length) : (bad ? Math.max(0, 1 - 0.25 * bad) : 1);
      parts.push({ name: "Investigations", w: 15, v, detail: `${got}/${keys.length} key${bad ? `, ${bad} unnecessary` : ""}` });
    }
    if (c.dialogue && c.dialogue.length) {
      const max = c.dialogue.reduce((a, s) => a + Math.max(...s.options.map(o => o.score)), 0);
      const got = c.dialogue.reduce((a, s, i) => a + (session.dlg[i] != null ? s.options[session.dlg[i]].score : 0), 0);
      parts.push({ name: "Communication", w: 70, v: pct(got, max), detail: `${got}/${max} points` });
    }
    if (c.discussion && c.discussion.length) {
      const got = c.discussion.filter((q, i) => session.disc[i] === q.answer).length;
      parts.push({ name: "Discussion", w: 30, v: pct(got, c.discussion.length), detail: `${got}/${c.discussion.length} correct` });
    }
    const W = parts.reduce((a, p) => a + p.w, 0) || 1;
    const total = Math.round(100 * parts.reduce((a, p) => a + p.w * p.v, 0) / W);
    return { total, parts };
  }

  function finish(c) {
    session.done = true;
    session.elapsed = Math.floor((Date.now() - session.start) / 1000);
    session.result = score(c);
    saveBest(c.id, session.result.total);
    location.replace("#/debrief/" + c.id);
  }

  /* ---------- DEBRIEF ---------- */
  function debrief(c) {
    const col = sysColor(c.system);
    const { total, parts } = session.result;
    const grade = total >= 80 ? ["Excellent", "Ready for the exam on this station."] : total >= 60 ? ["Pass", "Good, but review what you missed."] : total >= 40 ? ["Borderline", "Review the missed points and try again."] : ["Needs work", "Go through the explanations, then retry."];
    const R = 52, C = 2 * Math.PI * R;
    const mm = Math.floor(session.elapsed / 60), ss = session.elapsed % 60;
    let h = `<div class="topbar" style="--sys:${col}"><button class="icon-btn" id="home">${ICON.back}</button><span>Debrief</span></div>
      <section class="debrief" style="--sys:${col}">
        <div class="score-card">
          <svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="${R}" class="ring-bg"/><circle cx="60" cy="60" r="${R}" class="ring-fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - total / 100)}"/><text x="60" y="66" text-anchor="middle">${total}%</text></svg>
          <div><div class="grade">${grade[0]}</div><p>${grade[1]}</p><p class="muted">Time: ${mm}:${String(ss).padStart(2, "0")} of ${c.minutes || 8}:00</p></div>
        </div>
        <div class="bars">${parts.map(p => `<div class="bar"><div class="bar-top"><span>${p.name}</span><span>${p.detail}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round(p.v * 100)}%"></div></div></div>`).join("")}</div>
        <div class="box dx"><h3>Diagnosis</h3><p>${esc(c.summary ? c.summary.diagnosis : "")}</p></div>`;

    if (c.history && c.history.length) {
      const missed = c.history.filter((x, i) => x.key && !session.asked.has(i));
      h += section("Key questions you missed", missed.length ? missed.map(x => `<li><b>${esc(x.q)}</b><span>${esc(x.a)}</span></li>`).join("") : null, "You asked every key question.");
    }
    if (c.exam && c.exam.length) {
      const missed = c.exam.filter((x, i) => x.key && !session.examined.has(i));
      h += section("Key examination you missed", missed.length ? missed.map(x => `<li><b>${esc(x.item)}</b><span>${esc(x.finding)}</span></li>`).join("") : null, "You covered every key examination point.");
    }
    if (c.investigations && c.investigations.length) {
      const missed = c.investigations.filter((x, i) => x.key && !session.ordered.has(i));
      const bad = c.investigations.filter((x, i) => x.avoid && session.ordered.has(i));
      let li = missed.map(x => `<li><b>Missed: ${esc(x.name)}</b><span>${esc(x.result)}</span></li>`).join("");
      li += bad.map(x => `<li class="warn"><b>Not needed: ${esc(x.name)}</b><span>${esc(x.why || "")}</span></li>`).join("");
      h += section("Investigations", li || null, "Good test selection.");
    }
    if (c.dialogue && c.dialogue.length) {
      h += `<details class="review" open><summary>Conversation review</summary>${c.dialogue.map((s, i) => {
        const ch = session.dlg[i];
        const best = Math.max(...s.options.map(o => o.score));
        const bestO = s.options.find(o => o.score === best);
        const o = ch != null ? s.options[ch] : null;
        return `<div class="rv ${o && o.score === best ? "ok" : o && o.score > 0 ? "mid" : "no"}"><div class="rv-step">${esc(s.step)}</div>
          <div><b>You:</b> ${o ? esc(o.text) : "<i>Not answered</i>"}</div>
          ${!o || o.score !== best ? `<div><b>Best:</b> ${esc(bestO.text)}</div>` : ""}
          <div class="muted">${esc((o && o.score === best ? o : bestO).feedback)}</div></div>`;
      }).join("")}</details>`;
    }
    if (c.discussion && c.discussion.length) {
      h += `<details class="review"><summary>Examiner questions review</summary>${c.discussion.map((q, i) => {
        const ch = session.disc[i];
        return `<div class="rv ${ch === q.answer ? "ok" : "no"}"><div class="rv-step">Q${i + 1}. ${esc(q.q)}</div>
          <div><b>You:</b> ${ch != null ? esc(q.options[ch]) : "<i>Not answered</i>"}</div>
          ${ch !== q.answer ? `<div><b>Answer:</b> ${esc(q.options[q.answer])}</div>` : ""}
          <div class="muted">${esc(q.explain)}</div></div>`;
      }).join("")}</details>`;
    }
    if (c.summary && c.summary.points) h += `<div class="box points"><h3>Key learning points</h3><ul>${c.summary.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`;
    h += `<div class="actions"><button class="primary" id="retry">Try again</button><button class="ghost" id="home2">All cases</button></div></section>`;
    $("#app").innerHTML = h;
    $("#home").onclick = $("#home2").onclick = () => go("/");
    $("#retry").onclick = () => { newSession(c); location.replace("#/play/" + c.id); };
  }
  function section(title, items, okText) {
    return `<div class="box list"><h3>${title}</h3>${items ? `<ul class="missed">${items}</ul>` : `<p class="good">${ICON.check}${okText}</p>`}</div>`;
  }
})();
