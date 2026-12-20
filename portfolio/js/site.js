// Screen switches: a button swaps the screenshot in its paired view.
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  for (const group of document.querySelectorAll('[data-switch]')) {
    const view = document.querySelector(`[data-switch-view="${group.dataset.switch}"]`);
    if (!view) continue;
    const img = view.querySelector('img');
    const caption = view.querySelector('figcaption');
    const buttons = [...group.querySelectorAll('button')];
    // Warm the cache so swaps are instant.
    for (const b of buttons) { const i = new Image(); i.src = b.dataset.src; }
    const show = (button) => {
      for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
      const apply = () => {
        img.src = button.dataset.src;
        img.alt = button.dataset.alt;
        if (caption) caption.textContent = button.dataset.caption;
        view.classList.remove('is-swapping');
      };
      if (reduce.matches) return apply();
      view.classList.add('is-swapping');
      setTimeout(apply, 160);
    };
    for (const b of buttons) b.addEventListener('click', () => show(b));
  }
})();
