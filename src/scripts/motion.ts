// Signature motion (GSAP). Loaded on every page; skipped entirely under prefers-reduced-motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const root = document.documentElement;
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('no-motion');
} else {
  gsap.registerPlugin(ScrollTrigger);
  const rtl = root.dir === 'rtl';

  // 1. Page-load entrance: one orchestrated sequence in the hero / page header.
  const enter = gsap.utils.toArray<HTMLElement>('[data-enter]');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const paths = gsap.utils.toArray<SVGGeometryElement>('.hero .rings path, .hero .rings circle');
  if (paths.length) {
    paths.forEach((p) => p.setAttribute('pathLength', '1'));
    gsap.set(paths, { strokeDasharray: 1 });
    tl.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: 0.12, ease: 'power2.inOut' }, 0);
  }
  if (enter.length) tl.fromTo(enter, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09, clearProps: 'transform' }, 0.1);
  const shield = document.querySelector('.shield');
  if (shield) tl.fromTo(shield, { autoAlpha: 0, scale: 0.82, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.1, ease: 'back.out(1.4)' }, 0.25);
  gsap.utils.toArray('.float-dot').forEach((d, i) => gsap.to(d as Element, { y: i % 2 ? 14 : -14, duration: 2.4 + i * 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut' }));

  // 2. Subtle parallax on the hero shield, desktop only.
  const mm = gsap.matchMedia();
  mm.add('(min-width: 821px)', () => {
    if (document.querySelector('.hero-stage')) gsap.to('.hero-stage', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  // 3. Dealt scroll moments: the service journey line draws as you scroll; the drain pipe clears once.
  mm.add('(min-width: 821px)', () => { const l = document.querySelector('.steps .line'); if (l) gsap.fromTo(l, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: true } }); });
  mm.add('(max-width: 820px)', () => { const l = document.querySelector('.steps .line'); if (l) gsap.fromTo(l, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 60%', scrub: true } }); });
  const clear = document.querySelector('.good .pipe .solid');
  if (clear) { clear.setAttribute('pathLength', '1'); gsap.set(clear, { strokeDasharray: 1 }); gsap.fromTo(clear, { strokeDashoffset: rtl ? -1 : 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.drain-grid', start: 'top 70%', once: true } }); }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
