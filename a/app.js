document.querySelectorAll('img[data-k]').forEach(function(i){i.src=(window.KI||{})[i.getAttribute('data-k')]||''});
/* Kayan — Design A behaviour */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header condense */
  var head = document.querySelector('.site-head');
  function onScroll() {
    if (!head) return;
    head.classList.toggle('is-stuck', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile drawer */
  var burger = document.querySelector('.burger');
  var closeBtn = document.querySelector('.drawer-close');
  if (burger) burger.addEventListener('click', function () {
    document.body.classList.toggle('nav-open');
    document.documentElement.style.overflow = document.body.classList.contains('nav-open') ? 'hidden' : '';
  });
  if (closeBtn) closeBtn.addEventListener('click', function () {
    document.body.classList.remove('nav-open');
    document.documentElement.style.overflow = '';
  });

  /* hero slider */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var bars = Array.prototype.slice.call(document.querySelectorAll('.hero-bars button'));
  var idx = 0, timer = null, DUR = 7000;
  function show(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === idx); });
    bars.forEach(function (b, k) {
      b.classList.toggle('is-active', k === idx);
      var fill = b.querySelector('i');
      if (fill) { fill.style.animation = 'none'; void fill.offsetWidth; fill.style.animation = ''; }
    });
  }
  function start() {
    if (reduce || slides.length < 2) return;
    stop();
    timer = setInterval(function () { show(idx + 1); }, DUR);
  }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  bars.forEach(function (b, k) {
    b.addEventListener('click', function () { show(k); start(); });
  });
  if (slides.length) { show(0); start(); }

  /* reveals */
  var STATIC = /(\?|&)static=1/.test(location.search);
  var rv = document.querySelectorAll('[data-rv]');
  if (STATIC) {
    rv.forEach(function (el) { el.classList.add('in'); });
  } else if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* service row image peek */
  var peek = document.getElementById('peek');
  var rows = document.querySelectorAll('.svc-row[data-img]');
  if (peek && rows.length && window.matchMedia('(min-width: 861px)').matches) {
    var peekImg = peek.querySelector('img');
    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        peekImg.src = (window.KI[row.getAttribute('data-img')]||'');
        peek.classList.add('on');
      });
      row.addEventListener('mouseleave', function () { peek.classList.remove('on'); });
    });
    window.addEventListener('mousemove', function (e) {
      if (!peek.classList.contains('on')) return;
      peek.style.left = e.clientX + 'px';
      peek.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  /* page transition veil for browsers without cross-document view transitions */
  var supported = 'startViewTransition' in document && CSS.supports && CSS.supports('view-transition-name: root');
  if (!supported && !reduce) {
    var veil = document.createElement('div');
    veil.className = 'veil';
    document.body.appendChild(veil);
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#' || a.target === '_blank' || href.indexOf('http') === 0 || href.indexOf('tel:') === 0 || href.indexOf('mailto:') === 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      veil.classList.add('on');
      setTimeout(function () { window.location.href = href; }, 260);
    });
    window.addEventListener('pageshow', function () { veil.classList.remove('on'); });
  }

  /* contact form -> whatsapp */
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var num = form.getAttribute('data-wa');
      var prefix = form.getAttribute('data-prefix') || '';
      var name = (form.querySelector('[name=name]') || {}).value || '';
      var org = (form.querySelector('[name=org]') || {}).value || '';
      var need = (form.querySelector('[name=need]') || {}).value || '';
      var msg = prefix + need + (org ? '\n' + org : '') + (name ? '\n' + name : '');
      window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }

  /* current year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
