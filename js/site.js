// Small enhancements only: the site works without this file.
// 1. No autoplay for people who ask for reduced motion (videos have the browser's own controls).
// 2. Mobile Web / Desktop switches. Also keeps --header-h in sync for the fixed top bar.
// 3. Highlights the current section in the side menu. On small screens the "On this page" menu starts closed.
(function () {
  document.documentElement.classList.add('js');

  // Fixed top bar: keep --header-h equal to its real height (it wraps onto two lines on small screens)
  var header = document.querySelector('.site-header');
  if (header) {
    var setH = function () { document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); };
    setH();
    if (window.ResizeObserver) { new ResizeObserver(setH).observe(header); } else { window.addEventListener('resize', setH); }
  }

  // Mobile Web / Desktop switches
  document.querySelectorAll('.seg').forEach(function (seg) {
    var btns = seg.querySelectorAll('.seg-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          document.getElementById(b.dataset.show).hidden = !on;
        });
      });
    });
  });
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Videos use the browser's own controls (play, pause, timeline, full screen).
  // People who ask for reduced motion get them paused on the first frame; they can still press play.
  if (reduce) {
    document.querySelectorAll('video[autoplay]').forEach(function (video) {
      video.removeAttribute('autoplay');
      video.pause();
    });
  }

  // "On this page": mark the section the reader is in (primary colour, medium weight)
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var targets = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (tocLinks.length) {
    var ticking = false;
    var spy = function () {
      ticking = false;
      var line = (header ? header.offsetHeight : 0) + window.innerHeight * 0.25;
      var current = 0;
      targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top <= line) current = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = targets.length - 1;
      tocLinks.forEach(function (a, i) {
        if (i === current) { a.setAttribute('aria-current', 'location'); } else { a.removeAttribute('aria-current'); }
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    window.addEventListener('resize', spy);
    // images load lazily and push sections down: check again when the page changes height
    if (window.ResizeObserver) { new ResizeObserver(function () { requestAnimationFrame(spy); }).observe(document.body); }
    spy();
  }


  // Phone top bar: Menu button opens the page links as a card
  var hdr = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.m-menu');
  if (hdr && menuBtn) {
    var navEl = document.getElementById('main-nav');
    var setOpen = function (open, focusBtn) {
      hdr.classList.toggle('menu-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open && focusBtn) menuBtn.focus();
    };
    menuBtn.addEventListener('click', function (e) {
      var open = !hdr.classList.contains('menu-open');
      setOpen(open);
      // keyboard users (Enter/Space: detail 0) go straight to the first link; taps leave focus alone
      if (open && e.detail === 0) { var first = navEl.querySelector('li:not(:first-child) a'); if (first) first.focus(); }
    });
    navEl.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', function (e) { if (hdr.classList.contains('menu-open') && !hdr.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('menu-open')) setOpen(false, true); });
    hdr.addEventListener('focusout', function (e) { if (hdr.classList.contains('menu-open') && e.relatedTarget && !hdr.contains(e.relatedTarget)) setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1100) setOpen(false); });
    // mark the section you're in (homepage) inside the menu
    var navLinks = Array.prototype.slice.call(navEl.querySelectorAll('a[href*="#"]'));
    var markNav = function () {
      var y = (hdr.offsetHeight || 0) + window.innerHeight * 0.3, cur = null;
      navLinks.forEach(function (a) { var id = a.getAttribute('href').split('#')[1]; var t = document.getElementById(id); if (t && t.getBoundingClientRect().top <= y) cur = a; });
      navLinks.forEach(function (a) { a.classList.toggle('is-current', a === cur); });
    };
    menuBtn.addEventListener('click', markNav);
  }


  // Footer: copy the email address
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var label = btn.textContent, status = btn.parentNode.querySelector('[data-copy-status]'), t;
    btn.addEventListener('click', function () {
      var done = function () {
        btn.classList.add('is-done');
        btn.innerHTML = '<span class="tick" aria-hidden="true">✓</span>' + btn.getAttribute('data-done');
        if (status) status.textContent = btn.getAttribute('data-done');
        clearTimeout(t); t = setTimeout(function () { btn.classList.remove('is-done'); btn.textContent = label; if (status) status.textContent = ''; }, 2000);
      };
      if (navigator.clipboard) { navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(done); }
    });
  });


  // Fade-up as sections scroll into view (once). Skipped when the visitor asks for reduced motion.
  if (!reduce && 'IntersectionObserver' in window) {
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('.case-card, .step, .stat-cards > *, .tool-tags, .cs-main section .media, .contact-cta'));
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    document.querySelectorAll('.cols-4 .step, .stat-cards > *').forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 80 + 'ms'); });
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  var toc = document.querySelector('.toc');
  if (toc && window.matchMedia('(max-width: 1100px)').matches) {
    toc.removeAttribute('open');
    toc.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { toc.removeAttribute('open'); });
    });
  }
})();
