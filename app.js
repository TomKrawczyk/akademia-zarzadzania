/* Shared engine v2: window.ACADEMY (+ opcjonalne rozszerzenia z tresc2.js) */
(function () {
  function slugName() {
    var parts = location.pathname.split('/').filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : '';
    if (last.indexOf('.') > -1) last = parts.length > 1 ? parts[parts.length - 2] : '';
    return last || 'akademia';
  }
  var A = window.ACADEMY;
  if (!A) { document.getElementById('content').innerHTML = '<p>Brak treści.</p>'; return; }

  var flat = [];
  A.parts.forEach(function (p) { p.modules.forEach(function (m) { m._part = p.name; flat.push(m); }); });
  var total = flat.length;
  var storeKey = 'akademia:' + A.id + ':visited';
  var visited = {};
  try { visited = JSON.parse(localStorage.getItem(storeKey) || '{}'); } catch (e) { visited = {}; }

  /* ---------- mini-markup ---------- */
  function inline(s) { return s; }
  function mdInline(t) { return String(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function parseMd(src) {
    var lines = String(src).replace(/\r/g, '').split('\n');
    var out = [], para = [], list = null, tbl = null;
    function fp() { if (para.length) { out.push('<p>' + para.join(' ') + '</p>'); para = []; } }
    function fl() { if (list) { out.push('<' + list.tag + '>' + list.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</' + list.tag + '>'); list = null; } }
    function ft() {
      if (tbl) {
        out.push('<div class="tbl-wrap"><table class="tbl"><thead><tr>' + tbl.head.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
          tbl.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
        tbl = null;
      }
    }
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].trim();
      if (!t) { fp(); fl(); ft(); continue; }
      if (t.slice(0, 2) === '##') { fp(); fl(); ft(); out.push('<h3>' + t.slice(2).trim() + '</h3>'); continue; }
      if (t.slice(0, 2) === '||') { fp(); fl(); ft(); out.push('<h4 class="mini-h">' + t.slice(2).trim() + '</h4>'); continue; }
      if (t.charAt(0) === '|') {
        fp(); fl();
        var cells = t.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
        if (!tbl) { tbl = { head: cells, rows: [] }; } else { tbl.rows.push(cells); }
        continue;
      }
      if (tbl) ft();
      if (t.slice(0, 2) === '- ') { fp(); if (!list || list.tag !== 'ul') { fl(); list = { tag: 'ul', items: [] }; } list.items.push(t.slice(2)); continue; }
      if (/^\d+\.\s/.test(t)) { fp(); if (!list || list.tag !== 'ol') { fl(); list = { tag: 'ol', items: [] }; } list.items.push(t.replace(/^\d+\.\s/, '')); continue; }
      fl();
      if (t.charAt(0) === '>') { fp(); out.push('<div class="quote">' + t.slice(1).trim() + '</div>'); continue; }
      if (t.slice(0, 2) === '>>') { fp(); out.push('<div class="quote gold">' + t.slice(2).trim() + '</div>'); continue; }
      if (t.charAt(0) === '!') { fp(); out.push('<div class="warn">' + t.slice(1).trim() + '</div>'); continue; }
      if (t.charAt(0) === '~') { fp(); out.push('<div class="psy">' + t.slice(1).trim() + '</div>'); continue; }
      para.push(t);
    }
    fp(); fl(); ft();
    return mdInline(out.join(''));
  }
  function htmlToText(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent || ''; }
  function moduleHtml(m) { return (m.blocks || []).map(block).join('') + (m.md ? parseMd(m.md) : ''); }
  var _measure = document.createElement('div');
  function wordsOf(m) {
    _measure.innerHTML = '<h2>' + (m.title || '') + '</h2><p>' + (m.lede || '') + '</p>' + moduleHtml(m) +
      (m.key ? '<ul><li>' + m.key.join('</li><li>') + '</li></ul>' : '') + (m.quiz ? '<p>' + m.quiz.q + ' ' + (m.quiz.why || '') + '</p>' : '');
    var t = (_measure.textContent || '').replace(/\s+/g, ' ').trim();
    return t ? t.split(' ').length : 0;
  }
  var totalWords = flat.reduce(function (a, m) { return a + wordsOf(m); }, 0);
  var deckWords = 0;
  if (window.SLIDES && window.SLIDES.slides) {
    deckWords = window.SLIDES.slides.reduce(function (a, s) {
      var t = ((s.t || '') + ' ' + (s.p || '') + ' ' + (s.b || []).join(' ') + ' ' + (s.quote || '') + ' ' + (s.n || '') + ' ' + (s.grid || []).map(function (g) { return g.join(' '); }).join(' ')).replace(/<[^>]+>/g, ' ');
      return a + t.split(/\s+/).filter(function (x) { return x.length > 1; }).length;
    }, 0);
  }
  var deckMin = (window.SLIDES && window.SLIDES.slides) ? Math.round(window.SLIDES.slides.length * 1.2) : 0;
  var totalMin = Math.round(totalWords / 150);

  /* ---------- renderers ---------- */
  function ul(arr) { return '<ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ol(arr) { return '<ol>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; }
  function block(b) {
    switch (b.t) {
      case 'p': return '<p>' + b.v + '</p>';
      case 'h': return '<h3>' + b.v + '</h3>';
      case 'h4': return '<h4 class="mini-h">' + b.v + '</h4>';
      case 'ul': return ul(b.v);
      case 'ol': return ol(b.v);
      case 'quote': return '<div class="quote">' + b.v + '</div>';
      case 'psy': return '<div class="psy">' + b.v + '</div>';
      case 'warn': return '<div class="warn">' + b.v + '</div>';
      case 'card': return '<div class="card">' + b.v + '</div>';
      case 'md': return parseMd(b.v);
      case 'img': return '<figure class="mfig"><img src="' + b.src + '" alt="' + (b.alt || '') + '" loading="lazy">' + (b.cap ? '<figcaption>' + b.cap + '</figcaption>' : '') + '</figure>';
      case 'tbl': return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + b.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'tiles': return '<div class="tiles">' + b.items.map(function (i) { return '<div class="tile"><div class="big">' + i.big + '</div><div class="lbl">' + i.lbl + '</div></div>'; }).join('') + '</div>';
      case 'scene': return '<div class="scene"><div class="scene-title">' + (b.title || 'Scenka') + '</div>' + b.lines.map(function (l) { return '<div class="bubble ' + (l.cls || 'k') + '"><span class="who">' + (l.who || '') + '</span>' + l.text + '</div>'; }).join('') + (b.note ? '<div class="note">' + b.note + '</div>' : '') + '</div>';
      case 'acc': return b.items.map(function (i) { return '<div class="acc"><div class="acc-h">' + i.h + '<span class="ico">+</span></div><div class="acc-b">' + i.v + '</div></div>'; }).join('');
      default: return '';
    }
  }

  document.title = A.title;
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', A.subtitle || A.title);
  document.getElementById('logoTitle').textContent = A.title;
  document.getElementById('logoSub').textContent = A.kicker || 'szkolenie interaktywne';
  document.getElementById('logoIcon').textContent = A.icon || '◆';

  function renderNav() {
    var html = '<a href="#start" data-k="start"><span class="num">◆</span><span>Wprowadzenie</span></a>';
    html += '<a href="prezentacja.html" class="nav-deck"><span class="num">▶</span><span>Prezentacja (slajdy)</span></a>';
    A.parts.forEach(function (p) {
      html += '<div class="nav-part">' + p.name + '</div>';
      p.modules.forEach(function (m) {
        var k = 'm' + m.n;
        html += '<a href="#' + k + '" data-k="' + k + '" class="' + (visited[k] ? 'done' : '') + '"><span class="num">' + m.n + '</span><span>' + m.title + '</span></a>';
      });
    });
    document.getElementById('nav').innerHTML = html;
  }

  function renderHero() {
    var chips = (A.chips || []).map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('');
    var stats = (A.stats || []).slice();
    stats.unshift({ b: (totalMin + deckMin) + ' min', l: 'materiału razem (moduły + prezentacja)' });
    stats.splice(1, 0, { b: totalMin + ' min', l: 'moduły' });
    if (deckMin) stats.splice(2, 0, { b: deckMin + ' min', l: 'prezentacja' });
    var statHtml = stats.map(function (s) { return '<div class="stat"><b>' + s.b + '</b><span>' + s.l + '</span></div>'; }).join('');
    var grid = flat.map(function (m) {
      return '<a class="mcard" href="#m' + m.n + '"><div class="n">MODUŁ ' + m.n + ' · ' + Math.max(2, Math.round(wordsOf(m) / 150)) + ' min</div><h4>' + m.title + '</h4><p>' + (m.lede || '') + '</p></a>';
    }).join('');
    return '<div class="hero"><span class="kicker">' + (A.kicker || 'Akademia') + '</span><h1>' + A.title + '</h1><p>' + A.subtitle + '</p>' +
      (chips ? '<div class="chips">' + chips + '</div>' : '') +
      '<div class="chips" style="margin-top:10px"><a class="chip chip-deck" href="prezentacja.html">▶ Otwórz prezentację (' + (A.deckCount || '') + ' slajdów)</a></div>' +
      '<div class="chips" style="margin-top:10px"><span class="chip chip-lab">E-book:</span>' +
      '<a class="chip chip-dl" href="dist/' + slugName() + '.pdf" download>Pobierz PDF</a>' +
      '<a class="chip chip-dl" href="dist/' + slugName() + '.epub" download>Pobierz EPUB</a></div>' +
      '<div class="chips" style="margin-top:10px"><a class="chip chip-pod" id="podChip" href="podcast.html">🎧 Wersja audio (lektor AI)</a></div>' +
      '<a class="coverbanner" href="prezentacja.html" aria-label="Otwórz prezentację"><img src="img/cover.png" alt="Okładka prezentacji: ' + A.title + '" loading="lazy"><span class="cb-label">Prezentacja · ' + (A.deckCount || '') + ' slajdów</span></a>' +
      (statHtml ? '<div class="stat-row">' + statHtml + '</div>' : '') + '</div>' +
      (A.intro ? '<div class="module">' + A.intro.map(block).join('') + '</div>' : '') +
      '<h2 style="font-family:Playfair Display,Georgia,serif;font-size:22px;color:#0A0F24;margin:30px 0 4px">Program szkolenia</h2>' +
      '<div class="grid">' + grid + '</div>';
  }

  function renderModule(idx) {
    var m = flat[idx];
    var body = (m.blocks || []).map(block).join('') + (m.md ? parseMd(m.md) : '');
    var key = m.key && m.key.length ? '<div class="key"><h4>Zapamiętaj</h4><ul>' + m.key.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' : '';
    var quiz = '';
    if (m.quiz) {
      quiz = '<div class="quiz" data-answer="' + m.quiz.a + '"><div class="q"><span>Sprawdź się</span>' + m.quiz.q + '</div>' +
        m.quiz.opts.map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + o + '</button>'; }).join('') +
        '<div class="fb">' + (m.quiz.why || '') + '</div></div>';
    }
    var prev = idx > 0 ? '<a class="btn ghost" href="#m' + flat[idx - 1].n + '">← ' + flat[idx - 1].title + '</a>' : '<a class="btn ghost" href="#start">← Wprowadzenie</a>';
    var next = idx < total - 1 ? '<a class="btn" href="#m' + flat[idx + 1].n + '">' + flat[idx + 1].title + ' →</a>' : '<a class="btn" href="#start">Zakończ i wróć do programu →</a>';
    var min = Math.max(2, Math.round(wordsOf(m) / 150));
    return '<div class="module"><span class="eyebrow">' + m._part + ' · Moduł ' + m.n + ' · ok. ' + min + ' min</span>' +
      '<h2>' + m.title + '</h2><p class="lede">' + (m.lede || '') + '</p>' + body + key + quiz +
      '<div class="pager">' + prev + next + '</div></div>';
  }

  var content = document.getElementById('content');
  function setProgress() {
    var done = Object.keys(visited).filter(function (k) { return k !== 'start'; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    document.getElementById('pmFill').style.width = pct + '%';
    document.getElementById('pbar').style.width = pct + '%';
    document.getElementById('progTxt').textContent = done + ' / ' + total + ' modułów (' + pct + '%)';
  }
  function route() {
    var h = (location.hash || '#start').replace('#', ''), idx = -1;
    if (h !== 'start') { for (var i = 0; i < flat.length; i++) { if ('m' + flat[i].n === h) { idx = i; break; } } }
    if (idx === -1) { content.innerHTML = renderHero(); if (!visited.start) { visited.start = 1; localStorage.setItem(storeKey, JSON.stringify(visited)); } }
    else { content.innerHTML = renderModule(idx); var k = 'm' + flat[idx].n; if (!visited[k]) { visited[k] = 1; localStorage.setItem(storeKey, JSON.stringify(visited)); } }
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
      a.classList.toggle('active', a.getAttribute('data-k') === h);
      if (visited[a.getAttribute('data-k')] && a.getAttribute('data-k') !== 'start') a.classList.add('done');
    });
    setProgress();
    window.scrollTo(0, 0);
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('scrim').classList.remove('on');
  }

  document.addEventListener('click', function (e) {
    var acc = e.target.closest ? e.target.closest('.acc-h') : null;
    if (acc) { acc.parentNode.classList.toggle('open'); return; }
    var opt = e.target.closest ? e.target.closest('.opt') : null;
    if (opt) {
      var box = opt.closest('.quiz'); if (box.dataset.done) return;
      var ans = parseInt(box.dataset.answer, 10), i = parseInt(opt.dataset.i, 10);
      Array.prototype.forEach.call(box.querySelectorAll('.opt'), function (b, bi) { if (bi === ans) b.classList.add('right'); if (bi === i && i !== ans) b.classList.add('wrong'); });
      box.dataset.done = '1';
      var fb = box.querySelector('.fb'); fb.classList.add('show');
      if (i !== ans) fb.innerHTML = '<b>Nie do końca.</b> ' + fb.innerHTML;
      return;
    }
    if (e.target.closest && e.target.closest('#menuBtn')) { document.getElementById('sidebar').classList.add('open'); document.getElementById('scrim').classList.add('on'); }
    if (e.target.closest && e.target.closest('#scrim')) { document.getElementById('sidebar').classList.remove('open'); document.getElementById('scrim').classList.remove('on'); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var h = (location.hash || '#start').replace('#', ''), idx = -1;
    for (var i = 0; i < flat.length; i++) { if ('m' + flat[i].n === h) { idx = i; break; } }
    if (idx === -1) return;
    if (e.key === 'ArrowRight' && idx < total - 1) location.hash = '#m' + flat[idx + 1].n;
    if (e.key === 'ArrowLeft') location.hash = idx > 0 ? '#m' + flat[idx - 1].n : '#start';
  });

  window.addEventListener('hashchange', route);
  renderNav();
  route();

  (function podChip() {
    if (location.protocol === 'file:') return;
    fetch('dist/audio/index.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (list) {
      if (!list || !list.length) return;
      var tot = list.reduce(function (a, b) { return a + (b.dur || 0); }, 0);
      window.__podLabel = '🎧 Wersja audio: ' + list.length + ' odc., ' + Math.round(tot / 60) + ' min';
      var el = document.getElementById('podChip');
      if (el) el.textContent = window.__podLabel;
    }).catch(function () {});
  })();
})();
