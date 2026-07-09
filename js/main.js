(function () {
  'use strict';

  var NAV_BREAKPOINT = 1200;
  var header = document.querySelector('.header');
  var burger = document.querySelector('.header__burger');
  var overlay = document.querySelector('.header__overlay');
  var panel = document.querySelector('.header__panel');
  var panelLinks = document.querySelectorAll('.header__panel-link, .header__nav-extras a');

  function setNavOpen(open) {
    if (!header || !burger || !overlay || !panel) return;
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('is-nav-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function closeNav() {
    setNavOpen(false);
  }

  function toggleNav() {
    var isOpen = header && header.classList.contains('is-open');
    setNavOpen(!isOpen);
  }

  if (burger) {
    burger.addEventListener('click', toggleNav);
  }

  if (overlay) {
    overlay.addEventListener('click', closeNav);
  }

  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > NAV_BREAKPOINT) closeNav();
  });

  function updateSiteChromeHeight() {
    var chromeEls = document.querySelectorAll('[data-site-chrome]');
    var total = 0;
    chromeEls.forEach(function (el) {
      total += el.getBoundingClientRect().height;
    });
    if (total > 0) {
      document.documentElement.style.setProperty('--site-chrome-height', total + 'px');
    }
  }

  updateSiteChromeHeight();
  window.addEventListener('load', updateSiteChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateSiteChromeHeight);
  }

  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(updateSiteChromeHeight);
    document.querySelectorAll('[data-site-chrome]').forEach(function (el) {
      ro.observe(el);
    });
  } else {
    window.addEventListener('resize', updateSiteChromeHeight);
  }

  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('in');
    });
  }
})();
