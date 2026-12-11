/**
 * Drives the "Fra streg til bygning" signature section.
 * GSAP + ScrollTrigger are lazy-loaded only when the section approaches the
 * viewport, and only when the visitor allows motion. Everything is cleaned up
 * on `astro:before-swap`/pagehide to avoid leaking listeners.
 */
type Cleanup = () => void;

export function initBlueprint() {
  const root = document.querySelector<HTMLElement>('[data-blueprint]');
  if (!root) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return; // static, fully drawn version stays

  let cleanup: Cleanup | null = null;
  const near = new IntersectionObserver(
    async (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      near.disconnect();
      cleanup = await setup(root);
    },
    { rootMargin: '100% 0px' },
  );
  near.observe(root);

  const teardown = () => { near.disconnect(); cleanup?.(); cleanup = null; };
  reduce.addEventListener('change', (e) => { if (e.matches) { teardown(); root.classList.remove('js-bp'); } });
  window.addEventListener('pagehide', teardown, { once: true });
}

async function setup(root: HTMLElement): Promise<Cleanup> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  const svg = root.querySelector<SVGSVGElement>('.bp-svg')!;
  const photo = root.querySelector<HTMLElement>('[data-bp-photo]')!;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-bp-step]')];
  const stepsWrap = root.querySelector<HTMLElement>('.bp-steps')!;
  const num = root.querySelector<HTMLElement>('[data-bp-num]')!;
  const name = root.querySelector<HTMLElement>('[data-bp-name]')!;
  const bar = root.querySelector<HTMLElement>('[data-bp-bar]')!;

  root.classList.add('js-bp');

  const ctx = gsap.context(() => {
    // Hide everything the timeline will draw.
    // Solid lines draw on (pathLength=1); dashed lines keep their dash pattern and fade in.
    gsap.set(svg.querySelectorAll('.draw:not(.dash):not(.fade)'), { strokeDashoffset: 1, strokeDasharray: '1 1' });
    gsap.set(svg.querySelectorAll('.lbl, .flow, .dash, .fade'), { autoAlpha: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    for (let p = 1; p <= 5; p++) {
      const g = svg.querySelector(`.ph-${p}`)!;
      tl.addLabel(`p${p}`)
        .to(g.querySelectorAll('.draw:not(.dash):not(.fade)'), { strokeDashoffset: 0, duration: 1, stagger: 0.12 }, `p${p}`)
        .to(g.querySelectorAll('.dash, .fade'), { autoAlpha: 1, duration: 0.6, stagger: 0.1 }, `p${p}`)
        .to(g.querySelectorAll('.lbl, .flow'), { autoAlpha: 1, duration: 0.4, stagger: 0.08 }, `p${p}+=0.5`);
    }
    tl.addLabel('p6').to(photo, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power2.inOut' }, 'p6');

    ScrollTrigger.create({
      trigger: stepsWrap,
      start: 'top 65%',
      end: 'bottom 75%',
      scrub: 0.6,
      animation: tl,
      onUpdate: (self) => bar.style.setProperty('--p', self.progress.toFixed(3)),
    });

    const activate = (i: number) => {
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      svg.dataset.active = String(i + 1);
      num.textContent = String(i + 1).padStart(2, '0');
      name.textContent = steps[i]?.querySelector('h3')?.textContent ?? '';
    };
    activate(0);
    steps.forEach((step, i) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: (self) => self.isActive && activate(i),
        ...(i === 0 ? { onLeaveBack: () => activate(0) } : {}),
      });
    });
  }, root);

  // Fonts/images can change layout heights after init.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });

  return () => {
    window.removeEventListener('load', refresh);
    ctx.revert();
  };
}
