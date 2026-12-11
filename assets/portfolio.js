(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  /* ---------- theme (dark by default; the choice is shared with the study notes) ---------- */
  var themeBtn = $('#theme');
  function isDark() { return document.documentElement.getAttribute('data-theme') !== 'light'; }
  function labelTheme() { themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode'); }
  function toggleTheme() {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ihub.theme', next); } catch (e) {}
    labelTheme();
  }
  themeBtn.addEventListener('click', toggleTheme);
  labelTheme();

  /* ---------- top bar: border once scrolled, highlight the section in view ---------- */
  var bar = $('#topbar');
  function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'work', 'more', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- spotlight that follows the cursor on project tiles ---------- */
  $$('.proj, .mini').forEach(function (t) {
    t.addEventListener('pointermove', function (ev) {
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      t.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  /* ---------- copy email ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.getAttribute('data-copy')); });
  });
  function copyText(t) {
    var done = function () { toast('Email copied'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, function () { location.href = 'mailto:' + t; });
    else location.href = 'mailto:' + t;
  }

  /* ---------- sequence chart: two cars, one slot ---------- */
  // Lanes: 0 Car A, 1 Server 2, 2 Server 1 (owns the slot), 3 Server 3, 4 Car B.
  // Rules follow the EV project's Go code: 3 copies, owner orders writes, 2 saves needed, no owner failover.
  var LANES = [['Car A'], ['Server 2'], ['Server 1', 'owns the slot'], ['Server 3'], ['Car B']];
  var SC = {
    up: {
      down: -1,
      items: [
        { m: [0, 1, 0, .7, 'book', 'win'] },
        { m: [4, 2, .3, 1.5, 'book'] },
        { m: [1, 2, .7, 1.3, 'forward', 'win'] },
        { n: [2.1, 'Car A arrived first.', 'Booked, version 1.'] },
        { m: [2, 1, 2.9, 3.4, 'copy'] },
        { m: [2, 3, 2.9, 3.4, 'copy'] },
        { n: [4.0, '3 of 3 copies saved.', '2 needed, so it counts.'] },
        { m: [2, 1, 4.8, 5.3, 'booked', 'win'] },
        { m: [1, 0, 5.3, 5.8, 'booked', 'win'] },
        { m: [2, 4, 4.8, 5.8, 'taken'] },
        { e: [0, 6.35, 'Booked', 'win'] },
        { e: [4, 6.35, 'Already taken', 'lose'] }
      ],
      out: 'Car A reached the owner first and got the slot. Car B was told it’s taken. The slot is never given to both.'
    },
    copy: {
      down: 3,
      items: [
        { m: [0, 1, 0, .7, 'book', 'win'] },
        { m: [4, 2, .3, 1.5, 'book'] },
        { m: [1, 2, .7, 1.3, 'forward', 'win'] },
        { n: [2.1, 'Car A arrived first.', 'Booked, version 1.'] },
        { m: [2, 1, 2.9, 3.4, 'copy'] },
        { m: [2, 3, 2.9, 3.4, 'no answer', 'fail'] },
        { n: [4.0, '2 of 3 copies saved.', '2 needed, so it still counts.'] },
        { m: [2, 1, 4.8, 5.3, 'booked', 'win'] },
        { m: [1, 0, 5.3, 5.8, 'booked', 'win'] },
        { m: [2, 4, 4.8, 5.8, 'taken'] },
        { e: [0, 6.35, 'Booked', 'win'] },
        { e: [4, 6.35, 'Already taken', 'lose'] }
      ],
      out: 'Server 3 didn’t answer, but two of three copies were saved, so the booking counts. When Server 3 comes back, it copies what it missed from the others.'
    },
    owner: {
      down: 2,
      items: [
        { m: [0, 1, 0, .7, 'book'] },
        { m: [4, 2, .3, 1.5, 'no answer', 'fail'] },
        { m: [1, 2, .7, 1.3, 'no answer', 'fail'] },
        { n: [2.1, 'The owner is down.', 'Nobody else may book this slot.'] },
        { m: [1, 0, 2.9, 3.4, 'try later'] },
        { e: [0, 4.0, 'Not booked', 'lose'] },
        { e: [4, 4.0, 'Can’t connect', 'lose'] }
      ],
      out: 'Neither car gets the slot until Server 1 returns. Nobody is double-booked, but the slot can’t be booked in the meantime. Letting a copy take over as owner is the next thing I’d build.'
    }
  };

  var chart = document.getElementById('chart'), out = document.getElementById('out');
  var current = 'up';

  function svgEl(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  function draw(animate) {
    var sc = SC[current];
    var W = Math.max(300, chart.clientWidth || 600), narrow = W < 600;
    var pad = narrow ? 32 : 70, gap = (W - 2 * pad) / 4, step = narrow ? 44 : 48, top = 62;
    var unit = 560; // ms per time step when animating
    function X(i) { return pad + i * gap; }
    function Y(t) { return top + 16 + t * step; }
    var H = Math.round(Y(6.85) + 8);

    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': 'Message diagram. ' + sc.out });
    if (!animate) svg.setAttribute('class', 'static');

    LANES.forEach(function (l, i) {
      var down = sc.down === i, owner = i === 2;
      svg.appendChild(svgEl('text', { x: X(i), y: 22, 'text-anchor': 'middle', class: 'sq-head' }, l[0]));
      var sub = down ? (owner ? 'owner, down' : 'down') : (l[1] || '');
      if (sub) svg.appendChild(svgEl('text', { x: X(i), y: 39, 'text-anchor': 'middle', class: 'sq-sub' + (down ? ' down' : '') }, sub));
      svg.appendChild(svgEl('line', { x1: X(i), y1: top, x2: X(i), y2: H - 4, class: 'sq-life' + (down ? ' down' : (owner ? ' owner' : '')) }));
    });

    var later = [];
    sc.items.forEach(function (it) {
      if (it.m) {
        var a = it.m, x0 = X(a[0]), x1 = X(a[1]), y0 = Y(a[2]), y1 = Y(a[3]), kind = a[5] || '';
        var at = a[2] * unit, dur = (a[3] - a[2]) * unit;
        var d = 'M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1;
        var style = '--at:' + at + 'ms;--dur:' + dur + 'ms';
        if (kind === 'win') {
          svg.appendChild(svgEl('path', { d: d, pathLength: 1, class: 'sq-case sq-draw', style: style }));
          later.push(svgEl('path', { d: d, pathLength: 1, class: 'sq-core sq-draw', style: style }));
        } else {
          svg.appendChild(svgEl('path', { d: d, pathLength: 1, class: (kind === 'fail' ? 'sq-fail' : 'sq-msg') + ' sq-draw', style: style }));
        }
        var endStyle = '--at:' + (a[3] * unit) + 'ms';
        if (kind === 'fail') {
          var g = svgEl('g', { class: 'sq-pop', style: endStyle });
          g.appendChild(svgEl('path', { d: 'M' + (x1 - 6) + ' ' + (y1 - 6) + ' L' + (x1 + 6) + ' ' + (y1 + 6) + ' M' + (x1 + 6) + ' ' + (y1 - 6) + ' L' + (x1 - 6) + ' ' + (y1 + 6), class: 'sq-x' }));
          later.push(g);
        } else {
          var ang = Math.atan2(y1 - y0, x1 - x0), L = 10, Wd = 5;
          var bx = x1 - L * Math.cos(ang), by = y1 - L * Math.sin(ang);
          var p = [x1, y1, bx + Wd * Math.sin(ang), by - Wd * Math.cos(ang), bx - Wd * Math.sin(ang), by + Wd * Math.cos(ang)];
          later.push(svgEl('polygon', { points: p.join(' '), class: 'sq-head-tip sq-pop', style: endStyle }));
        }
        var mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - 7;
        later.push(svgEl('text', { x: mx, y: my, 'text-anchor': 'middle', class: 'sq-lbl sq-pop' + (kind === 'fail' ? ' fail' : ''), style: '--at:' + (at + dur * .35) + 'ms' }, a[4]));
      } else if (it.n) {
        var n = it.n, cy = Y(n[0]), lines = n.slice(1), lh = 16, h = lines.length * lh + 10;
        var g2 = svgEl('g', { class: 'sq-note sq-pop', style: '--at:' + (n[0] * unit - 200) + 'ms' });
        var rect = svgEl('rect', { x: 0, y: cy - h / 2, width: 10, height: h, rx: 3 });
        g2.appendChild(rect);
        var texts = lines.map(function (s, k) {
          var t = svgEl('text', { x: X(2), y: cy - h / 2 + 5 + lh * (k + 1) - 4, 'text-anchor': 'middle' }, s);
          g2.appendChild(t); return t;
        });
        later.push({ note: g2, rect: rect, texts: texts, cx: X(2) });
      } else if (it.e) {
        var e = it.e, g3 = svgEl('g', { class: 'sq-end sq-pop ' + e[3], style: '--at:' + (e[1] * unit) + 'ms' });
        var r = svgEl('rect', { x: 0, y: Y(e[1]) - 13, width: 10, height: 26, rx: 13 });
        var tx = svgEl('text', { x: X(e[0]), y: Y(e[1]) + 4.5, 'text-anchor': 'middle' }, e[2]);
        g3.appendChild(r); g3.appendChild(tx);
        later.push({ end: g3, rect: r, text: tx, cx: X(e[0]) });
      }
    });

    while (chart.firstChild) chart.removeChild(chart.firstChild);
    chart.appendChild(svg);

    // Second pass: things that need measured text widths, drawn on top of the lines.
    later.forEach(function (o) {
      if (o.nodeType) { svg.appendChild(o); return; }
      if (o.note) {
        svg.appendChild(o.note);
        var w = 0; o.texts.forEach(function (t) { w = Math.max(w, t.getComputedTextLength()); });
        w += 20; var x = Math.min(Math.max(4, o.cx - w / 2), W - 4 - w);
        o.rect.setAttribute('x', x); o.rect.setAttribute('width', w);
        o.texts.forEach(function (t) { t.setAttribute('x', x + w / 2); });
      } else if (o.end) {
        svg.appendChild(o.end);
        var w2 = o.text.getComputedTextLength() + 24, x2 = Math.min(Math.max(2, o.cx - w2 / 2), W - 2 - w2);
        o.rect.setAttribute('x', x2); o.rect.setAttribute('width', w2);
        o.text.setAttribute('x', x2 + w2 / 2);
      }
    });
    out.textContent = sc.out;
  }


  function setScenario(sc, animate) {
    current = sc;
    $$('#demo [data-sc]').forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-sc') === sc)); });
    draw(animate && !reduce);
  }
  $$('#demo [data-sc]').forEach(function (b) { b.addEventListener('click', function () { setScenario(b.getAttribute('data-sc'), true); }); });
  $('#replay').addEventListener('click', function () { draw(!reduce); });
  var rt, lastW = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (chart.clientWidth && chart.clientWidth !== lastW) { lastW = chart.clientWidth; draw(false); } }, 150);
  });

  /* ---------- case-study sheets ---------- */
  var SHEETS = { sdn: $('#sheet-sdn'), ev: $('#sheet-ev'), gigcare: $('#sheet-gigcare') };
  var lastFocus = null;
  function openSheet(id) {
    var d = SHEETS[id]; if (!d || d.open) return;
    $$('dialog[open]').forEach(function (o) { o.close(); });
    lastFocus = document.activeElement;
    d.showModal(); d.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    if (id === 'ev') { lastW = chart.clientWidth; draw(!reduce); }
  }
  Object.keys(SHEETS).forEach(function (id) {
    var d = SHEETS[id];
    d.addEventListener('close', function () {
      document.documentElement.style.overflow = '';
      if (location.hash === '#' + id) history.replaceState(null, '', location.pathname + location.search);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    d.addEventListener('click', function (ev) { if (ev.target === d) d.close(); });
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
  });
  $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openSheet(b.getAttribute('data-open')); }); });
  function fromHash() { var h = location.hash.slice(1); if (SHEETS[h]) openSheet(h); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- SDN: normal vs evacuation ---------- */
  var sdn = $('#sdnfig');
  var SDN = {
    normal: ['69.3%', 'Bulk data traffic (grey) shares the path with medical traffic (the thin line). The slowest 5% of urgent messages take 215 ms.'],
    evac: ['100%', 'Evacuation mode throttles bulk traffic and gives medical traffic (blue) a guaranteed queue on every hop. The slowest 5% now take 3.4 ms, about the same as an empty network (3.3 ms).']
  };
  $$('button[data-mode]', sdn).forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-mode');
      sdn.setAttribute('data-mode', m);
      $$('button[data-mode]', sdn).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      $('#sdn-pct').textContent = SDN[m][0];
      $('#sdn-text').textContent = SDN[m][1];
    });
  });

  /* ---------- GigCare: follow one claim ---------- */
  var gc = $('#gcfig'), steps = $$('.steps li', gc);
  var honest = steps.map(function (li) { return li.querySelector('span').textContent; });
  var GC = {
    honest: { st: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'], tx: honest },
    fake: {
      st: ['ok', 'ok', 'stop', 'skip', 'skip', 'skip'],
      tx: [honest[0], honest[1],
        'GPS says the phone is moving at 25 km/h, but its motion sensor says it hasn\u2019t moved. That\u2019s the fake-GPS signature, so the claim is denied here.',
        'Not reached.', 'Not reached. The model never sees this claim.', 'Nothing is paid.']
    }
  };
  function showClaim(k, animate) {
    var c = GC[k];
    steps.forEach(function (li, i) {
      li.className = c.st[i] + (animate ? ' lit' : '');
      li.style.setProperty('--at', (i * 220) + 'ms');
      li.querySelector('span').textContent = c.tx[i];
      if (animate) { li.style.animation = 'none'; void li.offsetWidth; li.style.animation = ''; }
    });
  }
  $$('button[data-case]', gc).forEach(function (b) {
    b.addEventListener('click', function () {
      $$('button[data-case]', gc).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      showClaim(b.getAttribute('data-case'), !reduce);
    });
  });
  showClaim('honest', false);

  /* ---------- command menu ---------- */
  var pal = $('#palette'), q = $('#pal-q'), list = $('#pal-list');
  function go(hash) { return function () { pal.close(); var el = document.querySelector(hash); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }; }
  function link(url) { return function () { pal.close(); window.open(url, '_blank', 'noopener'); }; }
  var CMDS = [
    { g: 'Projects', t: 'Emergency network (SDN)', k: 'sdn ryu openflow mininet network', i: 'arrow', run: function () { pal.close(); openSheet('sdn'); } },
    { g: 'Projects', t: 'Slot booking cluster (EV)', k: 'ev go distributed quorum booking', i: 'arrow', run: function () { pal.close(); openSheet('ev'); } },
    { g: 'Projects', t: 'GigCare insurance', k: 'gigcare insurance fraud xgboost react', i: 'arrow', run: function () { pal.close(); openSheet('gigcare'); } },
    { g: 'Projects', t: 'More projects', k: 'prescription slam safe safar crop', i: 'arrow', run: go('#more') },
    { g: 'Actions', t: 'Download résumé', k: 'resume cv pdf', i: 'download', run: function () { pal.close(); location.href = 'assets/RithvikMukka_Resume.pdf'; } },
    { g: 'Actions', t: 'Copy email address', k: 'email mail contact', i: 'mail', hint: 'rithvikmukka@gmail.com', run: function () { pal.close(); copyText('rithvikmukka@gmail.com'); } },
    { g: 'Actions', t: 'Switch light or dark', k: 'theme dark light mode', i: 'sun', run: function () { toggleTheme(); } },
    { g: 'Links', t: 'GitHub', k: 'github code', i: 'github', hint: 'Rithvikmukka', run: link('https://github.com/Rithvikmukka') },
    { g: 'Links', t: 'LinkedIn', k: 'linkedin', i: 'linkedin', run: link('https://www.linkedin.com/in/rithvik-mukka') },
    { g: 'Links', t: 'LeetCode', k: 'leetcode dsa', i: 'leetcode', run: link('https://leetcode.com/u/rithvikmukka/') },
    { g: 'Links', t: 'Study notes', k: 'notes interview explained', i: 'arrow', run: link('https://rithvikmukka.github.io/interview-hub/') },
    { g: 'Go to', t: 'Overview', k: 'top home about education', i: 'arrow', run: go('#top') },
    { g: 'Go to', t: 'Contact', k: 'contact hire', i: 'mail', run: go('#contact') }
  ];
  var shown = [], sel = 0;
  function render() {
    var term = q.value.trim().toLowerCase();
    shown = CMDS.filter(function (c) { return !term || (c.t + ' ' + c.k + ' ' + c.g).toLowerCase().indexOf(term) >= 0; });
    if (sel >= shown.length) sel = 0;
    list.innerHTML = '';
    if (!shown.length) { var e = document.createElement('li'); e.className = 'empty'; e.textContent = 'Nothing matches \u201c' + q.value + '\u201d.'; list.appendChild(e); return; }
    var lastG = '';
    shown.forEach(function (c, i) {
      if (c.g !== lastG) { var h = document.createElement('li'); h.className = 'gh'; h.setAttribute('role', 'presentation'); h.textContent = c.g; list.appendChild(h); lastG = c.g; }
      var li = document.createElement('li');
      li.className = 'item'; li.id = 'pal-' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === sel));
      li.innerHTML = '<svg class="ic"><use href="#i-' + c.i + '"/></svg><span></span>' + (c.hint ? '<span class="hint"></span>' : '');
      li.children[1].textContent = c.t; if (c.hint) li.children[2].textContent = c.hint;
      li.addEventListener('mousemove', function () { if (sel !== i) { sel = i; mark(); } });
      li.addEventListener('click', function () { c.run(); });
      list.appendChild(li);
    });
    q.setAttribute('aria-activedescendant', 'pal-' + sel);
  }
  function mark() {
    $$('.item', list).forEach(function (li, i) { li.setAttribute('aria-selected', String(i === sel)); });
    q.setAttribute('aria-activedescendant', 'pal-' + sel);
    var cur = $('#pal-' + sel); if (cur) cur.scrollIntoView({ block: 'nearest' });
  }
  function openPalette() { if (pal.open) return; $$('dialog[open]').forEach(function (o) { o.close(); }); q.value = ''; sel = 0; render(); pal.showModal(); q.focus(); }
  $('#open-palette').addEventListener('click', openPalette);
  q.addEventListener('input', function () { sel = 0; render(); });
  q.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); if (shown.length) { sel = (sel + 1) % shown.length; mark(); } }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (shown.length) { sel = (sel - 1 + shown.length) % shown.length; mark(); } }
    else if (ev.key === 'Enter') { ev.preventDefault(); if (shown[sel]) shown[sel].run(); }
  });
  pal.addEventListener('click', function (ev) { if (ev.target === pal) pal.close(); });
  document.addEventListener('keydown', function (ev) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((ev.target && ev.target.tagName) || '');
    if ((ev.key === 'k' || ev.key === 'K') && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); pal.open ? pal.close() : openPalette(); }
    else if (ev.key === '/' && !typing && !pal.open) { ev.preventDefault(); openPalette(); }
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform || '')) { var kb = $('.search kbd'); if (kb) kb.textContent = '\u2318K'; }
})();

/* ---------- LeetCode counts (data/leetcode.json is refreshed daily by a GitHub Action) ---------- */
(function () {
  'use strict';
  if (!window.fetch) return;
  fetch('data/leetcode.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || typeof d.solved !== 'number') return;
    var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
    set('lc-solved', d.solved); set('lc-easy', d.easy); set('lc-med', d.medium); set('lc-hard', d.hard);
    [['lc-e', d.easy], ['lc-m', d.medium], ['lc-h', d.hard]].forEach(function (p) { var el = document.getElementById(p[0]); if (el) el.style.flexGrow = p[1]; });
  }).catch(function () {});
})();
