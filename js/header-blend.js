// Header blend (v0.2): toggles .is-light on the header once every [data-surface="night"] element
// has scrolled out from under it. Scroll-position based (rAF-throttled), no layout reads beyond rects.
// Usage: import { headerBlend } from 'personal-design/header-blend.js'; const sync = headerBlend(headerEl); // call sync() after content swaps; sync.destroy() to unbind
export function headerBlend(header, { root = document } = {}) {
  if (!header) return () => {};
  let ticking = false;
  const sync = () => {
    ticking = false;
    const nights = root.querySelectorAll('[data-surface="night"]');
    const hb = header.getBoundingClientRect().bottom;
    let overNight = false;
    nights.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= hb + 1 && r.bottom > hb) overNight = true;
    });
    // If CSS has not been applied yet, the overlap test can miss and would
    // otherwise stick .is-light until the next scroll. At the top of a page
    // with a night surface still in the viewport, stay blended.
    if (!overNight && nights.length && window.scrollY <= 4) {
      const r = nights[0].getBoundingClientRect();
      if (r.height === 0 || (r.bottom > 0 && r.top < window.innerHeight)) overNight = true;
    }
    header.classList.toggle('is-light', !overNight);
    header.classList.toggle('is-floating', window.scrollY > 4);
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  sync.destroy = () => {
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
  };
  sync();
  return sync;
}
