/* Slide viewer: window.SLIDES = {title, kicker, accent, slides:[{k,t,b:[],n:''}]} */
(function () {
  var D = window.SLIDES; if (!D) { document.body.innerHTML = '<p style="font-family:Arial;padding:40px">Brak slajdów.</p>'; return; }
  var S = D.slides || [], i = 0, notes = false;
  document.title = D.title;
  document.getElementById('deckTitle').textContent = D.title;
  document.getElementById('deckKicker').textContent = D.kicker || '';
  document.getElementById('total').textContent = S.length;

  function render() {
    var s = S[i];
    var cls = 'slide' + (s.big ? ' big' : '') + (s.dark ? ' dark' : '') + (s.img ? ' cover' : '') + (s.fig ? ' fig' : '');
    var body = '';
    if (s.b && s.b.length) body += '<ul class="pts">' + s.b.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>';
    if (s.p) body += '<p class="sbody">' + s.p + '</p>';
    if (s.grid) body += '<div class="sgrid">' + s.grid.map(function (g) { return '<div class="scard"><b>' + g[0] + '</b><span>' + g[1] + '</span></div>'; }).join('') + '</div>';
    if (s.quote) body += '<div class="squote">' + s.quote + '</div>';
    var head = (s.k ? '<div class="skicker">' + s.k + '</div>' : '') + '<h2>' + s.t + '</h2>';
    if (s.fig) {
      body = '<div class="cols"><div class="coltext">' + body + '</div>' +
        '<figure class="figure"><img src="' + s.fig + '" alt="' + (s.cap || s.t).replace(/"/g, '') + '" loading="lazy">' +
        (s.cap ? '<figcaption>' + s.cap + '</figcaption>' : '') + '</figure></div>';
    }
    var html = '<div class="' + cls + '"' + (s.img ? ' style="background-image:url(\'' + s.img + '\')"' : '') + '>' +
      head + body +
      '<div class="snum">' + (i + 1) + ' / ' + S.length + '</div>' +
      (s.src ? '<div class="ssrc">' + s.src + '</div>' : '') + '</div>';
    document.getElementById('stage').innerHTML = html;
    document.getElementById('notes').textContent = s.n || '';
    document.getElementById('now').textContent = i + 1;
    document.getElementById('bar').style.width = ((i + 1) / S.length * 100) + '%';
    location.hash = 's' + (i + 1);
  }
  function go(n) { i = Math.max(0, Math.min(S.length - 1, n)); render(); try { localStorage.setItem('deck:' + D.title, i); } catch (e) {} }
  function buildOutline() {
    var box = document.getElementById('olist');
    if (!box) return;
    box.innerHTML = S.map(function (s, k) {
      return '<button class="oitem' + (k === i ? ' cur' : '') + '" data-k="' + k + '"><b>' + (k + 1) + '</b><span>' + s.t + '</span></button>';
    }).join('');
    box.querySelectorAll('.oitem').forEach(function (el) {
      el.addEventListener('click', function () { go(parseInt(el.dataset.k, 10)); document.body.classList.remove('show-outline'); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(i - 1); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(S.length - 1);
    if (e.key === 'n' || e.key === 'N') { notes = !notes; document.body.classList.toggle('show-notes', notes); }
    if (e.key === 'f' || e.key === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); }
    if (e.key === 'p' || e.key === 'P') window.print();
    if (e.key === 'o' || e.key === 'O') { var on = document.body.classList.toggle('show-outline'); if (on) buildOutline(); }
    if (e.key === 'Escape') document.body.classList.remove('show-outline');
  });
  document.getElementById('next').addEventListener('click', function () { go(i + 1); });
  document.getElementById('prev').addEventListener('click', function () { go(i - 1); });
  var h = (location.hash || '').replace('#s', '');
  if (h && !isNaN(parseInt(h, 10))) i = Math.min(S.length - 1, Math.max(0, parseInt(h, 10) - 1));
  else { try { var saved = parseInt(localStorage.getItem('deck:' + D.title), 10); if (!isNaN(saved)) i = Math.min(S.length - 1, Math.max(0, saved)); } catch (e) {} }
  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace('#s', ''), n = parseInt(h, 10);
    if (!isNaN(n) && n - 1 !== i) go(n - 1);
  });
  var tx = 0, ty = 0;
  document.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? i + 1 : i - 1);
  }, { passive: true });
  var cl = document.getElementById('olClose');
  if (cl) cl.addEventListener('click', function () { document.body.classList.remove('show-outline'); });
  render();
})();
