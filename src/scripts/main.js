/**
 * Shared client behaviours: header state, mobile menu, theme, language mirror,
 * scroll reveal, back-to-top, toasts and the small easter eggs.
 * Feature scripts (palette / terminal) communicate via CustomEvents.
 */

(function () {
  const doc = document.documentElement;
  const BASE = window.__AZ_BASE__ || '';
  const UI = window.__AZ_UI__ || {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    doc.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('az-theme', theme);
    } catch (_) {
      /* private mode */
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute('content', theme === 'light' ? '#f6f4ef' : '#0a0a0d');
    });
  }

  document.addEventListener('az:theme-toggle', function () {
    applyTheme(doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });
  document.addEventListener('az:theme-set', function (e) {
    if (e.detail === 'light' || e.detail === 'dark') applyTheme(e.detail);
  });

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.dispatchEvent(new CustomEvent('az:theme-toggle'));
    });
  });

  /* ---------- Language mirror ---------- */
  function stripBase(path) {
    return BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path;
  }
  function mirrorPath(target) {
    const p = stripBase(window.location.pathname);
    const bare = p === '/en' || p.startsWith('/en/') ? p.slice(3) || '/' : p;
    const suffix = window.location.hash || '';
    const next = target === 'fa' ? bare : '/en' + (bare === '/' ? '/' : bare);
    return (BASE + next).replace(/\/+$/, '') + (suffix || (next.endsWith('/') ? '/' : ''));
  }
  window.AZ_NAVIGATE = { mirrorPath: mirrorPath };

  document.addEventListener('az:lang-toggle', function () {
    const target = doc.lang === 'en' ? 'fa' : 'en';
    const url = mirrorPath(target);
    if (url) window.location.assign(url);
  });
  document.addEventListener('az:lang-set', function (e) {
    const target = e.detail;
    if (target !== 'fa' && target !== 'en') return;
    if (target === doc.lang) return;
    const url = mirrorPath(target);
    if (url) window.location.assign(url);
  });

  /* ---------- Toast ---------- */
  let toastTimer = null;
  document.addEventListener('az-toast', function (e) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = String(e.detail || '');
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  });

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('[data-header]');
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menu = document.querySelector('[data-mobile-menu]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  let lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    const closeBtn = menu.querySelector('[data-menu-close]');
    if (closeBtn) closeBtn.focus();
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  menu &&
    menu.addEventListener('click', function (e) {
      if (
        e.target.closest('[data-menu-close]') ||
        e.target.closest('[data-menu-link]') ||
        e.target.closest('[data-mobile-action]')
      ) closeMenu();
    });

  /* ---------- Command palette events ---------- */
  document.querySelectorAll('[data-cmdk-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.dispatchEvent(new CustomEvent('az:cmdk-open'));
    });
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.dispatchEvent(
        new CustomEvent(menu && menu.classList.contains('is-open') ? 'az:cmdk-close' : 'az:cmdk-toggle')
      );
    }
  });

  /* ---------- Terminal events ---------- */
  document.querySelectorAll('[data-terminal-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (menu && menu.classList.contains('is-open')) closeMenu();
      document.dispatchEvent(new CustomEvent('az:terminal-open'));
    });
  });

  /* ---------- Back to top ---------- */
  const backTop = document.querySelector('[data-back-top]');
  function onScrollTop() {
    if (backTop) backTop.classList.toggle('is-visible', window.scrollY > 620);
  }
  onScrollTop();
  window.addEventListener('scroll', onScrollTop, { passive: true });
  backTop &&
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  } else {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- Easter eggs ---------- */
  // 1. The Konami code.
  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;
  document.addEventListener('keydown', function (e) {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[konamiIndex]) {
      konamiIndex += 1;
      if (konamiIndex === konami.length) {
        konamiIndex = 0;
        document.dispatchEvent(
          new CustomEvent('az-toast', { detail: (UI.easterEgg && UI.easterEgg.konami) || 'Developer mode!' })
        );
      }
    } else {
      konamiIndex = key === konami[0] ? 1 : 0;
    }
  });

  // 2. Clicking the logo seven times.
  let logoClicks = 0;
  document.querySelectorAll('.brand').forEach(function (brand) {
    brand.addEventListener('click', function () {
      logoClicks += 1;
      if (logoClicks === 7) {
        logoClicks = 0;
        document.dispatchEvent(
          new CustomEvent('az-toast', { detail: (UI.easterEgg && UI.easterEgg.logo) || '...' })
        );
      }
    });
  });
})();
