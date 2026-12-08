/* CONM 1050 Final Exam Study Site: app logic (hash router, lessons, widgets, practice, flashcards) */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const app = $('#app');
  const L = window.LESSONS;
  const byId = Object.fromEntries(L.map(l => [l.id, l]));

  /* ---------- progress storage (safe) ---------- */
  const KEY = 'conm1050-final-v1';
  let P = { done: {}, step: {}, checks: {}, cards: {}, best: null };
  try { const s = localStorage.getItem(KEY); if (s) P = Object.assign(P, JSON.parse(s)); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { } };

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const money = n => '$' + Math.round(n).toLocaleString('en-US');
  const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };

  /* ---------- read aloud ---------- */
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.rate = 0.95; speechSynthesis.speak(u);
  }
  const stopSpeak = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };

  /* ---------- nav ---------- */
  function setNav(r) { $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r)); }

  /* ---------- HOME ---------- */
  const UNITS = [
    ['Foundations', ['l1', 'l2']],
    ['Technology', ['l3', 'l4']],
    ['Delivery & Sustainability', ['l5', 'l6']],
    ['Infrastructure', ['l7', 'l8', 'l9']],
    ['After Construction & the Future', ['l10', 'l11', 'l12']]
  ];
  function home() {
    setNav('home');
    const done = L.filter(l => P.done[l.id]).length;
    const pct = Math.round(done / L.length * 100);
    app.innerHTML = `
    <section class="hero">
      <div><div class="kicker">CONM 1050 · Introduction to the Built Environment</div>
      <h1>Final Exam Study Site</h1>
      <p>Everything from the whole semester, broken into small visual steps. Go lesson by lesson, answer the quick checks, then take the practice exam.</p>
      <div class="pill">📅 Final exam week: Dec 10–15</div></div>
      <div class="ring" style="--p:${pct}"><div><b>${done}/12</b><span>lessons done</span></div></div>
    </section>
    <section class="howto">${[['📖', 'Learn', 'One small step at a time'], ['✅', 'Check', 'Quick checks inside each lesson'], ['📝', 'Practice', 'Full practice exam'], ['👀', 'Last glance', 'Right before the exam']].map(([e, h, t], i) => `<div class="hstep"><span class="hn">${i + 1}</span><span class="he">${e}</span><b>${h}</b><small>${t}</small></div>`).join('')}</section>
    ${UNITS.map(([u, ids]) => `<h2 class="unit">${u}</h2><div class="lgrid">${ids.map(id => lessonCard(byId[id])).join('')}</div>`).join('')}
    <section class="morecards">
      <a href="#/practice" class="mc" style="--c:#d6336c"><span>📝</span><b>Practice exam</b><small>${bank().length} questions from all 12 lessons</small></a>
      <a href="#/cards" class="mc" style="--c:#7048e8"><span>🃏</span><b>Flashcards</b><small>Flip through key terms</small></a>
      <a href="#/numbers" class="mc" style="--c:#1c7ed6"><span>🔢</span><b>Formulas & numbers</b><small>Every calculation and stat</small></a>
      <a href="#/glance" class="mc" style="--c:#2b8a3e"><span>👀</span><b>Last glance</b><small>5 essentials per lesson</small></a>
    </section>`;
  }
  function lessonCard(l) {
    const st = P.step[l.id] || 0, n = l.steps.length;
    const status = P.done[l.id] ? '<span class="tag ok">✓ Done</span>' : st > 0 ? `<span class="tag mid">Step ${st + 1}/${n}</span>` : `<span class="tag">${n} steps</span>`;
    return `<a class="lcard" href="#/lesson/${l.id}" style="--c:${l.color}"><div class="lnum">${l.n}</div><div class="lemo">${l.emoji}</div><div class="ltitle">${l.short}</div><div class="lgoal">${l.goal}</div>${status}<div class="lbar"><i style="width:${P.done[l.id] ? 100 : Math.round(st / n * 100)}%"></i></div></a>`;
  }

  /* ---------- LESSON STEPPER ---------- */
  function lesson(id, startAt) {
    const l = byId[id]; if (!l) return home();
    setNav('home');
    let i = startAt != null ? startAt : Math.min(P.step[id] || 0, l.steps.length - 1);
    document.documentElement.style.setProperty('--lc', l.color);
    function render() {
      stopSpeak();
      P.step[id] = i; save();
      const s = l.steps[i], n = l.steps.length;
      const kind = s.type || 'learn';
      const label = { learn: 'Learn', check: 'Quick check', order: 'Put in order', sort: 'Sort it', calc: 'Try the math' }[kind];
      app.innerHTML = `
      <div class="lhead" style="--c:${l.color}">
        <a href="#/" class="back">← All lessons</a>
        <div class="lh"><span class="lemo2">${l.emoji}</span><div><small>Lesson ${l.n} of 12</small><h1>${l.title}</h1></div></div>
        <div class="dots">${l.steps.map((st, k) => `<button class="dot ${k === i ? 'cur' : ''} ${k < i ? 'past' : ''} ${st.type ? 'q' : ''}" data-k="${k}" aria-label="Step ${k + 1}"></button>`).join('')}</div>
        <div class="stepcount">Step ${i + 1} of ${n}</div>
      </div>
      <article class="step ${kind}" style="--c:${l.color}">
        <div class="stype">${label}</div>
        ${stepBody(s, l)}
      </article>
      <div class="stepnav">
        <button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''}>← Back</button>
        ${kind === 'learn' ? '<button class="btn ghost" id="listen" title="Read this step out loud">🔊 Listen</button>' : '<span></span>'}
        <button class="btn" id="next">${i === n - 1 ? 'Finish lesson ✓' : 'Next →'}</button>
      </div>`;
      wire(s, l);
      $('#prev').onclick = () => { if (i > 0) { i--; render(); scrollTo(0, 0); } };
      $('#next').onclick = () => { if (i < n - 1) { i++; render(); scrollTo(0, 0); } else finish(l); };
      const ls = $('#listen'); if (ls) ls.onclick = () => speak(s.t + '. ' + strip(s.b) + (s.tip ? ' Remember: ' + strip(s.tip) : ''));
      $$('.dot').forEach(d => d.onclick = () => { i = +d.dataset.k; render(); });
    }
    render();
  }

  function stepBody(s, l) {
    const kind = s.type || 'learn';
    if (kind === 'learn') return `<h2>${s.t}</h2><div class="visual">${s.v || ''}</div><div class="body">${s.b}</div>${s.tip ? `<div class="tip"><span>💡</span><div>${s.tip}</div></div>` : ''}`;
    if (kind === 'check') return checkHTML(s);
    if (kind === 'order') return `<h2>${s.t}</h2><p class="prompt">${s.p}</p><div class="orderw"></div>`;
    if (kind === 'sort') return `<h2>${s.t}</h2><p class="prompt">${s.p}</p><div class="sortw"></div>`;
    if (kind === 'calc') return `<h2>${s.t}</h2><div class="body">${s.b}</div><div class="calcw"></div>`;
  }
  function wire(s, l) {
    const kind = s.type;
    if (kind === 'check') wireCheck($('.step'), s, ok => { P.checks[l.id + ':' + s.q] = ok; save(); });
    if (kind === 'order') orderWidget($('.orderw'), s.items);
    if (kind === 'sort') sortWidget($('.sortw'), s.bins, s.items);
    if (kind === 'calc') CALCS[s.kind]($('.calcw'));
  }

  function finish(l) {
    P.done[l.id] = true; P.step[l.id] = 0; save(); stopSpeak();
    const nxt = L[L.indexOf(l) + 1];
    app.innerHTML = `<div class="finish" style="--c:${l.color}">
      <div class="confetti">🎉</div><h1>Lesson ${l.n} complete!</h1><p>${l.title}</p>
      <div class="glancebox"><h3>👀 The 5 things to remember</h3><ol>${GLANCE[l.id].map(x => `<li>${x}</li>`).join('')}</ol></div>
      <div class="fbtns">
        <a class="btn" href="#/practice/${l.id}">📝 Practice Lesson ${l.n} questions</a>
        <a class="btn ghost" href="#/cards/${l.id}">🃏 Flashcards</a>
        ${nxt ? `<a class="btn" style="--c:${nxt.color}" href="#/lesson/${nxt.id}">Next: ${nxt.emoji} ${nxt.short} →</a>` : '<a class="btn" href="#/practice">📝 Take the full practice exam →</a>'}
      </div></div>`;
    scrollTo(0, 0);
  }

  /* ---------- widgets ---------- */
  function checkHTML(s) {
    return `<h2 class="q">${s.q}</h2><div class="opts">${s.o.map((o, k) => `<button class="opt" data-k="${k}"><span class="ol">${'ABCDEF'[k]}</span><span>${o}</span></button>`).join('')}</div><div class="fb" hidden></div>`;
  }
  function wireCheck(root, s, cb) {
    const opts = $$('.opt', root), fb = $('.fb', root);
    opts.forEach(b => b.onclick = () => {
      if (root.dataset.answered) return; root.dataset.answered = 1;
      const k = +b.dataset.k, ok = k === s.a;
      opts.forEach((x, j) => { x.disabled = true; if (j === s.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<b>${ok ? '✅ Correct!' : '❌ Not quite.'}</b> ${s.why}`;
      cb && cb(ok);
    });
  }

  function orderWidget(el, correct) {
    let pool = shuffle(correct.map((t, i) => ({ t, i })));
    while (correct.length > 1 && pool.every((p, k) => p.i === k)) pool = shuffle(pool);
    let picked = [];
    function draw(checked) {
      el.innerHTML = `
        <div class="slots">${correct.map((_, k) => { const p = picked[k]; const cls = checked && p ? (p.i === k ? 'ok' : 'no') : ''; return `<div class="slot ${p ? 'filled' : ''} ${cls}" data-k="${k}"><span class="sn">${k + 1}</span>${p ? `<span>${p.t}</span>` : '<span class="empty">tap an item below</span>'}</div>`; }).join('')}</div>
        <div class="pool">${pool.filter(p => !picked.includes(p)).map(p => `<button class="chip" data-i="${p.i}">${p.t}</button>`).join('')}</div>
        <div class="orow">${checked ? '' : `<button class="btn ghost small" id="oreset">↺ Reset</button>`}${picked.length === correct.length && !checked ? '<button class="btn small" id="ocheck">Check order</button>' : ''}</div>
        <div class="ofb"></div>`;
      $$('.chip', el).forEach(c => c.onclick = () => { picked.push(pool.find(p => p.i === +c.dataset.i)); draw(); });
      $$('.slot.filled', el).forEach(s => s.onclick = () => { if (checked) return; picked.splice(+s.dataset.k, 1); draw(); });
      const r = $('#oreset', el); if (r) r.onclick = () => { picked = []; draw(); };
      const c = $('#ocheck', el); if (c) c.onclick = () => {
        draw(true);
        const right = picked.filter((p, k) => p.i === k).length, all = right === correct.length;
        $('.ofb', el).innerHTML = all ? `<div class="fb good"><b>✅ Perfect order!</b></div>` :
          `<div class="fb bad"><b>${right}/${correct.length} in the right spot.</b> Correct order: ${correct.map((t, k) => `<span class="cord">${k + 1}. ${t}</span>`).join(' ')}</div><button class="btn small" id="oagain">Try again</button>`;
        const a = $('#oagain', el); if (a) a.onclick = () => { picked = []; pool = shuffle(pool); draw(); };
      };
    }
    draw();
  }

  function sortWidget(el, bins, items) {
    let order = shuffle(items), k = 0, score = 0, log = [];
    function draw() {
      if (k >= order.length) {
        el.innerHTML = `<div class="sortdone"><div class="sscore">${score}/${order.length}</div><p>${score === order.length ? '🌟 Perfect!' : 'Review the ones you missed:'}</p>
          <ul class="slog">${log.map(([t, b, ok]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '✅' : '❌'} ${t} → <b>${bins[b]}</b></li>`).join('')}</ul>
          <button class="btn small" id="sagain">↺ Do it again</button></div>`;
        $('#sagain', el).onclick = () => { order = shuffle(items); k = 0; score = 0; log = []; draw(); };
        return;
      }
      const [t, b] = order[k];
      el.innerHTML = `<div class="sprog">${k + 1} / ${order.length} · Score ${score}</div><div class="sitem">${t}</div>
        <div class="bins b${bins.length}">${bins.map((n, j) => `<button class="bin" data-j="${j}">${n}</button>`).join('')}</div><div class="sfb"></div>`;
      $$('.bin', el).forEach(btn => btn.onclick = () => {
        const j = +btn.dataset.j, ok = j === b;
        if (ok) score++; log.push([t, b, ok]);
        $$('.bin', el).forEach((x, q) => { x.disabled = true; if (q === b) x.classList.add('right'); });
        if (!ok) btn.classList.add('wrong');
        $('.sfb', el).innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? '✅ Yes!' : '❌ It\'s ' + bins[b] + '.'}</b></div><button class="btn small" id="snext">${k === order.length - 1 ? 'See score' : 'Next item →'}</button>`;
        $('#snext', el).onclick = () => { k++; draw(); };
      });
    }
    draw();
  }

  /* ---------- calculators (each scoped to its own element) ---------- */
  function field(id, label, val, step, pre, suf) {
    return `<label class="fld"><span>${label}</span><div class="inp">${pre ? `<i>${pre}</i>` : ''}<input type="number" data-id="${id}" value="${val}" step="${step || 1}" inputmode="decimal">${suf ? `<i>${suf}</i>` : ''}</div></label>`;
  }
  function scope(el) {
    const g = id => el.querySelector(`[data-id="${id}"]`);
    return { g, n: id => parseFloat(g(id).value) || 0, on: fn => { $$('input', el).forEach(x => x.oninput = fn); fn(); } };
  }
  const CALCS = {
    leed(el) {
      el.innerHTML = `<div class="leedw"><input type="range" data-id="lp" min="0" max="110" value="68" aria-label="LEED points"><div class="lpv"><b data-id="lpn">68</b> points → <span data-id="lvl"></span></div>
        <div class="leedwrap"><div class="leedbar"><span style="flex:40;background:#dee2e6">Not certified<br>0–39</span><span style="flex:10;background:#b2f2bb">Certified<br>40–49</span><span style="flex:10;background:#ced4da">Silver<br>50–59</span><span style="flex:20;background:#ffe066">Gold<br>60–79</span><span style="flex:30;background:#a5d8ff">Platinum<br>80+</span></div><div class="lmark" data-id="lmark">▲</div></div>
        <div class="fine">Prerequisites must be met first; they earn 0 points.</div></div>`;
      const S = scope(el);
      S.on(() => { const p = S.n('lp'); S.g('lpn').textContent = p; S.g('lvl').textContent = p >= 80 ? '💎 Platinum' : p >= 60 ? '🥇 Gold' : p >= 50 ? '🥈 Silver' : p >= 40 ? '✅ Certified' : '❌ Not certified'; S.g('lmark').style.left = (p / 110 * 100) + '%'; });
    },
    lcc(el) {
      el.innerHTML = `<div class="grid2"><div class="cbox"><h4>Option A</h4>${field('a1', 'Purchase price', 40000, 1000, '$')}${field('a2', 'Annual operating cost', 8000, 500, '$')}</div><div class="cbox"><h4>Option B</h4>${field('b1', 'Purchase price', 55000, 1000, '$')}${field('b2', 'Annual operating cost', 5000, 500, '$')}</div></div>${field('yrs', 'Years', 10, 1)}<div class="cout" data-id="out"></div>`;
      const S = scope(el);
      S.on(() => {
        const y = S.n('yrs'), A = S.n('a1') + S.n('a2') * y, B = S.n('b1') + S.n('b2') * y, mx = Math.max(A, B) || 1;
        S.g('out').innerHTML = `<div class="hbar"><span>A</span><i style="width:${A / mx * 100}%;background:#f59f00">${money(A)}</i></div><div class="hbar"><span>B</span><i style="width:${B / mx * 100}%;background:#0ca678">${money(B)}</i></div>
          <p class="big2">${A === B ? 'Same total cost' : (A < B ? 'Option A' : 'Option B') + ' saves ' + money(Math.abs(A - B))} over ${y} years</p><p class="fine">A = ${money(S.n('a1'))} + ${money(S.n('a2'))} × ${y} · B = ${money(S.n('b1'))} + ${money(S.n('b2'))} × ${y}</p>`;
      });
    },
    fci(el) {
      el.innerHTML = `<div class="grid2">${field('r', 'Cost of repair needs', 2000000, 100000, '$')}${field('v', 'Current replacement value', 20000000, 1000000, '$')}</div><div class="cout" data-id="out"></div>`;
      const S = scope(el);
      S.on(() => {
        const f = S.n('v') ? S.n('r') / S.n('v') : 0;
        S.g('out').innerHTML = `${eq([money(S.n('r')), '÷', money(S.n('v')), '=', 'FCI ' + f.toFixed(2)])}
          <div class="gauge"><span style="flex:5;background:#b2f2bb">Good</span><span style="flex:5;background:#ffe066">Fair</span><span style="flex:20;background:#ffa8a8">Poor</span><b class="gm" style="left:${Math.min(f, 0.3) / 0.3 * 100}%">▲</b></div>
          <div class="gscale"><span>0</span><span>0.05</span><span>0.10</span><span>0.30+</span></div>
          <p class="fine">Lower = better. The Good/Fair/Poor bands (under 0.05 / 0.05–0.10 / over 0.10) are a common industry rule of thumb, <b>not from your slides</b>. Your slides say FCI needs context and doesn't replace risk or criticality assessment.</p>`;
      });
    },
    tdc(el) {
      el.innerHTML = `<div class="grid2">${field('t1', 'Land', 3, 0.5, '$', 'M')}${field('t2', 'Hard costs (construction)', 12, 0.5, '$', 'M')}${field('t3', 'Soft costs', 2, 0.5, '$', 'M')}${field('t4', 'Financing', 0, 0.5, '$', 'M')}${field('t5', 'Contingency', 1, 0.5, '$', 'M')}</div><div class="cout" data-id="out"></div>`;
      const cols = ['#868e96', '#e8590c', '#7048e8', '#1c7ed6', '#f59f00'], names = ['Land', 'Hard', 'Soft', 'Financing', 'Contingency'];
      const S = scope(el);
      S.on(() => {
        const v = [1, 2, 3, 4, 5].map(k => S.n('t' + k)), tot = v.reduce((a, b) => a + b, 0);
        S.g('out').innerHTML = `<div class="stackbar">${v.map((x, k) => x > 0 ? `<i style="flex:${x};background:${cols[k]}" title="${names[k]}">${names[k]}<br>$${x}M</i>` : '').join('')}</div><p class="big2">Total development cost = $${+tot.toFixed(2)}M</p>`;
      });
    },
    noi(el) {
      el.innerHTML = `<div class="grid2">${field('n1', 'Effective rental income', 600000, 10000, '$')}${field('n2', 'Other income (parking, etc.)', 30000, 5000, '$')}${field('n3', 'Operating expenses', 230000, 10000, '$')}</div><div class="cout" data-id="out"></div>`;
      const S = scope(el);
      S.on(() => { const r = S.n('n1') + S.n('n2') - S.n('n3'); S.g('out').innerHTML = eq([money(S.n('n1') + S.n('n2')), '−', money(S.n('n3')), '=', 'NOI ' + money(r)]) + `<p class="fine">Not subtracted: mortgage/debt service, income taxes, depreciation.</p>`; });
    },
    cap(el) {
      el.innerHTML = `<div class="presets"><button class="btn ghost small" data-n="400000" data-c="5">Class example</button><button class="btn ghost small" data-n="300000" data-c="5">Building A</button><button class="btn ghost small" data-n="360000" data-c="6">Building B</button><button class="btn ghost small" data-n="480000" data-c="5">Go/no-go project</button></div>
        <div class="grid2">${field('c1', 'NOI', 300000, 10000, '$')}${field('c2', 'Cap rate', 5, 0.25, '', '%')}</div><div class="cout" data-id="out"></div>`;
      const S = scope(el);
      const up = () => { const c = S.n('c2') / 100, v = c ? S.n('c1') / c : 0; S.g('out').innerHTML = eq([money(S.n('c1')), '÷', String(+c.toFixed(4)), '=', money(v)]) + `<p class="fine">Turn the % into a decimal: ${S.n('c2')}% = ${+c.toFixed(4)}. Try raising the cap rate and watch the value drop.</p>`; };
      S.on(up);
      $$('.presets button', el).forEach(b => b.onclick = () => { S.g('c1').value = b.dataset.n; S.g('c2').value = b.dataset.c; up(); });
    },
    payback(el) {
      el.innerHTML = `<div class="grid2">${field('p1', 'Extra upfront cost', 250000, 10000, '$')}${field('p2', 'Annual savings', 35000, 1000, '$')}</div><div class="cout" data-id="out"></div>`;
      const S = scope(el);
      S.on(() => { const y = S.n('p2') ? S.n('p1') / S.n('p2') : 0; S.g('out').innerHTML = eq([money(S.n('p1')), '÷', money(S.n('p2')), '=', y.toFixed(1) + ' years']); });
    }
  };

  /* ---------- PRACTICE ---------- */
  function bank() {
    const out = [];
    L.forEach(l => {
      l.steps.filter(s => s.type === 'check').forEach(s => out.push({ l: l.id, q: s.q, o: s.o, a: s.a, why: s.why }));
      (EXTRA_Q[l.id] || []).forEach(s => out.push(Object.assign({ l: l.id }, s)));
      l.steps.filter(s => s.type === 'sort').forEach(s => s.items.forEach(([t, b]) => out.push({ l: l.id, q: `<span class="qk">${s.t}</span>${t}`, o: s.bins, a: b, why: `${t} → ${s.bins[b]}.`, sorted: true })));
    });
    return out;
  }
  function practice(only) {
    setNav('practice'); stopSpeak();
    const sel = new Set(only ? [only] : L.map(l => l.id));
    function setup() {
      const B = bank();
      app.innerHTML = `<div class="page"><h1>📝 Practice Exam</h1><p class="lead">Questions from every lesson, mixed up like the real final. You'll see the explanation after each answer.</p>
        <h3>Which lessons?</h3><div class="chips">${L.map(l => `<button class="tchip ${sel.has(l.id) ? 'on' : ''}" data-id="${l.id}" style="--c:${l.color}">${l.emoji} ${l.n}. ${l.short}</button>`).join('')}</div>
        <div class="row"><button class="btn ghost small" id="all">Select all</button><button class="btn ghost small" id="none">Clear</button></div>
        <h3>How many questions?</h3><div class="chips" id="cnt">${[15, 30, 50, 'All'].map((n, k) => `<button class="tchip ${k === 1 ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}</div>
        <label class="tog"><input type="checkbox" id="mcOnly" checked> Mostly exam-style multiple choice (fewer "sort it" questions)</label>
        <p class="fine" id="avail"></p>
        <button class="btn big" id="go">Start practice →</button>
        ${P.best != null ? `<p class="fine">Your best full-exam score so far: <b>${P.best}%</b></p>` : ''}</div>`;
      const avail = () => { const n = B.filter(q => sel.has(q.l) && (!$('#mcOnly').checked || !q.sorted)).length; $('#avail').textContent = n + ' questions available'; };
      $$('.tchip[data-id]').forEach(b => b.onclick = () => { sel.has(b.dataset.id) ? sel.delete(b.dataset.id) : sel.add(b.dataset.id); b.classList.toggle('on'); avail(); });
      $('#all').onclick = () => { L.forEach(l => sel.add(l.id)); $$('.tchip[data-id]').forEach(b => b.classList.add('on')); avail(); };
      $('#none').onclick = () => { sel.clear(); $$('.tchip[data-id]').forEach(b => b.classList.remove('on')); avail(); };
      $$('#cnt .tchip').forEach(b => b.onclick = () => { $$('#cnt .tchip').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
      $('#mcOnly').onchange = avail; avail();
      $('#go').onclick = () => {
        let pool = B.filter(q => sel.has(q.l));
        if ($('#mcOnly').checked) { const mc = pool.filter(q => !q.sorted), so = shuffle(pool.filter(q => q.sorted)); pool = mc.concat(so.slice(0, Math.round(mc.length * 0.15))); }
        const n = $('#cnt .on').dataset.n; pool = shuffle(pool);
        if (n !== 'All') pool = pool.slice(0, +n);
        if (!pool.length) return;
        run(pool, sel.size === L.length);
      };
    }
    function run(qs, full) {
      let k = 0, res = [];
      function q() {
        const item = qs[k], l = byId[item.l];
        const idx = shuffle(item.o.map((_, j) => j)), s = { q: item.q, o: idx.map(j => item.o[j]), a: idx.indexOf(item.a), why: item.why };
        app.innerHTML = `<div class="page"><div class="pbar"><i style="width:${k / qs.length * 100}%"></i></div>
          <div class="pmeta"><span>Question ${k + 1} of ${qs.length}</span><span class="ltag" style="--c:${l.color}">${l.emoji} ${l.short}</span><span>✅ ${res.filter(r => r.ok).length}</span></div>
          <article class="step check pq" style="--c:${l.color}">${checkHTML(s)}</article><div class="stepnav"><button class="btn ghost" id="quit">End early</button><span></span><button class="btn" id="pn" disabled>Next →</button></div></div>`;
        wireCheck($('.pq'), s, ok => { res.push({ item, ok }); $('#pn').disabled = false; });
        $('#pn').onclick = () => { k++; k < qs.length ? q() : end(); scrollTo(0, 0); };
        $('#quit').onclick = end;
      }
      function end() {
        const right = res.filter(r => r.ok).length, pct = res.length ? Math.round(right / res.length * 100) : 0;
        if (full && res.length >= 15) { P.best = Math.max(P.best || 0, pct); save(); }
        const per = L.map(l => { const r = res.filter(x => x.item.l === l.id); return [l, r.length, r.filter(x => x.ok).length]; }).filter(x => x[1]);
        const missed = res.filter(r => !r.ok);
        app.innerHTML = `<div class="page"><div class="score" style="--p:${pct}"><div><b>${pct}%</b><span>${right} / ${res.length}</span></div></div>
          <h2 class="center">${pct >= 90 ? '🌟 Amazing! You are ready.' : pct >= 75 ? '💪 Solid! Review the misses below.' : '📚 Keep going: re-do the lessons in red.'}</h2>
          <h3>By lesson</h3>${per.map(([l, n, r]) => `<div class="hbar"><span>${l.emoji} ${l.short}</span><i style="width:${Math.max(r / n * 100, 8)}%;background:${r / n >= .8 ? '#2b8a3e' : r / n >= .6 ? '#f59f00' : '#c92a2a'}">${r}/${n}</i><a href="#/lesson/${l.id}" class="tiny">review</a></div>`).join('')}
          ${missed.length ? `<h3>Questions you missed</h3><ol class="missed">${missed.map(m => `<li><div>${m.item.q}</div><div class="ans">✅ ${m.item.o[m.item.a]}</div><div class="fine">${m.item.why}</div></li>`).join('')}</ol>` : ''}
          <div class="fbtns">${missed.length ? '<button class="btn" id="retry">↺ Retry missed questions</button>' : ''}<button class="btn ghost" id="newp">New practice set</button></div></div>`;
        const rt = $('#retry'); if (rt) rt.onclick = () => run(shuffle(missed.map(m => m.item)), false);
        $('#newp').onclick = setup;
      }
      q();
    }
    setup();
  }

  /* ---------- FLASHCARDS ---------- */
  function cards(only) {
    setNav('cards'); stopSpeak();
    let lid = only || 'all';
    function build() {
      const list = lid === 'all' ? L.flatMap(l => CARDS[l.id].map(c => [l, c])) : CARDS[lid].map(c => [byId[lid], c]);
      return shuffle(list);
    }
    let deck = build(), k = 0;
    function draw() {
      const [l, [f, b]] = deck[k];
      const known = deck.filter(([ll, c]) => P.cards[c[0]]).length;
      app.innerHTML = `<div class="page"><h1>🃏 Flashcards</h1>
        <select id="deck"><option value="all">All lessons (${L.reduce((a, l) => a + CARDS[l.id].length, 0)} cards)</option>${L.map(x => `<option value="${x.id}" ${x.id === lid ? 'selected' : ''}>${x.emoji} ${x.n}. ${x.short}</option>`).join('')}</select>
        <div class="fmeta"><span>Card ${k + 1} / ${deck.length}</span><span>✅ Know it: ${known}</span></div>
        <div class="flip" id="flip" style="--c:${l.color}" tabindex="0"><div class="fin"><div class="ff"><small>${l.emoji} ${l.short}</small><div>${f}</div><em>tap to flip</em></div><div class="fbk"><small>${f}</small><div>${b}</div></div></div></div>
        <div class="cardbtns"><button class="btn ghost" id="cp">←</button><button class="btn ghost" id="cl">🔁 Still learning</button><button class="btn" id="ck">✅ Know it</button><button class="btn ghost" id="cn">→</button></div>
        <div class="row center"><button class="btn ghost small" id="cs">🔀 Shuffle</button><button class="btn ghost small" id="csay">🔊 Read card</button></div></div>`;
      if (lid !== 'all') $('#deck').value = lid;
      const fl = $('#flip'); fl.onclick = () => fl.classList.toggle('on'); fl.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fl.classList.toggle('on'); } };
      $('#deck').onchange = e => { lid = e.target.value; deck = build(); k = 0; draw(); };
      $('#cp').onclick = () => { k = (k - 1 + deck.length) % deck.length; draw(); };
      $('#cn').onclick = () => { k = (k + 1) % deck.length; draw(); };
      $('#ck').onclick = () => { P.cards[f] = 1; save(); k = (k + 1) % deck.length; draw(); };
      $('#cl').onclick = () => { delete P.cards[f]; save(); deck.push(deck[k]); k = (k + 1) % deck.length; draw(); };
      $('#cs').onclick = () => { deck = shuffle(deck); k = 0; draw(); };
      $('#csay').onclick = () => speak(f + '. ' + b);
    }
    draw();
  }

  /* ---------- NUMBERS & FORMULAS ---------- */
  function numbers() {
    setNav('numbers'); stopSpeak();
    app.innerHTML = `<div class="page"><h1>🔢 Formulas & Numbers</h1><p class="lead">Every calculation from the course, plus the stats most likely to show up.</p>
      <h2>Formulas</h2><div class="formulas">${FORMULAS.map(f => { const l = byId[f.lesson]; return `<div class="formula" style="--c:${l.color}"><small>${l.emoji} Lesson ${l.n}</small><b>${f.name}</b><div class="fx">${f.f}</div><div class="fex">Example: ${f.ex}</div></div>`; }).join('')}</div>
      <h2>Try them</h2><div class="calcgrid">${['noi', 'cap', 'fci', 'lcc', 'tdc', 'payback', 'leed'].map(c => `<div class="calccard"><h3>${{ noi: 'NOI', cap: 'Value = NOI ÷ cap', fci: 'FCI', lcc: 'Lifecycle cost', tdc: 'Total development cost', payback: 'Simple payback', leed: 'LEED level' }[c]}</h3><div class="calcw" data-c="${c}"></div></div>`).join('')}</div>
      <h2>Numbers to know</h2><div class="nums">${NUMBERS.map(([n, d, id]) => { const l = byId[id]; return `<div class="numc" style="--c:${l.color}"><b>${n}</b><span>${d}</span><small>${l.emoji} ${l.short}</small></div>`; }).join('')}</div></div>`;
    $$('.calcw[data-c]').forEach(w => CALCS[w.dataset.c](w));
  }

  /* ---------- LAST GLANCE ---------- */
  function glance() {
    setNav('glance'); stopSpeak();
    app.innerHTML = `<div class="page"><h1>👀 Last Glance</h1><p class="lead">Only the essentials. Read this right before the exam.</p>
      <div class="glance">${L.map(l => `<div class="gbox" style="--c:${l.color}"><h3>${l.emoji} ${l.n}. ${l.short}</h3><ul>${GLANCE[l.id].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="row center"><button class="btn ghost" onclick="window.print()">🖨️ Print this page</button></div></div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    document.documentElement.style.removeProperty('--lc');
    if (h[0] === 'lesson') lesson(h[1]);
    else if (h[0] === 'practice') practice(h[1]);
    else if (h[0] === 'cards') cards(h[1]);
    else if (h[0] === 'numbers') numbers();
    else if (h[0] === 'glance') glance();
    else home();
    window.scrollTo(0, 0);
    $('.nav').classList.remove('open');
  }
  window.addEventListener('hashchange', route);
  $('#menu').onclick = () => $('.nav').classList.toggle('open');
  $('#reset').onclick = () => { if (confirm('Reset all progress on this device?')) { P = { done: {}, step: {}, checks: {}, cards: {}, best: null }; save(); route(); } };
  route();
})();
