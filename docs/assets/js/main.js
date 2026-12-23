/* NetPicker website — progressive enhancement only.
   All content and navigation work without JavaScript. */
(function () {
  'use strict';

  var doc = document;
  var html = doc.documentElement;
  var header = doc.querySelector('[data-header]');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Header shadow on scroll ---------------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- Mobile navigation ---------------- */
  var navToggle = doc.querySelector('[data-nav-toggle]');
  var nav = doc.getElementById('primary-nav');
  if (header && navToggle && nav) {
    var setNav = function (open) {
      header.classList.toggle('is-nav-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      var label = open ? navToggle.getAttribute('data-label-close') : navToggle.getAttribute('data-label-open');
      if (label) navToggle.setAttribute('aria-label', label);
    };
    navToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setNav(!header.classList.contains('is-nav-open'));
    });
    nav.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a') : null;
      if (link && !link.target) setNav(false);
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
    doc.addEventListener('click', function (event) {
      if (!header.classList.contains('is-nav-open')) return;
      if (!header.contains(event.target)) setNav(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) setNav(false);
    });
  }

  /* ---------------- Language menu ---------------- */
  var langSwitch = doc.querySelector('[data-lang-switch]');
  var langToggle = doc.querySelector('[data-lang-toggle]');
  var langMenu = doc.querySelector('[data-lang-menu]');
  if (langSwitch && langToggle && langMenu) {
    var setLangMenu = function (open) {
      langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        langMenu.hidden = false;
      } else {
        langMenu.hidden = true;
      }
    };
    langToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setLangMenu(langMenu.hidden);
    });
    doc.addEventListener('click', function (event) {
      if (langMenu.hidden) return;
      if (!langSwitch.contains(event.target)) setLangMenu(false);
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !langMenu.hidden) {
        setLangMenu(false);
        langToggle.focus();
      }
    });
    langMenu.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setLangMenu(false);
    });
  }

  /* ---------------- Copy-to-clipboard buttons ---------------- */
  function legacyCopy(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    doc.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = doc.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    doc.body.removeChild(area);
    return ok;
  }

  function markCopied(button, ok) {
    var label = button.querySelector('span');
    var original = button.getAttribute('data-label') || (label ? label.textContent : '');
    if (ok) {
      var copied = button.getAttribute('data-copied-label') || original;
      button.classList.add('is-copied');
      if (label) label.textContent = copied;
      window.setTimeout(function () {
        button.classList.remove('is-copied');
        if (label) label.textContent = original;
      }, 1800);
    }
  }

  var copyButtons = doc.querySelectorAll('[data-copy]');
  Array.prototype.forEach.call(copyButtons, function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy') || '';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () {
            markCopied(button, true);
          },
          function () {
            markCopied(button, legacyCopy(text));
          },
        );
      } else {
        markCopied(button, legacyCopy(text));
      }
    });
  });

  /* ---------------- Scroll reveal (progressive) ---------------- */
  var revealItems = doc.querySelectorAll('.reveal');
  if (!revealItems.length) return;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revealItems, function (el) {
      el.classList.add('in');
    });
    return;
  }

  html.classList.add('anim');

  // Stagger cards inside the same grid for a subtle cascade.
  Array.prototype.forEach.call(doc.querySelectorAll('.feature-grid, .problem-grid, .steps-grid, .shot-grid'), function (group) {
    Array.prototype.forEach.call(group.children, function (child, index) {
      if (child.classList.contains('reveal')) {
        child.style.setProperty('--reveal-delay', Math.min(index, 5) * 55 + 'ms');
      }
    });
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
  );

  Array.prototype.forEach.call(revealItems, function (el) {
    observer.observe(el);
  });

  // Safety net: if something goes wrong while observing, never leave content hidden.
  window.setTimeout(function () {
    Array.prototype.forEach.call(revealItems, function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('in');
    });
  }, 700);
})();
