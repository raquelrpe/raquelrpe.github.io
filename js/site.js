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

  // Phones and tablets: a slim sticky "On this page · <current section>" bar that opens the section list (19 Dec 2026)
  var secBar = null, secLabel = null, secLinks = [];
  var layout = document.querySelector('.cs-layout'), tocEl = document.querySelector('.toc');
  if (layout && tocEl) {
    var title = (tocEl.querySelector('summary') || {}).textContent || 'On this page';
    secBar = document.createElement('div');
    secBar.className = 'sec-bar';
    secBar.innerHTML = '<button class="sec-btn" type="button" aria-expanded="false" aria-controls="sec-list"><span class="sec-text">' + title +
      ' · <span class="sec-current"></span></span><svg class="m-chev" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m3 4.5 3 3 3-3"/></svg></button>' +
      '<nav class="sec-list" id="sec-list" aria-label="' + title + '"><ul></ul></nav>';
    var ul = secBar.querySelector('ul');
    tocEl.querySelectorAll('a[href^="#"]').forEach(function (a) { var li = document.createElement('li'); var c = a.cloneNode(true); c.removeAttribute('aria-current'); li.appendChild(c); ul.appendChild(li); });
    layout.insertBefore(secBar, layout.firstChild);
    secLabel = secBar.querySelector('.sec-current');
    secLinks = Array.prototype.slice.call(ul.querySelectorAll('a'));
    var secBtn = secBar.querySelector('.sec-btn');
    var secOpen = function (open, focusBtn) {
      secBar.classList.toggle('open', open); secBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var cur = ul.querySelector('[aria-current]'); if (cur) cur.scrollIntoView({ block: 'nearest' }); }
      if (!open && focusBtn) secBtn.focus();
    };
    secBtn.addEventListener('click', function (e) {
      var open = !secBar.classList.contains('open'); secOpen(open);
      if (open && e.detail === 0) { var f = ul.querySelector('[aria-current]') || secLinks[0]; if (f) f.focus(); }
    });
    ul.addEventListener('click', function (e) { if (e.target.closest('a')) secOpen(false); });
    document.addEventListener('click', function (e) { if (secBar.classList.contains('open') && !secBar.contains(e.target)) secOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && secBar.classList.contains('open')) secOpen(false, true); });
    secBar.addEventListener('focusout', function (e) { if (secBar.classList.contains('open') && e.relatedTarget && !secBar.contains(e.relatedTarget)) secOpen(false); });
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
      secLinks.forEach(function (a, i) {
        if (i === current) { a.setAttribute('aria-current', 'location'); } else { a.removeAttribute('aria-current'); }
      });
      if (secLabel && tocLinks[current]) secLabel.textContent = tocLinks[current].textContent;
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
    // mark the section you're in (homepage) inside the menu: one marker only, and Home counts as the top of the page (31 Dec 2026)
    var navLinks = Array.prototype.slice.call(navEl.querySelectorAll('a[href*="#"]'));
    var homeLink = navEl.querySelector('li:first-child a');
    var clean = function (path) { return path.replace(/index\.html$/, '').replace(/\/$/, ''); };
    var onHome = !!homeLink && clean(homeLink.pathname) === clean(location.pathname);
    if (onHome) {
      homeLink.removeAttribute('aria-current');
      // Home scrolls to the top instead of reloading the page
      homeLink.addEventListener('click', function (e) {
        e.preventDefault();
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        if (e.detail === 0) menuBtn.focus();
      });
    }
    var markNav = function () {
      var y = (hdr.offsetHeight || 0) + window.innerHeight * 0.3, cur = onHome ? homeLink : null;
      navLinks.forEach(function (a) { var id = a.getAttribute('href').split('#')[1]; var t = document.getElementById(id); if (t && t.getBoundingClientRect().top <= y) cur = a; });
      (onHome ? [homeLink].concat(navLinks) : navLinks).forEach(function (a) {
        a.classList.toggle('is-current', a === cur);
        if (a === cur) { a.setAttribute('aria-current', 'location'); } else if (a.getAttribute('aria-current') === 'location') { a.removeAttribute('aria-current'); }
      });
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
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('.case-card, .step, .stat-cards > *, .tool-tags, .cs-main section .media, .contact-cta')).filter(function (el) { return !el.closest('.car-track'); });
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    document.querySelectorAll('.cols-4 .step, .stat-cards > *').forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 80 + 'ms'); });
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  // Carousel (competitor analysis on phones): arrow buttons, position counter, announcement after a button press
  document.querySelectorAll('.carousel').forEach(function (car) {
    var track = car.querySelector('.car-track');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.car-slide'));
    var prev = car.querySelector('.car-prev'), next = car.querySelector('.car-next');
    var now = car.querySelector('.car-now'), live = car.querySelector('.car-live');
    if (!track || !slides.length || !prev || !next) return;
    var current = 0, raf = 0;
    function index() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      slides.forEach(function (s, i) { var dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) best = slides.length - 1;
      return best;
    }
    function update() {
      current = index();
      if (now) now.textContent = current + 1;
      prev.setAttribute('aria-disabled', current === 0 ? 'true' : 'false');
      next.setAttribute('aria-disabled', current === slides.length - 1 ? 'true' : 'false');
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      if (live) live.textContent = slides[i].getAttribute('aria-label');
    }
    prev.addEventListener('click', function () { if (prev.getAttribute('aria-disabled') !== 'true') go(current - 1); });
    next.addEventListener('click', function () { if (next.getAttribute('aria-disabled') !== 'true') go(current + 1); });
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // The section menu is always open on desktop and collapsed below 1100px. It follows resizes too,
  // so a page opened in a narrow window still shows the menu once the window is widened.
  var toc = document.querySelector('.toc');
  if (toc) {
    var narrow = window.matchMedia('(max-width: 1099px)');
    var syncToc = function () { if (narrow.matches) toc.removeAttribute('open'); else toc.setAttribute('open', ''); };
    syncToc();
    if (narrow.addEventListener) narrow.addEventListener('change', syncToc); else if (narrow.addListener) narrow.addListener(syncToc);
    toc.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { if (narrow.matches) toc.removeAttribute('open'); });
    });
  }

  // Language switch keeps your place: the EN and ES pages share the same structure,
  // so remember which element was at the top of the screen and return to it on the other page.
  var SEL = 'main h1,main h2,main h3,main h4,main p,main img,main li,main tr,main video';
  var leaves = function () { return Array.prototype.filter.call(document.querySelectorAll(SEL), function (el) { return !el.querySelector(SEL); }); };
  var topEdge = function () { return header ? header.offsetHeight : 0; };
  var store = function (k, v) { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} };
  var read = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  document.querySelectorAll('.lang-opt[href]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.scrollY < 40) { store('langScroll', null); return; }
      var els = leaves(), edge = topEdge();
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.bottom > edge + 1 && r.height > 0) {
          store('langScroll', JSON.stringify({ to: a.pathname, i: i, n: els.length, off: (edge - r.top) / r.height }));
          return;
        }
      }
    });
  });
  var saved = read('langScroll');
  if (saved) {
    store('langScroll', null);
    var st; try { st = JSON.parse(saved); } catch (e) { st = null; }
    var els = leaves();
    if (st && st.to === location.pathname && st.n === els.length && els[st.i]) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      var moved = false, go = function () {
        if (moved) return;
        var cur = leaves(); if (cur.length !== st.n) return;
        var r = cur[st.i].getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r.top + st.off * r.height - topEdge(), behavior: 'instant' });
      };
      go();
      var stop = function () { moved = true; };
      ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, stop, { once: true, passive: true }); });
      window.addEventListener('load', go);
      // late images and fonts can push content down: keep re-aligning for a moment, unless the person scrolls
      var t0 = Date.now(), tick = function () { go(); if (!moved && Date.now() - t0 < 3000) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    }
  }
})();
