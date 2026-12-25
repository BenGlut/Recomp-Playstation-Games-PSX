// The HD textures page: the game shown in the moving comparison, and the close look at one texture.
(function () {
  var d = document, $ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  // three games, one comparison: site.js draws it and listens to "swap"
  $('.hdhero').forEach(function (hero) {
    var box = hero.querySelector('[data-compare]'), img = box.querySelector('img'), cap = box.querySelector('.cap.b'), tabs = $('.tabs button', hero);
    hero.querySelector('.tabs').hidden = false;
    tabs.forEach(function (b) {
      b.addEventListener('click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        hero.className = 'hdhero g-' + b.dataset.id;
        img.src = b.dataset.poster; img.alt = b.dataset.alt; cap.textContent = b.dataset.cap;
        box.dataset.compare = b.dataset.src; box.dataset.lines = b.dataset.lines;
        box.dispatchEvent(new Event('swap'));
      });
    });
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
