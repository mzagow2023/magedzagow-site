// Reader's own display choices: text size, contrast and movement. Loaded first, so the page opens the way they left it.
{
  const root = document.documentElement, SIZE = { l: '125%', xl: '150%' };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('display')) || {}; } catch (e) {}
  // until the reader chooses, follow the settings of their device
  const now = { text: '', contrast: matchMedia('(prefers-contrast: more)').matches ? '1' : '', still: matchMedia('(prefers-reduced-motion: reduce)').matches ? '1' : '', ...saved };
  const apply = () => {
    for (const k in now) if (now[k]) root.dataset[k] = now[k]; else delete root.dataset[k];
    if (SIZE[now.text]) root.style.setProperty('--text', SIZE[now.text]); else root.style.removeProperty('--text');
    document.querySelectorAll('#panel [data-set]').forEach(b => b.setAttribute('aria-pressed', now[b.dataset.set] === b.dataset.v));
  };
  apply();
  addEventListener('DOMContentLoaded', () => {
    apply();
    const panel = document.querySelector('#panel'), list = document.querySelector('#citytext details');
    panel.addEventListener('click', e => {
      const b = e.target.closest('[data-set]');
      if (b) { now[b.dataset.set] = saved[b.dataset.set] = b.dataset.v; apply(); try { localStorage.setItem('display', JSON.stringify(saved)); } catch (x) {} }
      if (e.target.closest('#tolist')) { e.preventDefault(); list.open = true; panel.hidePopover(); list.scrollIntoView(); list.firstElementChild.focus({ preventScroll: true }); }
    });
  });
}
