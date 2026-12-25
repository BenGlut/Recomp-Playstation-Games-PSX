(function () {
  var d = document, root = d.documentElement, store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } }
  };
  // light or dark
  var b = d.querySelector('.theme');
  b.hidden = false;
  b.addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
  });
  // offer the visitor's language, once; never redirect
  var offer = d.querySelector('.offer'), here = offer.dataset.lang;
  if (!store.get('lang')) {
    var want = (navigator.languages || [navigator.language]).map(function (l) { return l.toLowerCase().split('-')[0]; });
    if (want.indexOf(here) < 0) {
      want.some(function (l) {
        var p = offer.querySelector('[data-for="' + l + '"]');
        if (p) { p.hidden = false; offer.hidden = false; }
        return p;
      });
    }
    offer.querySelectorAll('button').forEach(function (x) {
      x.addEventListener('click', function () { store.set('lang', here); offer.hidden = true; });
    });
  }
  d.querySelectorAll('.langs a').forEach(function (a) {
    a.addEventListener('click', function () { store.set('lang', a.hreflang); });
  });
  // mark the visitor's system
  var ua = navigator.userAgent, os = /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) ? 'macos' : /Linux/.test(ua) && !/Android/.test(ua) ? 'linux' : '';
  if (os) d.querySelectorAll('[data-os="' + os + '"]').forEach(function (a) { a.classList.add('mine'); });
  // copy a command
  if (navigator.clipboard) d.querySelectorAll('.cmd button').forEach(function (x) {
    var label = x.textContent;
    x.hidden = false;
    x.addEventListener('click', function () {
      navigator.clipboard.writeText(x.parentNode.querySelector('code').textContent + (/quarantine$/.test(x.parentNode.textContent.trim().replace(label, '').trim()) ? ' ' : '')).then(function () {
        x.textContent = x.dataset.done;
        setTimeout(function () { x.textContent = label; }, 1600);
      });
    });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') d.querySelectorAll('.langs[open]').forEach(function (x) { x.open = false; x.firstElementChild.focus(); });
  });
})();
