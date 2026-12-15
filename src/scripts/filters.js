/**
 * Shared index-page filtering (category/platform chips + text search).
 * Progressive enhancement: without JS every card stays visible.
 */

(function () {
  function setup(root) {
    const input = root.querySelector('[data-filter-search]');
    const chips = Array.prototype.slice.call(root.querySelectorAll('[data-filter-chip]'));
    const cards = Array.prototype.slice.call(root.querySelectorAll('[data-filter-item]'));
    const empty = root.querySelector('[data-filter-empty]');
    const countEl = root.querySelector('[data-filter-count]');
    if (!cards.length) return;

    function activeValues() {
      return chips
        .filter(function (c) {
          return c.getAttribute('aria-pressed') === 'true';
        })
        .map(function (c) {
          return c.getAttribute('data-filter-chip');
        })
        .filter(function (v) {
          return v && v !== 'all';
        });
    }

    function apply() {
      const q = ((input && input.value) || '').trim().toLowerCase();
      const active = activeValues();
      let shown = 0;
      cards.forEach(function (card) {
        const cat = (card.getAttribute('data-cat') || '').trim();
        const plats = (card.getAttribute('data-plats') || '').split(/\s+/).filter(Boolean);
        const text = (card.getAttribute('data-text') || '').toLowerCase();

        const okChip =
          active.length === 0 ||
          active.some(function (v) {
            return cat === v || plats.indexOf(v) !== -1;
          });
        const okText = !q || text.indexOf(q) !== -1;
        const show = okChip && okText;
        card.hidden = !show;
        if (show) {
          shown += 1;
          card.classList.add('is-revealed');
        }
      });
      if (empty) empty.hidden = shown > 0;
      if (countEl) countEl.textContent = String(shown);
    }

    if (input) {
      input.addEventListener('input', apply);
      input.addEventListener('search', apply);
    }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) {
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });
        apply();
      });
    });
    apply();
  }

  function init() {
    document.querySelectorAll('[data-filter-root]').forEach(setup);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
