import { usePathname } from '@/lib/nav';
import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animatePage, reduced } from '@/lib/motion';

/* Runs page reveals after each navigation, plus global cursor / tilt / magnetic effects (desktop only). */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    let ctx: ReturnType<typeof animatePage> = null;
    const t = setTimeout(() => { const main = document.getElementById('main'); if (main) ctx = animatePage(main); ScrollTrigger.refresh(); }, 60);
    return () => { clearTimeout(t); ctx?.revert(); };
  }, [path]);

  useEffect(() => {
    const fine = matchMedia('(pointer: fine)').matches; if (!fine || reduced()) return;
    const c = document.getElementById('cur'), r = document.getElementById('curR'); if (!c || !r) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0; let tilt: HTMLElement | null = null, mag: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; c.style.transform = `translate(${x}px,${y}px)`;
      const t = e.target as HTMLElement; r.classList.toggle('big', !!t.closest('a,button,.mk,select,input,[role=button]'));
      const tl = t.closest<HTMLElement>('.tilt'); if (tilt && tilt !== tl) tilt.style.transform = ''; tilt = tl;
      if (tl) { const b = tl.getBoundingClientRect(); tl.style.transform = `perspective(900px) rotateY(${((x - b.left) / b.width - 0.5) * 6}deg) rotateX(${-((y - b.top) / b.height - 0.5) * 6}deg)`; }
      const mg = t.closest<HTMLElement>('.mag'); if (mag && mag !== mg) mag.style.transform = ''; mag = mg;
      if (mg) { const b = mg.getBoundingClientRect(); mg.style.transform = `translate(${(x - b.left - b.width / 2) * 0.25}px,${(y - b.top - b.height / 2) * 0.35}px)`; }
    };
    const loop = () => { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; r.style.transform = `translate(${rx}px,${ry}px)`; raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive: true }); loop();
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
