/* Portfolio: a terminal on a Windows-style desktop. Commands print into #log; projects open as <dialog class="win"> windows. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var EMAIL = 'rithvikmukka@gmail.com';
  var RESUME = 'assets/RithvikMukka_Resume.pdf';
  var DATAPORT = 'https://ieee-dataport.org/documents/mood-based-yoga-asana-recommendations';
  var LC = { solved: 38, easy: 28, medium: 10, hard: 0 };

  /* ---------- small builders for terminal output ---------- */
  function c(cls, t) { return '<span class="c-' + cls + '">' + t + '</span>'; }
  function cmd(name, label) { return '<button type="button" class="cmd" data-cmd="' + name + '">' + (label || name) + '</button>'; }
  function opener(id, label) { return '<button type="button" class="openbtn" data-open="' + id + '">' + label + '</button>'; }
  function ext(url, label) { return '<a href="' + url + '"' + (url.indexOf('mailto:') === 0 ? '' : ' rel="noopener" target="_blank"') + '>' + label + '</a>'; }

  var FINAL = { id: 'slam', name: 'SLAMLab', repo: 'SLAMLab', when: '2026–27', title: 'Robots that map a building together: collaborative multi-robot SLAM' };
  var PROJECTS = [
    { id: 'sdn', name: 'Emergency network', repo: 'sdn-disaster-network', when: 'Oct 2026', title: 'An emergency network that reprograms itself' },
    { id: 'safesafar', name: 'Safe Safar', repo: 'Safe-Safar---Multi-agent-air-traffic-collision-and-avoidance-system', when: 'Oct 2026', title: 'Aircraft that avoid each other with no central controller' },
    { id: 'gigcare', name: 'GigCare', repo: 'GigCare', when: 'Mar 2026', title: 'Insurance that pays riders when weather stops work' },
    { id: 'ev', name: 'EV charging cluster', repo: 'Ev-charge-allocation-system', when: 'Feb 2026', title: 'Slot booking across a cluster of servers' },
    { id: 'crop', name: 'Crop disease app', repo: '-AI-Enabled-Crop-Disease-Diagnosis-and-Remediation-Support-System-integration-testing', when: 'Feb 2026', title: 'Crop disease diagnosis in the farmer\'s own language' },
    { id: 'prescriptions', name: 'Verified prescriptions', repo: 'Secure-medical-prescription-system', when: 'Feb 2026', title: 'Prescriptions that a pharmacist can verify' }
  ];
  var ALL = [FINAL].concat(PROJECTS);
  var BYID = {}; ALL.forEach(function (p) { BYID[p.id] = p; });

  var C = {
    help: function () {
      var rows = [
        ['about', 'Who I am and what I am looking for'],
        ['projects', 'All projects; each opens in its own window'],
        ['slam', 'My final-year project'],
        ['skills', 'Languages, networking and systems tools'],
        ['education', 'Degree, award and publication'],
        ['leetcode', 'Problems solved, by difficulty'],
        ['resume', 'Download my résumé (PDF)'],
        ['contact', 'Email, GitHub, LinkedIn, LeetCode'],
        ['notes', 'Study notes that explain each project in depth'],
        ['clear', 'Clear the screen']
      ];
      return '<div class="tbl">' + rows.map(function (r) { return cmd(r[0]) + '<span>' + r[1] + '</span>'; }).join('') + '</div>' +
        '\n' + c('muted', 'Tab completes a command. Up and down arrows recall earlier ones.');
    },
    about: function () {
      // The page's only <h1> is the first printed name; later runs of about print a plain heading.
      var tag = document.querySelector('h1') ? 'div' : 'h1';
      function hi(id, text) { return cmd(id, BYID[id].name) + '<span>' + text + '</span>'; }
      return '<' + tag + ' class="hello">Rithvik Mukka</' + tag + '>' +
        'I build networks and distributed systems, and I test what happens when parts of them fail.\n\n' +
        c('green', '●') + ' Open to internships, and full-time roles from 2027\n' +
        '  B.Tech Computer Science, Amrita Vishwa Vidyapeetham, 2023 to 2027\n' +
        '  Final-year project: ' + cmd('slam', 'SLAMLab') + ', robots that map a building together\n\n' +
        c('blue', 'Highlights from team projects') + '\n<div class="tbl hl">' +
        hi('sdn', 'Urgent messages on time under heavy traffic: 69.3% → 100%') +
        hi('gigcare', 'Diamond Tier at Guidewire DEVTrails 2026, top 15% of teams') +
        hi('ev', 'Never gives one slot to two cars; spots a failed server in about 5 seconds') +
        '</div>' +
        '<a class="openbtn" href="' + RESUME + '" target="_blank" rel="noopener">Open résumé</a>  ' + ext('mailto:' + EMAIL, 'Email me');
    },
    projects: function () {
      function row(p) { return '<span>' + p.when + '</span><span>' + cmd(p.id, p.name) + '\n<span class="c-bright">' + p.title + '</span>\n' + c('muted', 'github: ' + esc(p.repo)) + '</span>'; }
      return '\n    Directory: C:\\Users\\rithvik\\projects\n\n' +
        c('blue', 'Final-year project, in progress') + '\n<div class="tbl dir">' + row(FINAL) + '</div>\n' +
        c('blue', 'Team projects') + '\n<div class="tbl dir">' + PROJECTS.map(row).join('') + '</div>\n' +
        c('muted', 'All of these are team projects. Click a name to open it in a window, or type its short name: ') + ALL.map(function (p) { return cmd(p.id); }).join(c('muted', ', '));
    },
    skills: function () {
      var g = [
        ['Languages', 'C++, Python, SQL'],
        ['Networking', 'TCP/IP, subnetting, routing and switching, VLANs, DNS, DHCP, SDN, QoS, socket programming, troubleshooting'],
        ['Network tools', 'Mininet, Ryu, OpenFlow, Open vSwitch, Cisco Packet Tracer, Wireshark'],
        ['Distributed systems', 'Consistent hashing, quorum replication, leader election, fault tolerance'],
        ['Core CS', 'Data structures and algorithms, object-oriented programming, operating systems, DBMS'],
        ['Tools', 'Linux, Git, GitHub, Docker'],
        ['Web', 'HTML, CSS']
      ];
      return '<div class="tbl">' + g.map(function (r) { return c('blue', r[0]) + '<span>' + r[1] + '</span>'; }).join('') + '</div>';
    },
    education: function () {
      return c('blue', 'B.Tech, Computer Science and Engineering') + '\n  Amrita Vishwa Vidyapeetham, Coimbatore. 2023 to 2027.\n\n' +
        c('blue', 'Diamond Tier, Guidewire DEVTrails 2026') + '\n  Top 15% of teams, with GigCare. ' + cmd('gigcare', 'Open GigCare') + '\n\n' +
        c('blue', 'Publication') + '\n  Mood-Based Yoga Asana Recommendations, a dataset on IEEE DataPort, 2025.\n  ' + ext(DATAPORT, 'View on IEEE DataPort');
    },
    leetcode: function () {
      var max = Math.max(LC.easy, LC.medium, LC.hard, 1);
      function row(name, n, col) { return '<span>' + name + '</span><span><span class="bar" style="width:' + (n ? Math.max(1, Math.round(n / max * 14)) : 0) + 'em;background:var(--' + col + ')"></span> ' + n + '</span>'; }
      return c('bright', LC.solved + ' problems solved') + ', in C++\n\n<div class="tbl">' + row('Easy', LC.easy, 'ok') + row('Medium', LC.medium, 'warn') + row('Hard', LC.hard, 'bad') + '</div>\n' +
        ext('https://leetcode.com/u/rithvikmukka/', 'leetcode.com/u/rithvikmukka') + c('muted', '  (updated daily)');
    },
    resume: function () {
      return 'RithvikMukka_Resume.pdf, one page.\n\n<a class="openbtn" href="' + RESUME + '" target="_blank" rel="noopener">Open résumé</a>  ' + ext(RESUME, 'Open in a new tab');
    },
    contact: function () {
      return '<div class="tbl">' +
        c('blue', 'Email') + '<span>' + ext('mailto:' + EMAIL, EMAIL) + '  ' + cmd('copy-email', 'copy') + '</span>' +
        c('blue', 'GitHub') + ext('https://github.com/Rithvikmukka', 'github.com/Rithvikmukka') +
        c('blue', 'LinkedIn') + ext('https://www.linkedin.com/in/Rithvik-Mukka', 'linkedin.com/in/Rithvik-Mukka') +
        c('blue', 'LeetCode') + ext('https://leetcode.com/u/rithvikmukka/', 'leetcode.com/u/rithvikmukka') +
        '</div>\n' + c('muted', 'Email is the quickest way to reach me.');
    },
    notes: function () {
      return 'Study notes explain each project from scratch, with diagrams and likely interview questions.\n' +
        ext('https://rithvikmukka.github.io/interview-hub/', 'rithvikmukka.github.io/interview-hub');
    },
    'copy-email': function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(function () { print(c('green', 'Copied ' + EMAIL + ' to the clipboard.')); }, function () { print('Copy it from here: ' + EMAIL); });
        return null;
      }
      return 'Copy it from here: ' + EMAIL;
    },
    whoami: function () { return 'rithvik'; },
    date: function () { return new Date().toString(); }
  };
  ALL.forEach(function (p) {
    C[p.id] = function () { openWin(p.id); return c('muted', 'Opened ' + p.repo + ' in a new window.'); };
  });
  var ALIAS = { ls: 'projects', dir: 'projects', more: 'projects', 'final-year': 'slam', fyp: 'slam', 'final-year-project': 'slam', 'safe-safar': 'safesafar', 'safe safar': 'safesafar', prescription: 'prescriptions', medical: 'prescriptions', 'crop-disease': 'crop', cls: 'clear', 'get-help': 'help', '?': 'help', man: 'help', cv: 'resume', 'résumé': 'resume',
    email: 'contact', mail: 'contact', github: 'contact', linkedin: 'contact', skill: 'skills', edu: 'education', lc: 'leetcode', 'study': 'notes',
    'gig': 'gigcare', 'gig-care': 'gigcare', 'cat resume.pdf': 'resume', 'whoami.exe': 'whoami', 'get-date': 'date', hi: 'about', hello: 'about' };
  ALL.forEach(function (p) { ALIAS[p.repo.toLowerCase()] = p.id; });
  ALIAS.slamlab = 'slam';
  var NAMES = Object.keys(C).concat(['clear']).filter(function (n) { return n !== 'copy-email'; });

  /* ---------- terminal ---------- */
  // Shown whenever the terminal starts fresh, so a first-time visitor knows how to move around.
  function guide() {
    return '<div class="guide">' + c('bright', 'How to get around') + '\n<div class="tbl">' +
      c('yellow', 'Click') + '<span>any underlined yellow word, such as ' + cmd('projects') + '. Projects open in their own windows.</span>' +
      c('yellow', 'Use') + '<span>the buttons along the bottom, or the RM menu on the taskbar.</span>' +
      c('yellow', 'Type') + '<span>a command and press Enter. ' + cmd('help') + ' lists them all.</span>' +
      '</div></div>';
  }
  var log = $('#log'), input = $('#in'), screen = $('#screen'), wt = $('#wt');
  var hist = [], hi = 0;
  var PS = '<span class="ps">PS C:\\Users\\rithvik&gt;</span> ';
  function scrollEnd() { screen.scrollTop = screen.scrollHeight; }
  function print(html) {
    var d = document.createElement('div'); d.className = 'out'; d.innerHTML = html;
    log.appendChild(d); scrollEnd(); return d;
  }
  function run(raw, quiet) {
    var text = String(raw).trim();
    if (!quiet) {
      var e = document.createElement('div'); e.className = 'echo'; e.innerHTML = PS + '<span class="c-bright">' + esc(text) + '</span>';
      log.appendChild(e);
    }
    if (!text) { scrollEnd(); return; }
    if (hist[hist.length - 1] !== text) hist.push(text);
    hi = hist.length;
    var key = text.toLowerCase().replace(/\s+/g, ' ');
    if (/^(open|start|cat|type) /.test(key)) key = key.replace(/^\S+ /, '').replace(/\.md$/, '');
    key = ALIAS[key] || key;
    if (key === 'clear') { log.innerHTML = ''; return; }
    if (key === 'exit') { minimise(); return; }
    var f = C[key];
    var res = f ? f() : c('red', esc(text) + ' : The term \u2018' + esc(text.split(' ')[0]) + '\u2019 is not recognised as a command.') + '\n' + 'Type ' + cmd('help') + ' to see what you can run.';
    if (res !== null) print(res);
    scrollEnd();
  }
  $('#prompt').addEventListener('submit', function (ev) { ev.preventDefault(); var v = input.value; input.value = ''; run(v); });
  input.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowUp') { ev.preventDefault(); if (hi > 0) { hi--; input.value = hist[hi]; } }
    else if (ev.key === 'ArrowDown') { ev.preventDefault(); if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } }
    else if (ev.key === 'Tab' && input.value.trim()) {
      var v = input.value.trim().toLowerCase(), m = NAMES.filter(function (n) { return n.indexOf(v) === 0; });
      if (m.length) { ev.preventDefault(); if (m.length === 1) input.value = m[0]; else print(c('muted', m.join('  '))); }
    }
    else if (ev.key === 'l' && ev.ctrlKey) { ev.preventDefault(); log.innerHTML = ''; }
  });
  // Commands clicked anywhere: chips, taskbar, links inside output.
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-cmd]');
    if (b) { restore(); run(b.getAttribute('data-cmd')); if (!touch) input.focus({ preventScroll: true }); return; }
    var o = ev.target.closest && ev.target.closest('[data-open]');
    if (o) { openWin(o.getAttribute('data-open')); }
  });
  // Clicking empty terminal space focuses the prompt, unless text is being selected.
  screen.addEventListener('mouseup', function (ev) {
    if (ev.target.closest('a, button') || String(window.getSelection())) return;
    input.focus({ preventScroll: true });
  });

  /* ---------- terminal window controls ---------- */
  var tbTerm = $('#tb-term'), deskIcon = $('#desk-term');
  var termState = 'shown'; // shown | min | closed
  function minimise() { wt.hidden = true; termState = 'min'; sync(); focusTop(); }
  function restore() {
    if (!wt.hidden) { front(wt); return; }
    wt.hidden = false; termState = 'shown'; front(wt);
    if (!log.children.length) { print(guide()); run('about', true); }
    if (!touch) input.focus({ preventScroll: true });
  }
  $('#wt-min').addEventListener('click', minimise);
  // Closing the window closes every tab, as in Windows Terminal; reopening starts one fresh tab.
  function closeTerminal() { resetTabs(); minimise(); termState = 'closed'; sync(); }
  $('#wt-close').addEventListener('click', closeTerminal);
  $('#wt-max').addEventListener('click', function () {
    var m = wt.classList.toggle('max');
    this.setAttribute('aria-label', m ? 'Restore terminal' : 'Maximise terminal');
  });
  $('.wt-bar').addEventListener('dblclick', function (ev) { if (!ev.target.closest('button') && window.innerWidth > 700) $('#wt-max').click(); });
  /* ---------- terminal tabs: each tab has its own screen and command history ---------- */
  var tabList = $('#wt-tablist'), newTabBtn = $('#new-tab'), promptForm = $('#prompt'), MAX_TABS = 4;
  var tabs = [{ el: log, hist: hist, hi: 0, top: 0 }], cur = 0;
  function saveTab() { var t = tabs[cur]; if (t) { t.hist = hist; t.hi = hi; t.top = screen.scrollTop; } }
  function applyTab(i) {
    cur = i; var t = tabs[i];
    tabs.forEach(function (x, k) { x.el.hidden = k !== i; });
    log = t.el; hist = t.hist; hi = t.hi; screen.scrollTop = t.top;
    drawTabs();
  }
  function showTab(i) { if (i === cur) return; saveTab(); applyTab(i); if (!touch) input.focus({ preventScroll: true }); }
  function drawTabs() {
    tabList.innerHTML = tabs.map(function (t, k) {
      var on = k === cur, n = tabs.length > 1 ? ' ' + (k + 1) : '';
      return '<div class="wt-tab' + (on ? ' on' : '') + '">' +
        '<button type="button" class="tab-main" role="tab" aria-selected="' + on + '" data-tab="' + k + '" aria-label="Terminal tab' + n + '">' +
        '<svg class="ic"><use href="#i-terminal"/></svg><span class="tab-l">rithvik@portfolio</span><span class="tab-s">' + (k + 1) + '</span></button>' +
        '<button type="button" class="tab-x" data-tabx="' + k + '" aria-label="Close tab' + n + '"><svg class="ic"><use href="#i-close"/></svg></button></div>';
    }).join('');
    tabList.classList.toggle('many', tabs.length > 1);
    var full = tabs.length >= MAX_TABS;
    newTabBtn.disabled = full;
    newTabBtn.setAttribute('aria-label', full ? 'New tab (' + MAX_TABS + ' tabs is the most)' : 'New tab');
  }
  function newTab() {
    if (tabs.length >= MAX_TABS) return;
    var el = document.createElement('div');
    el.className = 'log'; el.setAttribute('role', 'log'); el.setAttribute('aria-live', 'polite');
    screen.insertBefore(el, promptForm);
    saveTab(); tabs.push({ el: el, hist: [], hi: 0, top: 0 }); applyTab(tabs.length - 1);
    print(guide());
    if (!touch) input.focus({ preventScroll: true });
  }
  function closeTab(k) {
    if (tabs.length === 1) { closeTerminal(); return; }
    saveTab();
    tabs.splice(k, 1)[0].el.remove();
    applyTab(k === cur ? Math.min(k, tabs.length - 1) : k < cur ? cur - 1 : cur);
    if (!touch) input.focus({ preventScroll: true });
  }
  function resetTabs() {
    saveTab();
    tabs.slice(1).forEach(function (t) { t.el.remove(); });
    tabs = [tabs[0]]; tabs[0].el.innerHTML = ''; tabs[0].hist = []; tabs[0].hi = 0; tabs[0].top = 0;
    applyTab(0);
  }
  tabList.addEventListener('click', function (ev) {
    var x = ev.target.closest('[data-tabx]'); if (x) { closeTab(+x.getAttribute('data-tabx')); return; }
    var t = ev.target.closest('[data-tab]'); if (t) showTab(+t.getAttribute('data-tab'));
  });
  // Middle-click closes a tab, as in a browser or Windows Terminal.
  tabList.addEventListener('auxclick', function (ev) {
    var t = ev.target.closest('[data-tab], [data-tabx]'); if (!t || ev.button !== 1) return;
    ev.preventDefault(); closeTab(+(t.getAttribute('data-tab') || t.getAttribute('data-tabx')));
  });
  newTabBtn.addEventListener('click', newTab);
  drawTabs();
  $('#tab-menu').addEventListener('click', function () { run('help'); });
  tbTerm.addEventListener('click', function () {
    if (wt.hidden) restore();
    else if (activeId() === 'term') minimise();
    else front(wt);
  });
  deskIcon.addEventListener('click', restore);
  $('#dh-term').addEventListener('click', restore);
  wt.addEventListener('pointerdown', function () { if (activeId() !== 'term') front(wt); });

  /* ---------- clock ---------- */
  function tick() {
    var d = new Date();
    $('#clk-t').textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    $('#clk-d').textContent = d.toLocaleDateString();
    // Date on the desktop centrepiece, shown when the terminal is minimised.
    $('#dh-d').textContent = d.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
  }
  tick(); setInterval(tick, 20000);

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
  function redrawIfResized() { if (chart.clientWidth && chart.clientWidth !== lastW) { lastW = chart.clientWidth; draw(false); } }
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(redrawIfResized, 150); });

  /* ---------- window manager: project windows, stacking order, taskbar buttons ---------- */
  var WINS = Object.create(null), BY = Object.create(null);
  ALL.forEach(function (p) { WINS[p.id] = $('#win-' + p.id); BY[p.id] = p; });
  var zTop = 20, tbWins = $('#tb-wins');
  function phone() { return window.innerWidth <= 700; }
  function openIds() { return Object.keys(WINS).filter(function (k) { return WINS[k].open; }); }
  function shown(k) { return WINS[k].open && !WINS[k].classList.contains('min'); }
  // The active window is the visible one on top: a project window id, 'term', or null.
  function activeId() {
    var best = null, bz = -1;
    Object.keys(WINS).forEach(function (k) { var z = +WINS[k].style.zIndex || 0; if (shown(k) && z > bz) { bz = z; best = k; } });
    if (!wt.hidden && (+wt.style.zIndex || 0) > bz) return 'term';
    return best;
  }
  function front(el) { if (+el.style.zIndex !== zTop) el.style.zIndex = ++zTop; sync(); }
  function sync() {
    var act = activeId();
    var want = act && act !== 'term' ? '#' + act : '';
    if (location.hash !== want && !(want === '' && !location.hash)) history.replaceState(null, '', want || location.pathname + location.search);
    Object.keys(WINS).forEach(function (k) { WINS[k].classList.toggle('inactive', k !== act); });
    wt.classList.toggle('inactive', act !== 'term');
    tbTerm.classList.toggle('on', act === 'term');
    tbTerm.classList.toggle('open', termState === 'min' || (termState === 'shown' && act !== 'term'));
    tbTerm.setAttribute('aria-pressed', String(act === 'term'));
    tbWins.innerHTML = openIds().map(function (k) {
      var on = k === act;
      return '<button type="button" class="tb tbw' + (on ? ' on' : ' open') + '" data-win="' + k + '" data-tip="' + esc(BY[k].repo) + '" aria-pressed="' + on + '">' +
        '<svg class="ic"><use href="#i-' + (k === 'slam' ? 'star' : 'folder') + '"/></svg><span class="tbw-l">' + esc(BY[k].name) + '</span></button>';
    }).join('');
  }
  // Move focus to whatever is now on top.
  function focusTop() {
    var act = activeId();
    if (act === 'term') { if (!touch) input.focus({ preventScroll: true }); }
    else if (act) $('.win-body', WINS[act]).focus({ preventScroll: true });
  }
  function openWin(id) {
    var d = WINS[id]; if (!d) return;
    closeStart();
    if (phone()) openIds().forEach(function (k) { if (k !== id) WINS[k].close(); });
    if (d.open) { d.classList.remove('min'); front(d); focusTop(); return; }
    d.classList.remove('max', 'min');
    var n = openIds().length % 5; // cascade new windows so they don't cover each other exactly
    d.style.translate = phone() || !n ? '' : (n * 28) + 'px ' + (n * 28) + 'px';
    d.show(); front(d);
    var wb = $('.win-body', d); wb.scrollTop = 0; wb.focus({ preventScroll: true });
    if (id === 'ev') { lastW = chart.clientWidth; draw(!reduce); }
  }
  tbWins.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-win]'); if (!b) return;
    var k = b.getAttribute('data-win'), d = WINS[k];
    if (activeId() === k) { d.classList.add('min'); sync(); focusTop(); }
    else { d.classList.remove('min'); front(d); focusTop(); }
  });
  Object.keys(WINS).forEach(function (id) {
    var d = WINS[id];
    d.addEventListener('close', function () { d.classList.remove('min'); sync(); focusTop(); });
    d.addEventListener('pointerdown', function () { if (activeId() !== id) front(d); });
    d.addEventListener('focusin', function () { if (activeId() !== id) front(d); });
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    $('[data-min]', d).addEventListener('click', function () { d.classList.add('min'); sync(); focusTop(); });
    var maxBtn = $('[data-max]', d);
    function toggleMax() {
      var m = d.classList.toggle('max');
      maxBtn.setAttribute('aria-label', m ? 'Restore' : 'Maximise');
      if (id === 'ev') setTimeout(redrawIfResized, 30);
    }
    maxBtn.addEventListener('click', toggleMax);
    // Drag a window by its title bar, as on a desktop.
    var bar = $('.win-bar', d), sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
    bar.addEventListener('dblclick', function (ev) { if (!ev.target.closest('button') && !phone()) toggleMax(); });
    bar.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 || ev.target.closest('button') || d.classList.contains('max') || phone()) return;
      var t = (d.style.translate || '0px 0px').split(' ');
      ox = parseFloat(t[0]) || 0; oy = parseFloat(t[1]) || 0; sx = ev.clientX; sy = ev.clientY; dragging = true;
      bar.setPointerCapture(ev.pointerId);
    });
    bar.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      var cur = parseFloat((d.style.translate || '0px 0px').split(' ')[1]) || 0;
      var baseTop = d.getBoundingClientRect().top - cur; // where the window sits with no drag
      var nx = ox + ev.clientX - sx, ny = Math.max(oy + ev.clientY - sy, -baseTop);
      d.style.translate = nx + 'px ' + ny + 'px';
    });
    bar.addEventListener('pointerup', function () { dragging = false; });
    bar.addEventListener('pointercancel', function () { dragging = false; });
  });
  // Read the link's #id now: bringing the terminal to the front at start-up rewrites the address bar.
  var startHash = location.hash.slice(1);
  function fromHash() { var h = location.hash.slice(1); if (WINS[h]) openWin(h); }
  window.addEventListener('hashchange', fromHash);

  /* ---------- Start menu ---------- */
  var start = $('#start'), startBtn = $('#start-btn'), stQ = $('#st-q'), stGrid = $('#st-grid'), stEmpty = $('#st-empty');
  var PINS = ALL.map(function (p) { return { label: p.name, tip: p.repo, icon: p.id === 'slam' ? 'star' : 'folder', open: p.id, keys: p.id + ' ' + p.repo + ' ' + p.title }; }).concat([
    { label: 'Terminal', icon: 'terminal', term: true, keys: 'terminal shell commands' },
    { label: 'Résumé', icon: 'pdf', href: RESUME, keys: 'resume cv pdf' },
    { label: 'Contact', icon: 'person', cmd: 'contact', keys: 'contact email linkedin github' },
    { label: 'Skills', icon: 'code', cmd: 'skills', keys: 'skills languages networking tools' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/Rithvikmukka', keys: 'github code' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/Rithvik-Mukka', keys: 'linkedin' },
    { label: 'Study notes', icon: 'notes', href: 'https://rithvikmukka.github.io/interview-hub/', keys: 'study notes interview hub' }
  ]);
  stGrid.innerHTML = PINS.map(function (it, i) {
    var inner = '<svg class="ic"><use href="#i-' + it.icon + '"/></svg><span>' + esc(it.label) + '</span>';
    return it.href ? '<a class="st-app" data-i="' + i + '" href="' + it.href + '" target="_blank" rel="noopener" title="' + esc(it.label) + '">' + inner + '</a>'
      : '<button type="button" class="st-app" data-i="' + i + '" title="' + esc(it.tip || it.label) + '"' +
        (it.open ? ' data-open="' + it.open + '"' : it.cmd ? ' data-cmd="' + it.cmd + '"' : ' data-term') + '>' + inner + '</button>';
  }).join('');
  function openStart() {
    start.hidden = false; startBtn.setAttribute('aria-expanded', 'true'); startBtn.classList.add('on');
    stQ.value = ''; filterStart();
    if (!touch) stQ.focus({ preventScroll: true });
  }
  function closeStart() {
    if (start.hidden) return;
    start.hidden = true; startBtn.setAttribute('aria-expanded', 'false'); startBtn.classList.remove('on');
  }
  function filterStart() {
    var q = stQ.value.trim().toLowerCase(), any = false;
    $$('.st-app', stGrid).forEach(function (el) {
      var it = PINS[+el.getAttribute('data-i')];
      var hit = !q || (it.label + ' ' + it.keys).toLowerCase().indexOf(q) >= 0;
      el.hidden = !hit; any = any || hit;
    });
    $('.st-feature', start).hidden = !!q && 'slamlab final-year project robots slam'.indexOf(q) < 0;
    stEmpty.hidden = any;
  }
  startBtn.addEventListener('click', function () { start.hidden ? openStart() : closeStart(); });
  stQ.addEventListener('input', filterStart);
  stQ.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    ev.preventDefault();
    var first = $$('.st-app', stGrid).filter(function (el) { return !el.hidden; })[0];
    if (first && stQ.value.trim()) { first.click(); return; }
    if (stQ.value.trim()) { var v = stQ.value; closeStart(); restore(); run(v); }
  });
  start.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-term]'); if (t) { closeStart(); restore(); return; }
    if (ev.target.closest('a, [data-cmd], [data-open]')) closeStart();
  });
  document.addEventListener('pointerdown', function (ev) {
    if (!start.hidden && !start.contains(ev.target) && !startBtn.contains(ev.target)) closeStart();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (!start.hidden) { closeStart(); startBtn.focus(); return; }
    var act = activeId();
    if (act && act !== 'term') { ev.preventDefault(); WINS[act].close(); }
  });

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
        'GPS says the phone is moving at 25 km/h, but its motion sensor says it hasn’t moved. That’s the fake-GPS signature, so the claim is denied here.',
        'Not reached.', 'Not reached. The model never sees this claim.', 'Nothing is paid.']
    }
  };
  function showClaim(k, animate) {
    var cl = GC[k];
    steps.forEach(function (li, i) {
      li.className = cl.st[i] + (animate ? ' lit' : '');
      li.style.setProperty('--at', (i * 220) + 'ms');
      li.querySelector('span').textContent = cl.tx[i];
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

  /* ---------- LeetCode counts (data/leetcode.json is refreshed daily by a GitHub Action) ---------- */
  if (window.fetch) {
    fetch('data/leetcode.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      function n(v) { v = Number(v); return isFinite(v) && v >= 0 ? Math.floor(v) : null; }
      if (d && n(d.solved) !== null) LC = { solved: n(d.solved), easy: n(d.easy) || 0, medium: n(d.medium) || 0, hard: n(d.hard) || 0 };
    }).catch(function () {});
  }

  /* ---------- start: type "about" once, then hand over ---------- */
  function boot() {
    front(wt);
    print(guide());
    var word = 'about', i = 0;
    if (reduce) { run(word); return done(); }
    (function type() {
      if (i <= word.length) { input.value = word.slice(0, i++); setTimeout(type, i === 1 ? 350 : 70); return; }
      input.value = ''; run(word); done();
    })();
    // On short screens the first answer is taller than the terminal: show it from the top, name first.
    function done() { screen.scrollTop = 0; if (!touch) input.focus({ preventScroll: true }); if (WINS[startHash]) openWin(startHash); }
  }
  boot();
})();
