// Scroll steps (v0.2): marks the .scroll-step nearest a reading line (default 45% of the viewport) with .is-active.
// Usage: import { scrollSteps } from 'personal-design/scroll-steps.js'; const sync = scrollSteps(containerEl); // sync.destroy() before rebinding
export function scrollSteps(container, { line = 0.45 } = {}) {
  if (!container) return () => {};
  const steps = Array.from(container.querySelectorAll('.scroll-step'));
  if (!steps.length) return () => {};
  container.classList.add('scroll-steps--live');
  let ticking = false;
  const sync = () => {
    ticking = false;
    const y = window.innerHeight * line;
    let best = steps[0], bestD = Infinity;
    for (const s of steps) {
      const r = s.getBoundingClientRect();
      const d = r.top <= y && r.bottom >= y ? 0 : Math.min(Math.abs(r.top - y), Math.abs(r.bottom - y));
      if (d < bestD) { bestD = d; best = s; }
    }
    steps.forEach((s) => s.classList.toggle('is-active', s === best));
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
