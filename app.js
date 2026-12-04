(function () {
  'use strict';

  /* ---- mobile menu ---- */
  var head = document.getElementById('siteHead');
  var burger = document.getElementById('burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = head.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!head.contains(e.target)) {
        head.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- hero carousel ---- */
  var slides = document.querySelectorAll('.hero-media .slide');
  var dots = document.querySelectorAll('#dots button');
  if (slides.length > 1) {
    var i = 0;
    var go = function (n) {
      slides[i].classList.remove('on');
      if (dots[i]) dots[i].classList.remove('on');
      i = n % slides.length;
      slides[i].classList.add('on');
      if (dots[i]) dots[i].classList.add('on');
    };
    var timer = setInterval(function () { go(i + 1); }, 6000);
    Array.prototype.forEach.call(dots, function (d, n) {
      d.addEventListener('click', function () {
        clearInterval(timer);
        go(n);
        timer = setInterval(function () { go(i + 1); }, 6000);
      });
    });
  }

  /* ---- search + category filter ---- */
  var input = document.getElementById('searchInput');
  var grid = document.getElementById('grid');
  var chips = document.querySelectorAll('#filters .chip');
  var activeCat = 'all';

  function apply() {
    if (!grid) return;
    var q = (input && input.value || '').trim().toLowerCase();
    Array.prototype.forEach.call(grid.children, function (card) {
      var text = card.textContent.toLowerCase();
      var cat = card.getAttribute('data-cat') || '';
      var okCat = activeCat === 'all' || cat === activeCat;
      var okQ = !q || text.indexOf(q) !== -1;
      card.style.display = (okCat && okQ) ? '' : 'none';
    });
  }

  if (chips.length) {
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener('click', function () {
        Array.prototype.forEach.call(chips, function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        activeCat = c.getAttribute('data-cat') || 'all';
        apply();
      });
    });
  }

  if (input) {
    input.addEventListener('input', function () {
      if (grid) { apply(); }
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !grid) {
        var q = input.value.trim();
        window.location.href = 'products.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      }
    });
  }

  /* prefill search from ?q= */
  if (grid && input) {
    var m = window.location.search.match(/[?&]q=([^&]*)/);
    if (m) {
      input.value = decodeURIComponent(m[1].replace(/\+/g, ' '));
    }
    apply();
  }
})();
