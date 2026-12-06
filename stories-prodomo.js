/* =========================================================
   Case study: Prodomo — multi-timer app, brand + UX/UI (2026)
   Same language as the other stories (media first, one idea per chapter,
   details revealed by interaction). Its own signature pieces:
     · "4 apps → 1 screen" — the problem folds into the answer
     · the logo built step by step (The Step mark)
     · a working copy of the Timers screen: run several clocks at once
   ========================================================= */
(() => {
  const K = window.PV_KIT;
  if (!K || !window.PV_STORIES) return;
  const { onFirstView, tilt, annotated, annInit, counters } = K;
  const M = "assets/work/prodomo/";

  const head = (k, h, cls = "") => `<span class="pv-k">${k}</span><h3 class="${cls}">${h}</h3>`;
  const chips = (list, cls = "") => `<span class="pv-chips ${cls}">${list.map((c) => `<i>${c}</i>`).join("")}</span>`;
  const whileVisible = (el, on, off) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? on() : off())), { threshold: 0.3 });
    io.observe(el);
  };
  /* a small waving cursor that shows where the page can be clicked; it leaves once that spot is used */
  const HINT = `<span class="pd-hint" aria-hidden="true"><i></i><i></i><svg viewBox="0 0 24 24"><path d="M5 3l14 7.2-6.1 1.6L10 18z"/></svg></span>`;
  const hint = (el, x = "50%", y = "50%") => {
    if (!el) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.insertAdjacentHTML("beforeend", HINT);
    const h = el.lastElementChild; h.style.left = x; h.style.top = y;
    const done = () => { h.classList.add("is-gone"); setTimeout(() => h.remove(), 500); };
    el.addEventListener("pointerdown", done, { once: true });
    el.addEventListener("keydown", done, { once: true });
  };

  // the mark, as drawn in Figma (127.2 × 121.07)
  const MARK = "M0 0L59.61 2.3L61.58 16.79L31.94 16.92L32.89 24.02L117.78 50.05L121.8 79.98L42.34 92.98L41.88 93.4L42.47 98.13L42.81 100.03L43.76 100.05L121.8 87.23L127.2 121.07L14.81 112.32L10.86 83L61.5 74.59L59.86 60.06L57.71 46.02L3.82 29.56Z";

  /* ---------- 02: the problem folds into the answer ---------- */
  // where the hours of one day used to end up: each task in a different place, totals counted by hand
  const APPS = [["Phone stopwatch", "Build Prodomo PWA", "01:42:10"], ["Excel sheet", "Study Control Systems", "00:48:32"], ["Notebook", "Client Brand Deck", "00:31:05"], ["Another timer app", "Read Design Notes", "00:12:40"]];
  const foldHTML = `
    ${head("02 — The problem", `<span class="pd-fold__a">My day lived in four places.</span><span class="pd-fold__b">All of it, <span class="pv-hl">in one place.</span></span>`)}
    <p class="pd-prob">I couldn't track all my activities in one place. After every timer I still had to count the hours myself or type them into an Excel sheet, and very few apps keep every timer together.</p>
    <div class="pd-fold" data-nodrag>
      ${APPS.map(([app, task, t], i) => `
        <div class="pd-fold__card" style="--i:${i}">
          <small><i></i>${app}</small><b>${task}</b><em>${t}</em>
        </div>`).join("")}
    </div>
    <button type="button" class="pd-fold__btn"><span class="pd-fold__on">See the answer</span><span class="pd-fold__off">Back to the problem</span> ↻</button>`;
  const foldInit = (root) => {
    const btn = root.querySelector(".pd-fold__btn");
    btn.addEventListener("click", () => root.classList.toggle("is-one"));
    hint(btn, "82%", "60%");
    onFirstView(root, () => setTimeout(() => root.classList.add("is-one"), 1400), 0.5);
  };

  /* ---------- 04: the logo, built step by step ---------- */
  const STEPS = [
    ["Steps, not a dial", "A clock face felt like pressure. A step says: the day moves forward, one session at a time."],
    ["A progress track", "The thin cut through the lower step reads as a timer bar, filling up."],
    ["Straight cuts only", "No curves, no gradients in the mark. Calm, sharp and clear even at 16 px."],
    ["Clay on ink", "The final mark sits on a soft clay tile: warm, focused, never loud."],
  ];
  const logoHTML = `
    <div class="pd-logo">
      <div class="pd-logo__side">
        ${head("04 — Logo design", "The Step: a timer that climbs.")}
        <ol class="pd-logo__steps">${STEPS.map(([t, d], i) => `<li><button type="button" data-i="${i}"><em>0${i + 1}</em><b>${t}</b><span>${d}</span></button></li>`).join("")}</ol>
      </div>
      <div class="pd-logo__stage" data-nodrag>
        <svg viewBox="-24 -24 175.2 169.07" aria-hidden="true">
          <g class="pd-g pd-g--grid">${[0, 30, 60, 90, 120].map((v) => `<path d="M${v} -20V141M-20 ${v}H147"/>`).join("")}</g>
          <path class="pd-g pd-g--stairs" d="M-8 8H62V36L118 52V84H44V100H122V126"/>
          <g class="pd-g pd-g--angles"><path d="M-14 -0.5L140 5"/><path d="M-10 25.5L150 74.5"/><path d="M-10 99.6L146 74"/><path d="M-10 111.4L146 123.4"/></g>
          <path class="pd-mk" d="${MARK}" pathLength="1"/>
          <path class="pd-g pd-g--track" d="M44 96.5L121 83.9"/>
        </svg>
        <span class="pd-logo__tag"></span>
      </div>
    </div>`;
  const logoInit = (root) => {
    const box = root.querySelector(".pd-logo"), btns = [...root.querySelectorAll(".pd-logo__steps button")], tag = root.querySelector(".pd-logo__tag");
    let i = 0, t = 0, user = false;
    const go = (k) => {
      i = (k + STEPS.length) % STEPS.length;
      box.dataset.step = i;
      btns.forEach((b, j) => b.classList.toggle("is-on", j === i));
      tag.textContent = `0${i + 1} / 0${STEPS.length}`;
    };
    btns.forEach((b) => b.addEventListener("click", () => { user = true; clearInterval(t); go(+b.dataset.i); }));
    hint(btns[1], "56%", "24px");
    go(0);
    whileVisible(box, () => { box.classList.add("is-drawn"); if (!user) { clearInterval(t); t = setInterval(() => go(i + 1), 2600); } }, () => clearInterval(t));
  };

  /* ---------- 04.1: the wordmark in its three colourways ---------- */
  const WAYS = [["Paper on ink", "#181715", "#f5efe6"], ["Ink on clay", "#d97757", "#181715"], ["Clay on paper", "#faf9f6", "#d97757"]];
  const wordHTML = `
    ${head("04.1 — Wordmark", "Letters that look like a timer display.")}
    <div class="pd-word" style="--wbg:${WAYS[0][1]};--wfg:${WAYS[0][2]}">
      <i class="pd-word__mk"></i><i class="pd-word__wm"></i>
    </div>
    <div class="pd-word__ways">${WAYS.map(([n, bg, fg], i) => `<button type="button" class="${i ? "" : "is-on"}" data-bg="${bg}" data-fg="${fg}"><i style="background:${bg};box-shadow:inset 0 0 0 7px ${bg},inset 0 0 0 30px ${fg}"></i>${n}</button>`).join("")}</div>
    <ul class="pd-notes">
      <li><b>Wide, rounded counters</b>like digits on a clock</li>
      <li><b>A small 07:58</b>the time lives inside the name</li>
      <li><b>Slanted forward</b>a day in motion</li>
    </ul>`;
  const wordInit = (root) => {
    const w = root.querySelector(".pd-word"), bs = [...root.querySelectorAll(".pd-word__ways button")];
    hint(bs[1], "72%", "62%");
    bs.forEach((b) => b.addEventListener("click", () => {
      bs.forEach((x) => x.classList.toggle("is-on", x === b));
      w.style.setProperty("--wbg", b.dataset.bg); w.style.setProperty("--wfg", b.dataset.fg);
    }));
  };

  /* ---------- 04.2: the logo on its construction grid ---------- */
  // lockup laid out in a 1000 × 420 box: mark 126 × 120, gap 30, wordmark 589 × 74 centred on the mark
  const gridHTML = `
    <div class="pd-grid">
      <div class="pd-grid__side">
        ${head("04.2 — Construction", "One grid holds the whole logo.")}
        <ul class="pd-notes pd-grid__notes">
          <li data-k="lines"><b>Shared lines</b>the mark sets the top and bottom, the wordmark sits centred between them</li>
          <li data-k="space"><b>Clear space = x</b>x is the height of the wordmark; keep it empty all round</li>
          <li data-k="time"><b>The small 07:58</b>a tiny clock reading tucked in before the P</li>
        </ul>
        <div class="pd-grid__btns"><button type="button" class="is-on" data-v="1">Show the grid</button><button type="button" data-v="0">Logo only</button></div>
      </div>
      <div class="pd-grid__stage is-grid" data-nodrag>
        <svg class="pd-grid__lines" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
          <g class="pd-gl">${[127, 253, 283, 872].map((x) => `<path d="M${x} 20V400"/>`).join("")}${[150, 173, 247, 270].map((y) => `<path d="M20 ${y}H980"/>`).join("")}</g>
          <rect class="pd-gs" x="53" y="76" width="893" height="268" rx="6"/>
          <g class="pd-gx"><path d="M53 210H127"/><path d="M890 173V247"/></g>
          <circle class="pd-gt" cx="297" cy="210" r="34"/>
        </svg>
        <i class="pd-grid__mk"></i><i class="pd-grid__wm"></i>
        <span class="pd-grid__lab pd-grid__lab--x1">x</span><span class="pd-grid__lab pd-grid__lab--x2">x</span>
        <span class="pd-grid__lab pd-grid__lab--t">07:58</span>
      </div>
    </div>`;
  const gridInit = (root) => {
    const st = root.querySelector(".pd-grid__stage"), bs = [...root.querySelectorAll(".pd-grid__btns button")];
    hint(bs[1], "72%", "62%");
    bs.forEach((b) => b.addEventListener("click", () => { bs.forEach((x) => x.classList.toggle("is-on", x === b)); st.classList.toggle("is-grid", b.dataset.v === "1"); }));
    // hovering a note lights up its part of the drawing
    root.querySelectorAll(".pd-grid__notes li").forEach((li) => {
      li.addEventListener("mouseenter", () => { st.dataset.k = li.dataset.k; });
      li.addEventListener("mouseleave", () => { delete st.dataset.k; });
    });
  };

  /* ---------- 04.3: the icon on a real home screen ---------- */
  const homeHTML = `
    <div class="pd-home">
      <div class="pd-home__side">
        ${head("04.4 — On the home screen", "It has to stand out among everything else.")}
        <ul class="pd-notes">
          <li><b>Clay on ink</b>a dark tile that stands apart from the bright icons around it</li>
          <li><b>One bold shape</b>still clear at icon size</li>
          <li><b>Easy to reach</b>open it, tap once, the timer runs</li>
        </ul>
      </div>
      <div class="pd-hs"><img class="pd-hs__img" src="assets/work/prodomo/home-screen.webp" alt="Prodomo on a real iPhone home screen, among other apps" loading="lazy"></div>
    </div>`;


  /* ---------- 05: colour + type ---------- */
  const COLS = [["Ember", "#22201D", "#f5efe6"], ["Clay", "#D97757", "#181715"], ["Cream", "#F5EFE6", "#181715"]];   // the three brand colours
  const sysHTML = `
    ${head("05 — Colour & type", "Warm, quiet, readable all day.")}
    <div class="pd-sys">
      <div class="pd-sys__cols">${COLS.map(([n, h, ink]) => `<button type="button" class="pv-sw" data-hex="${h}" style="background:${h};color:${ink}"><b>${n}</b><span>${h}</span><em>Copied ✓</em></button>`).join("")}
        <small class="pv-mini">Click a colour to copy it</small></div>
      <div class="pd-sys__type">
        <div class="pd-type pd-type--a"><small>Display · Archivo ExtraBold</small><b>01:42:10</b><span>Aa Bb Cc 0123456789</span></div>
        <div class="pd-type pd-type--b"><small>Interface · Instrument Sans</small><b>Study Control Systems</b><span>Every task keeps its own clock.</span></div>
      </div>
    </div>`;
  const sysInit = (root) => { hint(root.querySelector(".pd-sys__cols"), "52%", "12%"); root.querySelectorAll(".pv-sw").forEach((sw) => sw.addEventListener("click", () => {
    navigator.clipboard?.writeText(sw.dataset.hex).catch(() => {});
    sw.classList.add("is-copied"); setTimeout(() => sw.classList.remove("is-copied"), 1100);
  })); };

  /* ---------- 07.1: a working copy of the Timers screen ---------- */
  const CATS = { Coding: "#4f8fe0", Study: "#e0a040", Reading: "#6fae6a", Work: "#d97757" };
  const START = [["Build Prodomo PWA", "Coding", 6130, true], ["Study Control Systems", "Study", 2912, false], ["Read Design Notes", "Reading", 760, false]];
  const NEW = [["Client Brand Deck", "Work"], ["Plan tomorrow", "Work"]];
  const fmt = (s) => [s / 3600, (s % 3600) / 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, "0")).join(":");
  const hm = (s) => `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m`;
  const demoHTML = `
    <div class="pd-demo">
      <div class="pd-demo__side">
        ${head("07.1 — Try it", "Run them all at once.")}
        <ul class="pd-notes">
          <li><b>Why</b>People run three or more tasks a day. One stopwatch can't follow them.</li>
          <li><b>What</b>Every task is a card with its own clock, category and colour.</li>
          <li><b>How</b>One big button per card. Pause one, the others keep counting.</li>
        </ul>
        <p class="pv-note">Press Pause, Resume or + on the phone. Switch day and night with the moon.</p>
      </div>
      <div class="pd-ph" data-nodrag>
        <div class="pd-ph__top"><i class="pd-ph__logo"></i><button type="button" class="pd-ph__theme" aria-label="Switch day and night"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg></button></div>
        <div class="pd-ph__sum">
          <div><small>Today's progress</small><b class="pd-total">0h 00m</b><span class="pd-lead"></span></div>
          <button type="button" class="pd-ph__add" aria-label="Add a timer">+</button>
        </div>
        <div class="pd-ph__chips">${["All", "Study", "Coding", "Reading", "Work"].map((c, i) => `<button type="button" data-c="${c}" class="${i ? "" : "is-on"}">${c}</button>`).join("")}</div>
        <div class="pd-ph__list"></div>
      </div>
    </div>`;
  const demoInit = (root) => {
    const ph = root.querySelector(".pd-ph"), list = ph.querySelector(".pd-ph__list"), total = ph.querySelector(".pd-total"), lead = ph.querySelector(".pd-lead");
    const timers = START.map(([name, cat, s, on]) => ({ name, cat, s, on }));
    let filter = "All", added = 0, last = performance.now(), tick = 0;
    const card = (t, i) => `
      <div class="pd-t${t.on ? " is-on" : ""}" style="--cc:${CATS[t.cat]}" data-i="${i}">
        <div class="pd-t__row"><b><i></i>${t.name}</b><em>${t.cat}</em></div>
        <div class="pd-t__time">${fmt(t.s)}</div>
        <small>${t.on ? "● Running" : "Paused"}</small>
        <div class="pd-t__btns"><button type="button" data-a="go">${t.on ? "Pause" : "Resume"}</button><button type="button" data-a="reset">Reset</button></div>
      </div>`;
    const draw = () => {
      list.innerHTML = timers.map((t, i) => (filter === "All" || t.cat === filter ? card(t, i) : "")).join("") || `<p class="pd-ph__empty">No ${filter.toLowerCase()} timers yet.</p>`;
      sums();
    };
    const sums = () => {
      const all = timers.reduce((a, t) => a + t.s, 0);
      const top = timers.reduce((a, t) => (t.s > a.s ? t : a), timers[0]);
      total.textContent = hm(all);
      lead.textContent = `${timers.length} timers · ${top.cat} leads`;
    };
    list.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const t = timers[+b.closest(".pd-t").dataset.i];
      if (b.dataset.a === "go") t.on = !t.on; else { t.s = 0; t.on = false; }
      draw();
    });
    ph.querySelector(".pd-ph__add").addEventListener("click", () => {
      if (added >= NEW.length) return;
      const [name, cat] = NEW[added++]; timers.unshift({ name, cat, s: 0, on: true });
      if (added >= NEW.length) ph.classList.add("is-full");
      filter = "All"; ph.querySelectorAll(".pd-ph__chips button").forEach((c) => c.classList.toggle("is-on", c.dataset.c === "All"));
      draw(); list.scrollTop = 0;
    });
    ph.querySelector(".pd-ph__chips").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      filter = b.dataset.c; ph.querySelectorAll(".pd-ph__chips button").forEach((c) => c.classList.toggle("is-on", c === b)); draw();
    });
    ph.querySelector(".pd-ph__theme").addEventListener("click", () => ph.classList.toggle("is-light"));
    hint(ph.querySelector(".pd-ph__add"), "64%", "64%");
    // the list scrolls on its own, without moving the whole case study
    list.addEventListener("wheel", (e) => { if (list.scrollHeight > list.clientHeight + 2) e.stopPropagation(); }, { passive: true });
    // running clocks only count while the phone is on screen
    const loop = (now) => {
      const dt = (now - last) / 1000; last = now;
      let changed = false;
      timers.forEach((t) => { if (t.on) { t.f = (t.f || 0) + dt; if (t.f >= 1) { t.s += Math.floor(t.f); t.f %= 1; changed = true; } } });
      if (changed) {
        list.querySelectorAll(".pd-t").forEach((el) => { el.querySelector(".pd-t__time").textContent = fmt(timers[+el.dataset.i].s); });
        sums();
      }
      tick = requestAnimationFrame(loop);
    };
    draw();
    whileVisible(ph, () => { if (!tick) { last = performance.now(); tick = requestAnimationFrame(loop); } }, () => { cancelAnimationFrame(tick); tick = 0; });
  };

  /* ---------- 07.3: day ↔ night wipe ---------- */
  const cmpHTML = `
    <div class="pv-cmp pd-cmp">
      <img src="${M}scr-light.png" alt="Timers, day theme" draggable="false" decoding="async">
      <div class="pv-cmp__top"><img src="${M}scr-dark.png" alt="Timers, night theme" draggable="false" decoding="async"></div>
      <span class="pv-cmp__knob"><i></i></span>
      <span class="pv-logo__tag pv-logo__tag--l">Night</span><span class="pv-logo__tag pv-logo__tag--r">Day</span>
    </div>`;
  const cmpInit = (root) => {
    const box = root.querySelector(".pv-cmp"), top = box.querySelector(".pv-cmp__top"), knob = box.querySelector(".pv-cmp__knob");
    let cut = 100, target = 100, raf = 0;
    const draw = () => { cut += (target - cut) * 0.12; top.style.clipPath = `inset(0 ${(100 - cut).toFixed(2)}% 0 0)`; knob.style.left = cut + "%"; raf = Math.abs(target - cut) > 0.05 ? requestAnimationFrame(draw) : 0; };
    const go = (v) => { target = Math.max(0, Math.min(100, v)); if (!raf) raf = requestAnimationFrame(draw); };
    go(100);
    hint(knob, "50%", "50%");
    box.addEventListener("pointermove", () => { const h = knob.querySelector(".pd-hint"); if (h) { h.classList.add("is-gone"); setTimeout(() => h.remove(), 500); } }, { once: true });
    box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); go(((e.clientX - r.left) / r.width) * 100); });
    box.addEventListener("pointerleave", () => go(50));
    onFirstView(box, () => { go(92); setTimeout(() => go(50), 1300); });
  };

  window.PV_STORIES.prodomo = {
    meta: {
      story: ["<b>Prodomo</b> is a multi-timer app I designed end to end: <b>the logo, the brand and every screen.</b> Each task keeps its own clock, all on one calm screen."],
      services: ["Logo Design", "Brand Identity", "UX Research", "UI Design", "Design System"],
      links: [["Behance", "https://www.behance.net/mdrakkibul"], ["Dribbble", "https://dribbble.com/rakkibul_islam"]],
      url: "https://rakkibul.github.io/prodomo/",   // LAUNCH PROJECT opens the live app
      logo: true,   // the page title shows the Prodomo logo instead of plain text
    },
    media: [
      { type: "image", src: M + "hero.webp", ar: 1920 / 2452 },

      /* 01 — overview */
      { type: "text", span: 0.42, html: `
        ${head("01 — Overview", "Many timers. One clear day.", "pv-big")}
        <div class="pv-facts2">
          <div><small>Year</small><b>2026</b></div>
          <div><small>Role</small><b>Brand + UX/UI</b><em>Designer</em></div>
          <div><small>Timeline</small><b>54 days</b><em>5 phases</em></div>
        </div>
        ${chips(["Logo", "Brand identity", "User research", "Mobile + desktop", "Day + night"], "pv-chips--line")}` },

      /* 02 — the problem folds into the answer */
      { type: "text", span: 0.42, init: foldInit, html: foldHTML },

      /* 03 — research, counted up */
      { type: "text", span: 0.46, init: counters, html: `
        ${head("03 — Research", "I asked 14 students and developers how they track a day.")}
        <div class="pd-stats">
          <div><b><span data-count="71">0</span>%</b>run three or more tasks side by side</div>
          <div><b><span data-count="64">0</span>%</b>quit a timer app because it tracked only one thing</div>
          <div><b><span data-count="11">0</span>/14</b>couldn't say where yesterday's hours went</div>
        </div>
        <p class="pd-hmw"><small>How might I</small>run every task at once, and still see the day clearly?</p>` },

      /* 04 — logo design */
      { type: "text", span: 0.66, init: logoInit, html: logoHTML },
      { type: "text", span: 0.5, init: wordInit, html: wordHTML },
      { type: "text", span: 0.7, init: gridInit, html: gridHTML },
      { type: "image", src: M + "wordmark-grid.webp", ar: 1872 / 820, cap: { n: "04.3", t: "The wordmark on its grid" } },
      { type: "text", span: 0.62, html: homeHTML },

      /* 05 — colour + type */
      { type: "text", span: 0.6, init: sysInit, html: sysHTML },

      /* 06 — the brand at a glance */
      { type: "image", src: M + "bento.jpg", ar: 1920 / 1126, cap: { n: "06", t: "The brand at a glance" } },

      /* 07 — the app */
      { type: "text", span: 0.66, init: demoInit, html: demoHTML },
      { type: "text", ar: 1920 / 1590, init: annInit, html: annotated(M + "timers.jpg", [
          [50, 23, "The day in one card", "Total time, active tasks and the longest focus, right at the top."],
          [50, 52, "One card per task", "Name, category, a big clock and one main button."],
          [21, 34, "Live activity", "The running timer stays visible outside the app."],
          [80, 47, "Progress anywhere", "Today's total as a small card for the home screen."]]),
        cap: { n: "07.2", t: "Timers — tap the numbers" } },
      { type: "text", ar: 828 / 1736, init: cmpInit, html: cmpHTML, cap: { n: "07.3", t: "Night and day" } },
      { type: "image", src: M + "create.jpg", ar: 1920 / 1569, cap: { n: "08", t: "The whole working day, started in one tap" } },
      { type: "image", src: M + "dashboard.jpg", ar: 1920 / 1262, cap: { n: "09", t: "Dashboard: where the day really went" } },
      { type: "image", src: M + "watch.jpg", ar: 1920 / 1108, cap: { n: "10", t: "Watch: one glance away" } },
      { type: "image", src: M + "laptop.jpg", ar: 1920 / 1300, cap: { n: "11", t: "The same app on desktop" } },

      /* 12 — delivered */
      { type: "text", span: 0.36, init: counters, html: `
        ${head("12 — Delivered", "From research to pixels.")}
        <div class="pv-done">
          <div><b data-count="1">0</b>Logo + wordmark</div><div><b data-count="3">0</b>Brand colours</div>
          <div><b data-count="3">0</b>Core screens</div><div><b data-count="2">0</b>Themes</div>
        </div>
        ${chips(["Phone", "Desktop", "Watch"], "pv-chips--line")}` },
    ],
  };
})();
