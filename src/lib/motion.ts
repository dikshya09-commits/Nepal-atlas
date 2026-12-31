/* Page-level motion (GSAP + ScrollTrigger). Runs after every route change from components/layout/Motion.tsx. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const motionState = { introDelay: 0 };
export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function animatePage(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  if (reduced()) return null;
  const delay = motionState.introDelay; motionState.introDelay = 0;
  return gsap.context(() => {
    root.querySelectorAll<HTMLElement>('.split').forEach(el => {
      const ws = el.querySelectorAll('.w>span'); const inHero = !!el.closest('.hero,.phero');
      const v: gsap.TweenVars = { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.06, delay: inHero ? delay + 0.1 : 0 };
      if (!inHero) v.scrollTrigger = { trigger: el, start: 'top 88%' };
      gsap.from(ws, v);
    });
    root.querySelectorAll<HTMLElement>('[data-hero]').forEach((el, i) => { if (!el.classList.contains('split')) gsap.from(el, { y: 30, opacity: 0, duration: 1, delay: delay + 0.35 + i * 0.1, ease: 'power3.out' }); });
    root.querySelectorAll<HTMLElement>('.phero .lead,.phero .meta,.phero .ctas').forEach((el, i) => gsap.from(el, { y: 24, opacity: 0, duration: 0.9, delay: 0.25 + i * 0.08, ease: 'power3.out' }));
    root.querySelectorAll<SVGElement>('.phero>.scene svg').forEach(s => {
      gsap.fromTo(s, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: 'power2.out' });
      gsap.to(s, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: s.closest('.phero'), start: 'top top', end: 'bottom top', scrub: true } });
    });
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { if (!el.closest('.hero')) gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }); });
    root.querySelectorAll<HTMLElement>('.mask').forEach(el => gsap.fromTo(el, { clipPath: 'inset(14% 8% 14% 8% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 45%', scrub: true } }));
    root.querySelectorAll<HTMLElement>('[data-stagger]').forEach(g => {
      const kids = Array.from(g.children); gsap.set(kids, { opacity: 0, y: 34 });
      ScrollTrigger.create({ trigger: g, start: 'top 90%', once: true, onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }) });
    });
  }, root);
}
export function staggerIn(el: HTMLElement | null) {
  if (!el || reduced()) return;
  gsap.from(el.querySelectorAll('.card,.lr'), { y: 24, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', clearProps: 'all' });
}
