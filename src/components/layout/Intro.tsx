import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motionState, reduced } from '@/lib/motion';

/* Logo + mist opening, shown once per browser session. */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null); const [show, setShow] = useState(true);
  useEffect(() => {
    let seen = false; try { seen = sessionStorage.getItem('atlas-intro') === '1'; sessionStorage.setItem('atlas-intro', '1'); } catch {}
    if (seen || reduced() || !ref.current) { setShow(false); return; }
    motionState.introDelay = 1.6;
    const L = ref.current;
    const tl = gsap.timeline({ onComplete: () => setShow(false) })
      .from(L.querySelectorAll('.logo svg path'), { strokeDasharray: 200, strokeDashoffset: 200, duration: 1, ease: 'power2.inOut' })
      .from(L.querySelector('.wm'), { letterSpacing: '.8em', opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.15)
      .to(L.querySelector('.bar i'), { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.2)
      .to(L.querySelector('.logo'), { y: -30, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.15)
      .to(L, { opacity: 0, duration: 0.6, ease: 'power2.out' }, 1.3);
    return () => { tl.kill(); };
  }, []);
  if (!show) return null;
  return (
    <div className="loader" ref={ref} aria-hidden="true"><div className="mist" /><div className="logo">
      <svg viewBox="0 0 64 64" fill="none"><path d="M4 50 L24 18 L32 30 L40 14 L60 50Z" stroke="#D9A441" strokeWidth="2" strokeLinejoin="round" /><path d="M34 26 L40 14 L46 26" stroke="#F7F5EF" strokeWidth="2" /></svg>
      <div className="wm">NEPAL ATLAS</div><div className="bar"><i /></div></div></div>
  );
}
