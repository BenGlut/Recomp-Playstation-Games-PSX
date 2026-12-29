// The HD textures page: the game shown in the moving comparison, and the close look at one texture.
(function () {
  var d = document, $ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  // all the games with HD textures, one comparison: site.js draws it, listens to "swap" and says "done" at the end of a clip. The next game comes by
  // itself, after seven seconds or more, until somebody touches the comparison or chooses a game
  $('.hdhero').forEach(function (hero) {
    var box = hero.querySelector('[data-compare]'), img = box.querySelector('img'), cap = box.querySelector('.cap.b'), list = hero.querySelector('.tabs'), tabs = $('.tabs button', hero), cur = 0, mine = false, since = Date.now(), name = tabs[0].textContent, says = cap.textContent;
    list.hidden = false;
    function show(n) {
      var b = tabs[n], a = b.parentNode, pad = parseFloat(getComputedStyle(list).paddingLeft); cur = n;
      tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      hero.className = 'hdhero g-' + b.dataset.id;
      img.alt = img.alt.replace(name, b.textContent); name = b.textContent; var src = box.dataset.compare.replace(/hd-[^/]*$/, 'hd-' + b.dataset.id + '.mp4'); img.src = src.replace('/video/', '/img/site/').replace('.mp4', '.jpg'); cap.textContent = b.dataset.cap || says;
      box.dataset.compare = src; box.dataset.lines = b.dataset.lines; box.dataset.speed = b.dataset.speed; since = Date.now();
      if (a.offsetLeft - pad < list.scrollLeft || a.offsetLeft + a.offsetWidth + pad > list.scrollLeft + list.clientWidth) list.scrollLeft = a.offsetLeft - pad;
      box.dispatchEvent(new Event('swap'));
    }
    tabs.forEach(function (b, n) { b.addEventListener('click', function () { mine = true; show(n); }); });
    ['pointerdown', 'keydown'].forEach(function (n) { box.parentNode.addEventListener(n, function () { mine = true; }); });
    box.addEventListener('done', function (e) { if (!mine && Date.now() - since > 7000) { e.preventDefault(); show((cur + 1) % tabs.length); } });
  });
  // the close look: the line follows the pointer; magnified, the picture grows around the point under it
  $('[data-lab]').forEach(function (lab) {
    lab.classList.add('on');
    $('.glass', lab).forEach(function (g) {
      var r = g.querySelector('input'), y = 50;
      function put() { g.style.setProperty('--x', r.value + '%'); g.style.setProperty('--y', y + '%'); }
      function at(e) { var b = g.getBoundingClientRect(); y = Math.max(0, Math.min(100, (e.clientY - b.top) / b.height * 100)); put(); }
      r.hidden = false;
      r.addEventListener('input', put);
      g.addEventListener('pointerdown', at);
      g.addEventListener('pointermove', function (e) { if (e.buttons) at(e); });
      r.addEventListener('keydown', function (e) {
        var s = { ArrowUp: -4, ArrowDown: 4 }[e.key], t = { ArrowLeft: -4, ArrowRight: 4 }[e.key];
        if (s) { e.preventDefault(); y = Math.max(0, Math.min(100, y + s)); put(); }
        if (t) { e.preventDefault(); r.value = +r.value + t; put(); }
      });
      put();
    });
  });
})();
