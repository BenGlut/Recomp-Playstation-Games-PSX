(function () {
  var d = document, root = d.documentElement, store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } }
  };
  var $ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  // dark unless the visitor chose light
  var b = d.querySelector('.theme');
  b.hidden = false;
  b.addEventListener('click', function () {
    if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
    store.set('theme', root.dataset.theme || 'dark');
  });

  // everything that moves: one switch in the header; still at first for who asked their system for less motion or less data
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection || {}).saveData;
  var saved = store.get('motion'), moving = saved ? saved === 'on' : !calm, onMove = [], m = d.querySelector('.motion'), says = m.getAttribute('aria-label');
  function setMotion() {
    root.classList.toggle('still', !moving);
    m.setAttribute('aria-label', moving ? says : m.dataset.play);
    onMove.forEach(function (f) { f(); });
  }
  m.hidden = false;
  m.addEventListener('click', function () { moving = !moving; store.set('motion', moving ? 'on' : 'off'); setMotion(); });

  // tell f when an element comes on the screen and when it leaves
  function seen(el, f, margin) {
    new IntersectionObserver(function (l) { f(l[l.length - 1].isIntersecting); }, { rootMargin: margin || '0px' }).observe(el);
  }
  // a clip plays only while it is on the screen
  function clip(v, load) {
    var on = false, held = false;
    function go() { if (on && moving && !held) { load(); var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }
    seen(v, function (x) { on = x; go(); });
    onMove.push(go);
    go.hold = function (x) { held = x; go(); };
    return go;
  }
  // tell f when the handle of a line is taken, with the mouse, a finger or the arrow keys, and when it is let go
  function grip(r, f) {
    function off() { ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { removeEventListener(n, off); }); f(false); }
    r.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { addEventListener(n, off); }); f(true);
    });
    r.addEventListener('keydown', function (e) { if (/^Arrow/.test(e.key)) f(true); });
    ['keyup', 'blur'].forEach(function (n) { r.addEventListener(n, function () { f(false); }); });
  }
  // a card of the home page says only its poster: the clip is beside it, and it is muted and looped here
  $('video.clip').forEach(function (v) {
    v.muted = v.loop = v.playsInline = true;
    clip(v, function () { if (!v.src) v.src = v.dataset.src || v.poster.replace('/img/', '/video/').replace('/poster-s.jpg', '-s.mp4'); });
  });

  // run f once for every new picture of a clip
  function frames(v, f) {
    if (v.requestVideoFrameCallback) (function next() { v.requestVideoFrameCallback(function () { f(); next(); }); })();
    else (function next() { if (!v.paused) f(); requestAnimationFrame(next); })();
  }
  // the line between two pictures: it moves by itself until somebody takes it
  function line(box, from, to) {
    var r = box.querySelector('input'), mine = false, on = false, t0 = 0, run = false;
    function put(x) { box.style.setProperty('--x', x + '%'); }
    function tick(t) {
      if (mine || !on || !moving) { run = false; return; }
      var x = (from + to) / 2 + (to - from) / 2 * Math.sin((t - t0) / 1700);
      r.value = x; put(x);
      requestAnimationFrame(tick);
    }
    function go() { if (!run && !mine && on && moving) { run = true; t0 = t0 || performance.now(); requestAnimationFrame(tick); } }
    r.hidden = false;
    box.classList.add('on');
    put(r.value);
    r.addEventListener('input', function () { mine = true; put(r.value); });
    r.addEventListener('pointerdown', function () { mine = true; });
    r.addEventListener('keydown', function (e) {
      var s = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4 }[e.key];
      if (s) { e.preventDefault(); mine = true; r.value = +r.value + s; put(r.value); }
    });
    seen(box, function (x) { on = x; go(); });
    onMove.push(go);
  }

  // the big picture: the clip, and the same picture reduced to the resolution of the console
  $('[data-stage]').forEach(function (box) {
    var v = box.querySelector('video'), cv = box.querySelector('canvas'), c = cv.getContext('2d'), low = d.createElement('canvas'), lo = low.getContext('2d'), solo = box.parentNode.dataset.src, cap = box.querySelector('.cap.b'), says = cap.textContent;
    var reel = $('.reel button'), cur = 0, small = innerWidth < 768 ? '-s.mp4' : '.mp4';
    var root = reel[0] && reel[0].closest('ul').dataset.root, src = solo || root + 'video/' + reel[0].dataset.id, picked = false;
    // reduced to the console's dots, then drawn back at the size of the clip: both sides have the same shape, so the page crops them the same way
    function dots(n) { low.width = n || 320; low.height = Math.min(180, Math.round(low.width * 9 / 16)); lo.imageSmoothingEnabled = c.imageSmoothingEnabled = false; }
    dots(cv.dataset.dots);
    function draw(x) { try { lo.drawImage(x || v, 0, 0, low.width, low.height); c.drawImage(low, 0, 0, cv.width, cv.height); } catch (e) { /* not ready */ } }
    function still(url) { var i = new Image(); i.onload = function () { if (v.paused || v.readyState < 2) draw(i); }; i.src = url; }
    function load() { if (v.dataset.now !== src) { v.dataset.now = src; v.src = src + small; } }
    var go = clip(v, load);
    still(v.poster);
    frames(v, function () { draw(); });
    line(box, innerWidth < 768 ? 22 : 48, 78);
    grip(box.querySelector('input'), go.hold);
    // the sound of the game: only after a click, as browsers ask. Its own file, longer than the clip, so that the music is not cut every eight seconds
    var bt = box.querySelector('.snd'), au, loud = false, near = false;
    function tune() {
      if (!bt) return;
      bt.hidden = !solo && 'mute' in reel[cur].dataset;
      if (!loud || !near || bt.hidden || d.hidden) { if (au) au.pause(); return; }
      var u = src.replace('video/', 'audio/') + '.m4a';
      if (!au) { au = new Audio(); au.loop = true; }
      if (au.dataset.u !== u) { au.dataset.u = u; au.src = u; }
      au.play().catch(function (e) { if (e.name !== 'AbortError' && loud) press(); });
    }
    function press() {
      var s = bt.querySelector('span'), t = s.textContent;
      loud = !loud; s.textContent = bt.dataset.off; bt.dataset.off = t; bt.classList.toggle('main', !loud);
      picked = picked || loud;     // who listens to a game stays on it
      tune();
    }
    if (bt) { bt.addEventListener('click', press); d.addEventListener('visibilitychange', tune); seen(box, function (x) { near = x; tune(); }); tune(); }
    if (solo) { v.loop = true; return; }
    // the strip of games: wider than the screen, it follows the game on show unless somebody is using it
    var strip = reel[0].closest('.reel'), prev = strip.parentNode.querySelector('.prev'), next = strip.parentNode.querySelector('.next');
    var held = 0, play = d.querySelector('.now');
    function to(left) { strip.scrollTo({ left: left, behavior: moving ? 'smooth' : 'auto' }); }
    function inView(x) {
      if (!picked && (strip.matches(':hover') || Date.now() < held)) return;
      var li = x.parentNode, pad = parseFloat(getComputedStyle(strip).paddingLeft), a = li.offsetLeft - pad, b = li.offsetLeft + li.offsetWidth + pad - strip.clientWidth;
      if (strip.scrollLeft > a) to(a); else if (strip.scrollLeft < b) to(Math.min(a, b + li.offsetWidth));
    }
    function ends() { prev.hidden = strip.scrollLeft < 8; next.hidden = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8; }
    prev.addEventListener('click', function () { to(strip.scrollLeft - strip.clientWidth * .7); });
    next.addEventListener('click', function () { to(strip.scrollLeft + strip.clientWidth * .7); });
    // a mouse can hold the strip and pull it; a finger already does so by itself. A press that did not move stays a click on a game
    strip.addEventListener('dragstart', function (e) { e.preventDefault(); });
    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button) return;
      var x0 = e.clientX, left = strip.scrollLeft, x = x0, at = e.timeStamp, speed = 0, pulled = false;
      function move(m) {
        if (!pulled && Math.abs(m.clientX - x0) < 6) return;
        if (!pulled) { pulled = true; strip.scrollTo({ left: left, behavior: 'instant' }); strip.classList.add('pull'); }
        speed = .6 * (m.clientX - x) / Math.max(m.timeStamp - at, 1) + .4 * speed; x = m.clientX; at = m.timeStamp;
        strip.scrollLeft = left + x0 - x;
      }
      function up(u) {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        if (!pulled) return;
        strip.classList.remove('pull'); held = Date.now() + 20000;
        if (moving && u.timeStamp - at < 60 && Math.abs(speed) > .2) to(strip.scrollLeft - Math.max(-1, Math.min(1, speed)) * 260);
        function stop(c) { c.stopPropagation(); c.preventDefault(); }
        addEventListener('click', stop, true); setTimeout(function () { removeEventListener('click', stop, true); }, 0);
      }
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    strip.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
    function show(n) {
      reel[cur].removeAttribute('aria-current'); reel[cur].parentNode.style.setProperty('--p', 0);
      cur = n; var x = reel[n];
      x.setAttribute('aria-current', 'true');
      dots(x.dataset.dots); cap.textContent = x.dataset.cap || says;
      src = root + 'video/' + x.dataset.id; v.poster = root + 'img/' + x.dataset.id + '/poster.jpg'; var name = x.parentNode.querySelector('b').textContent; v.setAttribute('aria-label', name); play.href = x.nextSibling.href + '#play'; play.querySelector('small').textContent = name;
      box.closest('.hero').className = 'hero g-' + x.dataset.id; box.classList.toggle('flat', 'flat' in x.dataset);
      if (!moving) { v.removeAttribute('src'); delete v.dataset.now; v.load(); }
      still(v.poster); go(); inView(x); tune();
    }
    reel.forEach(function (x, n) { x.addEventListener('click', function () { picked = true; show(n); }); });
    v.addEventListener('ended', function () { if (picked) { v.currentTime = 0; go(); } else show((cur + 1) % reel.length); });
    (function bar() { if (v.duration && !v.paused) reel[cur].parentNode.style.setProperty('--p', v.currentTime / v.duration); requestAnimationFrame(bar); })();
  });

  // console or original textures on the left, HD on the right: both halves come from one picture of one slow clip, so they are always at the same
  // instant, at the speed of the game or slowly. It stops while somebody holds the line; magnified, the picture grows around the point under the pointer
  $('[data-compare]').forEach(function (box) {
    var cv = $('canvas', box), c = cv.map(function (x) { return x.getContext('2d'); }), v = d.createElement('video'), bar = box.parentNode.querySelector('.cbar');
    var low = d.createElement('canvas'), lo = low.getContext('2d'), r = box.querySelector('input'), pp = bar.querySelector('.pp'), cap = box.querySelector('.cap.a');
    var zoom = 1, y = 50, con = true, play = moving, on = false, held = false, slow = bar.querySelector('.slow'), slowly = false;
    var lines = +box.dataset.lines, dots = Math.round(lines * 16 / 9);   // of the console's 240 lines, how many this part of the picture covers
    v.muted = v.playsInline = true; v.preload = 'none';
    v.addEventListener('ended', function () { if (box.dispatchEvent(new Event('done', { cancelable: true }))) { v.currentTime = 0; go(); } });
    function draw() {
      var w = v.videoWidth, h = v.videoHeight / 2, sw = w / zoom, sh = h / zoom, x = (w - sw) * r.value / 100, t = (h - sh) * y / 100;
      if (!w || v.readyState < 2) return;
      cv.forEach(function (e) { if (e.width !== w) { e.width = w; e.height = h; } });
      c[0].drawImage(v, x, h + t, sw, sh, 0, 0, w, h);
      if (con) {
        if (low.height !== lines || low.width !== dots) { low.width = dots; low.height = lines; }
        lo.imageSmoothingEnabled = c[1].imageSmoothingEnabled = false;
        lo.drawImage(v, 0, 0, w, h, 0, 0, dots, lines);
        c[1].drawImage(low, x * dots / w, t * lines / h, dots / zoom, lines / zoom, 0, 0, w, h);
      } else { c[1].imageSmoothingEnabled = true; c[1].drawImage(v, x, t, sw, sh, 0, 0, w, h); }
    }
    function put() { box.style.setProperty('--x', r.value + '%'); if (zoom > 1) draw(); }
    function go() {
      var src = innerWidth < 768 ? box.dataset.compare.replace('.mp4', '-s.mp4') : box.dataset.compare;
      if (on && v.dataset.now !== src) { v.dataset.now = src; v.src = src; }
      v.defaultPlaybackRate = v.playbackRate = slowly ? 1 : +box.dataset.speed || 1;
      if (on && play && !held) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
      pp.classList.toggle('off', !play);
      pp.lastElementChild.textContent = play ? pp.dataset.pause : pp.dataset.play;
    }
    function hold() { if (play) { play = false; go(); } }
    function pick(all, b) { all.forEach(function (e) { e.setAttribute('aria-pressed', e === b); }); draw(); }
    bar.hidden = r.hidden = false; box.classList.add('on');
    pp.addEventListener('click', function () { play = !play; go(); });
    slow.addEventListener('click', function () { slowly = !slowly; slow.setAttribute('aria-pressed', slowly); play = true; go(); });
    $('[data-left]', bar).forEach(function (b, i, all) { b.addEventListener('click', function () { con = b.dataset.left === 'console'; cap.textContent = b.textContent; pick(all, b); }); });
    $('[data-zoom]', bar).forEach(function (b, i, all) { b.addEventListener('click', function () { zoom = +b.dataset.zoom; box.classList.toggle('near', zoom > 1); if (zoom > 1) hold(); pick(all, b); }); });
    function at(e) { var q = box.getBoundingClientRect(); y = Math.max(0, Math.min(100, (e.clientY - q.top) / q.height * 100)); put(); }
    r.addEventListener('input', put);
    grip(r, function (x) { held = x; go(); });
    r.addEventListener('pointerdown', at);
    r.addEventListener('pointermove', function (e) { if (e.buttons) at(e); });
    r.addEventListener('keydown', function (e) {
      var s = { ArrowLeft: -4, ArrowRight: 4 }[e.key], t = { ArrowUp: -4, ArrowDown: 4 }[e.key];
      if (!s && !t) return;
      e.preventDefault();
      if (s) r.value = +r.value + s; else y = Math.max(0, Math.min(100, y + t));
      put();
    });
    ['seeked', 'loadeddata', 'pause'].forEach(function (n) { v.addEventListener(n, draw); });
    v.setAttribute('aria-hidden', 'true');
    frames(v, draw); put();
    seen(box, function (x) { on = x; if (x && !play) v.preload = 'auto'; go(); }, '200px');
    onMove.push(function () { play = moving; go(); });
    box.addEventListener('swap', function () { lines = +box.dataset.lines; dots = Math.round(lines * 16 / 9); v.preload = 'auto'; go(); });
  });

  // 4:3 opens to 16:9
  $('.wide').forEach(function (w) {
    var v = w.querySelector('video'), a = w.querySelector('.a'), z = w.querySelector('.b');
    (function tick(t) {
      if (moving && !v.paused) {
        var s = Math.min(1, Math.max(0, .5 - 1.6 * Math.cos((t || 0) / 1500))), k = 12.5 * (1 - s * s * (3 - 2 * s));
        v.style.clipPath = 'inset(0 ' + k + '%)';
        a.style.opacity = k > 11 ? 1 : 0; z.style.opacity = k < 1.5 ? 1 : 0;
      } else if (!moving) { v.style.clipPath = ''; a.style.opacity = 0; z.style.opacity = 1; }
      requestAnimationFrame(tick);
    })(0);
  });

  // the two loading times, in real seconds
  $('[data-race]').forEach(function (r) {
    var lanes = $('.lane', r), again = r.querySelector('button'), t0 = 0, done = false;
    function tick(t) {
      var left = 0;
      lanes.forEach(function (l) {
        var s = +l.dataset.s, p = Math.min((t - t0) / 1000, s);
        l.querySelector('i').style.transform = 'scaleX(' + p / s + ')';
        l.querySelector('output').textContent = p.toFixed(1) + ' s';
        if (p < s) left++;
      });
      if (left) requestAnimationFrame(tick); else again.disabled = false;
    }
    function start() { again.disabled = true; t0 = performance.now(); requestAnimationFrame(tick); }
    again.hidden = false;
    again.addEventListener('click', start);
    seen(r, function (x) { if (x && moving && !done) { done = true; start(); } }, '-20% 0px');
  });

  // the little program really runs, one line at a time
  $('.xlat').forEach(function (x) {
    var rows = $('tbody tr', x), out = {}, pc = 0, on = false, id = 0, s = { mem: 95, a1: 3, v0: 0, at: 0 };
    $('[data-r]', x).forEach(function (e) { out[e.dataset.r] = e; });
    function set(k, val) {
      s[k] = val; out[k].textContent = val;
      out[k].classList.remove('hit'); void out[k].offsetWidth; out[k].classList.add('hit');
    }
    function step() {
      rows.forEach(function (r) { r.classList.remove('now'); });
      var r = rows[pc], op = r.dataset.op;
      r.classList.add('now'); pc++;
      if (op === 'load') { if (s.mem >= 99) set('mem', 90); set('v0', s.mem); }
      else if (op === 'add') set('v0', s.v0 + s.a1);
      else if (op === 'test') set('at', s.v0 < 100 ? 1 : 0);
      else if (op === 'cap') set('v0', 99);
      else if (op === 'store') { set('mem', s.v0); pc = 0; }
      if (pc === 6 && s.at) pc = 7;
    }
    function go() { clearInterval(id); if (on && moving) id = setInterval(step, 850); }
    seen(x, function (y) { on = y; go(); });
    onMove.push(go);
  });
  // the disc turns with the page
  var disc = d.querySelector('.disc');
  if (disc) addEventListener('scroll', function () { if (moving) disc.style.setProperty('--turn', (disc.getBoundingClientRect().top * -.35).toFixed(1)); }, { passive: true });

  // titles arrive the way the games do: first in large dots, then sharp
  function sharpen(h) {
    if (!moving || !h.offsetWidth) return;
    var cs = getComputedStyle(h), w = h.offsetWidth, tall = h.offsetHeight, text = h.firstChild, lines = [], r = d.createRange(), box = h.getBoundingClientRect(), i;
    if (!text || text.nodeType !== 3 || cs.direction === 'rtl') return;
    for (i = 0; i < text.length; i++) {
      r.setStart(text, i); r.setEnd(text, i + 1);
      var q = r.getClientRects()[0]; if (!q || !q.width) continue;
      var l = lines[lines.length - 1];
      if (!l || Math.abs(l.y - q.top) > 4) lines.push(l = { y: q.top, h: q.height, x: q.left, t: '' });
      l.t += text.data[i];
    }
    var full = d.createElement('span'), c = d.createElement('canvas'), g = c.getContext('2d'), pad = 8;
    full.className = 't'; full.textContent = text.data;
    h.replaceChild(full, text); h.classList.add('px-text'); h.appendChild(c);
    c.setAttribute('aria-hidden', 'true');
    c.style.width = w + 'px'; c.style.height = tall + pad * 2 + 'px'; c.style.top = -pad + 'px';
    var sizes = [9, 6, 4, 3], n = 0;
    (function next() {
      if (n === sizes.length) { h.replaceChild(d.createTextNode(full.textContent), full); c.remove(); h.classList.remove('px-text'); return; }
      var k = sizes[n++];
      c.width = Math.ceil(w / k); c.height = Math.ceil((tall + pad * 2) / k);
      g.scale(1 / k, 1 / k);
      g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; g.fillStyle = cs.color; g.textBaseline = 'middle';
      if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing;
      lines.forEach(function (l) { g.fillText(l.t, l.x - box.left, l.y - box.top + l.h / 2 + pad); });
      var px = g.getImageData(0, 0, c.width, c.height), a = px.data;      // hard dots, no soft edge
      for (var j = 3; j < a.length; j += 4) a[j] = a[j] > 100 ? 255 : 0;
      g.putImageData(px, 0, 0);
      setTimeout(next, n === 1 ? 260 : 130);
    })();
  }
  $('[data-px]').forEach(function (h) {
    var done = false;
    seen(h, function (x) { if (x && !done) { done = true; sharpen(h); } }, '0px 0px -10% 0px');
  });
  // so do the pictures of the games
  $('.shot, .pics img').forEach(function (e) {
    var img = e.tagName === 'IMG' ? e : null, host = e, done = false;
    if (img) { host = d.createElement('div'); img.replaceWith(host); host.appendChild(img); }
    host.classList.add('px-in');
    seen(host, function (x) {
      if (!x || done || !moving) return;
      done = true;
      var i = new Image(), c = d.createElement('canvas'), g = c.getContext('2d'), n = 0;
      i.onload = function () {
        c.className = 'grain'; host.appendChild(c);
        (function next() {
          if (n === 4) return c.remove();
          c.width = 14 << n; c.height = Math.round(c.width * i.height / i.width); n++;
          g.drawImage(i, 0, 0, c.width, c.height);
          setTimeout(next, 130);
        })();
      };
      var v = host.querySelector('video'), s = img || host.querySelector('img');
      i.src = v ? v.poster : s.currentSrc || s.src;
    }, '0px 0px -12% 0px');
  });
  // the list beside a long page follows the reading
  var toc = $('.toc a');
  if (toc.length) $('.body > h2[id]').forEach(function (h) {
    new IntersectionObserver(function (l) {
      if (l[0].isIntersecting) toc.forEach(function (a) { a.classList.toggle('here', a.hash === '#' + h.id); });
    }, { rootMargin: '-10% 0px -70% 0px' }).observe(h);
  });
  setMotion();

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
