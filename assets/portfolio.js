(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme');
  function isDark() {
    var cur = document.documentElement.getAttribute('data-theme');
    return cur ? cur === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function labelTheme() { themeBtn.textContent = isDark() ? 'Light mode' : 'Dark mode'; }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ihub.theme', next); } catch (e) {}
    labelTheme();
  });
  labelTheme();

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
  var current = 'up', played = false;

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

  var buttons = document.querySelectorAll('.demo-ctl [data-sc]');
  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener('click', function () {
      current = b.getAttribute('data-sc');
      Array.prototype.forEach.call(buttons, function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      played = true; draw(!reduce);
    });
  });
  document.getElementById('replay').addEventListener('click', function () { played = true; draw(!reduce); });

  draw(false);
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !played) { played = true; draw(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(chart);
  }
  var rt, lastW = chart.clientWidth;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (chart.clientWidth !== lastW) { lastW = chart.clientWidth; draw(false); } }, 150);
  });

  /* ---------- SDN: normal vs evacuation ---------- */
  var sdn = document.getElementById('sdnfig');
  var SDN = {
    normal: ['69.3%', 'Bulk data traffic (grey) shares the path with medical traffic (the thin line). The slowest 5% of urgent messages take 215 ms.'],
    evac: ['100%', 'Evacuation mode throttles bulk traffic and gives medical traffic (yellow) a guaranteed queue on every hop. The slowest 5% now take 3.4 ms, about the same as an empty network (3.3 ms).']
  };
  Array.prototype.forEach.call(sdn.querySelectorAll('[data-mode]'), function (b) {
    if (b === sdn) return;
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-mode');
      sdn.setAttribute('data-mode', m);
      Array.prototype.forEach.call(sdn.querySelectorAll('button'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      document.getElementById('sdn-pct').textContent = SDN[m][0];
      document.getElementById('sdn-text').textContent = SDN[m][1];
    });
  });

  /* ---------- GigCare: follow one claim ---------- */
  var gc = document.getElementById('gcfig'), steps = gc.querySelectorAll('.steps li');
  var honest = Array.prototype.map.call(steps, function (li) { return li.querySelector('span').textContent; });
  var GC = {
    honest: { st: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'], tx: honest },
    fake: {
      st: ['ok', 'ok', 'stop', 'skip', 'skip', 'skip'],
      tx: [honest[0], honest[1],
        'GPS says the phone is moving at 25 km/h, but its motion sensor says it hasn’t moved. That’s the fake-GPS signature, so the claim is denied here.',
        'Not reached.', 'Not reached. The model never sees this claim.', 'Nothing is paid.']
    }
  };
  function showClaim(k, animate) {
    var c = GC[k];
    Array.prototype.forEach.call(steps, function (li, i) {
      li.className = c.st[i] + (animate ? ' lit' : '');
      li.style.setProperty('--at', (i * 260) + 'ms');
      li.querySelector('span').textContent = c.tx[i];
    });
    if (animate) { // restart the animation
      Array.prototype.forEach.call(steps, function (li) { li.style.animation = 'none'; void li.offsetWidth; li.style.animation = ''; });
    }
  }
  Array.prototype.forEach.call(gc.querySelectorAll('button'), function (b) {
    b.addEventListener('click', function () {
      Array.prototype.forEach.call(gc.querySelectorAll('button'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      showClaim(b.getAttribute('data-case'), !reduce);
    });
  });
  showClaim('honest', false);
})();

/* ---------- LeetCode counts (data/leetcode.json is refreshed daily by a GitHub Action) ---------- */
(function () {
  'use strict';
  if (!window.fetch) return;
  fetch('data/leetcode.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || typeof d.solved !== 'number') return;
    var parts = [];
    if (d.easy) parts.push(d.easy + ' easy');
    if (d.medium) parts.push(d.medium + ' medium');
    if (d.hard) parts.push(d.hard + ' hard');
    var split = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts.join('');
    document.getElementById('lc-solved').textContent = d.solved;
    document.getElementById('lc-split').textContent = split;
  }).catch(function () {});
})();

/* ---------- Opening band: a small network with packets moving along routes ---------- */
(function () {
  'use strict';
  var hero = document.querySelector('.hero');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Backdrop: a small network with packets moving along routes.
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'backdrop'); svg.setAttribute('viewBox', '0 0 1200 640');
  svg.setAttribute('preserveAspectRatio', 'xMaxYMid slice'); svg.setAttribute('aria-hidden', 'true');
  var P = [[620,80],[800,60],[980,110],[1130,70],[700,220],[880,250],[1060,230],[560,330],[760,380],[960,400],[1140,360],[650,520],[850,560],[1040,540],[1180,500],[480,150]];
  var E = [[0,1],[1,2],[2,3],[0,4],[1,4],[1,5],[2,5],[2,6],[3,6],[4,5],[5,6],[4,7],[4,8],[5,8],[5,9],[6,9],[6,10],[7,8],[8,9],[9,10],[7,11],[8,11],[8,12],[9,12],[9,13],[10,13],[10,14],[11,12],[12,13],[13,14],[15,0],[15,7]];
  function add(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
  E.forEach(function (e) { add('line', { x1: P[e[0]][0], y1: P[e[0]][1], x2: P[e[1]][0], y2: P[e[1]][1], class: 'bd-link' }); });
  P.forEach(function (p, i) { if (i % 3 === 0) add('circle', { cx: p[0], cy: p[1], r: 9, class: 'bd-node' }); else add('rect', { x: p[0] - 8, y: p[1] - 8, width: 16, height: 16, class: 'bd-node' }); });
  var routes = [[15,0,4,8,12,13,14],[3,6,9,8,7,11],[11,12,9,10,6,2,1],[0,1,5,9,13],[7,4,5,6,10,14]];
  routes.forEach(function (r, i) {
    var d = r.map(function (n, k) { return (k ? 'L' : 'M') + P[n][0] + ' ' + P[n][1]; }).join(' ');
    add('path', { d: d, class: 'bd-route' });
    if (reduce) return;
    var dot = add('circle', { r: 5, class: 'bd-packet' });
    var m = document.createElementNS(NS, 'animateMotion');
    m.setAttribute('dur', (6 + i * 1.3) + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('path', d);
    m.setAttribute('begin', (i * 0.9) + 's');
    dot.appendChild(m);
  });
  hero.insertBefore(svg, hero.firstChild);
})();
