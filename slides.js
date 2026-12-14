/* Slide viewer: window.SLIDES = {title, kicker, accent, slides:[{k,t,b:[],n:''}]} */
(function () {
  var D = window.SLIDES; if (!D) { document.body.innerHTML = '<p style="font-family:Arial;padding:40px">Brak slajdów.</p>'; return; }
  var S = D.slides || [], i = 0, notes = false;
  document.title = D.title + ' — prezentacja';
  document.getElementById('deckTitle').textContent = D.title;
  document.getElementById('deckKicker').textContent = D.kicker || '';
  document.getElementById('total').textContent = S.length;

  function render() {
    var s = S[i];
    var cls = 'slide' + (s.big ? ' big' : '') + (s.dark ? ' dark' : '');
    var body = '';
    if (s.b && s.b.length) body += '<ul class="pts">' + s.b.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>';
    if (s.p) body += '<p class="sbody">' + s.p + '</p>';
    if (s.grid) body += '<div class="sgrid">' + s.grid.map(function (g) { return '<div class="scard"><b>' + g[0] + '</b><span>' + g[1] + '</span></div>'; }).join('') + '</div>';
    if (s.quote) body += '<div class="squote">' + s.quote + '</div>';
    var html = '<div class="' + cls + '">' +
      (s.k ? '<div class="skicker">' + s.k + '</div>' : '') +
      '<h2>' + s.t + '</h2>' + body +
      '<div class="snum">' + (i + 1) + ' / ' + S.length + '</div>' +
      (s.src ? '<div class="ssrc">' + s.src + '</div>' : '') + '</div>';
    document.getElementById('stage').innerHTML = html;
    document.getElementById('notes').textContent = s.n || '';
    document.getElementById('now').textContent = i + 1;
    document.getElementById('bar').style.width = ((i + 1) / S.length * 100) + '%';
    location.hash = 's' + (i + 1);
  }
  function go(n) { i = Math.max(0, Math.min(S.length - 1, n)); render(); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(i - 1); }
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(S.length - 1);
    if (e.key === 'n' || e.key === 'N') { notes = !notes; document.body.classList.toggle('show-notes', notes); }
    if (e.key === 'f' || e.key === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); }
    if (e.key === 'p' || e.key === 'P') window.print();
  });
  document.getElementById('next').addEventListener('click', function () { go(i + 1); });
  document.getElementById('prev').addEventListener('click', function () { go(i - 1); });
  var h = (location.hash || '').replace('#s', '');
  if (h && !isNaN(parseInt(h, 10))) i = Math.min(S.length - 1, Math.max(0, parseInt(h, 10) - 1));
  render();
})();
