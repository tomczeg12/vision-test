/**
 * Lightweight reveal engine: IntersectionObserver toggles `.is-in`, CSS does the
 * animation (see global.css "Reveal system"). No animation library needed.
 * Also drives animated counters ([data-count]).
 */
declare global {
  interface Window { __vpMotion?: boolean }
}

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const fmt = new Intl.NumberFormat('da-DK');
  if (reduce()) { el.textContent = fmt.format(target); return; }
  const dur = 1600 + Math.min(target, 2000) * 0.3;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = fmt.format(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initReveals() {
  window.__vpMotion = true;
  const motion = document.documentElement.classList.contains('motion');
  const items = document.querySelectorAll<HTMLElement>('[data-reveal], [data-count]');
  if (!motion) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  // Chrome treats an element fully hidden by its own clip-path as not
  // intersecting, so clip/wipe reveals are observed through their parent.
  const proxyFor = new Map<Element, HTMLElement[]>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const el of proxyFor.get(entry.target) ?? []) {
          el.classList.add('is-in');
          if (el.dataset.count) animateCount(el);
        }
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
  );
  items.forEach((el) => {
    if (el.dataset.count) el.textContent = '0';
    const clipped = el.dataset.reveal === 'clip' || el.dataset.reveal === 'wipe';
    const target = clipped && el.parentElement ? el.parentElement : el;
    proxyFor.set(target, [...(proxyFor.get(target) ?? []), el]);
    io.observe(target);
  });
}
