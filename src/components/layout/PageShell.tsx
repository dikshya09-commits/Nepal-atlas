import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { reduced } from '@/lib/motion';

let firstMount = true;
/* Re-mounted on every route change (keyed by pathname in App): scroll to top + curtain wipe. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const c = useRef<HTMLDivElement>(null); const { hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (firstMount || reduced() || !c.current) { firstMount = false; return; }
    const t = gsap.fromTo(c.current, { scaleY: 1, transformOrigin: 'top' }, { scaleY: 0, duration: 0.7, ease: 'power3.out' });
    return () => { t.kill(); };
  }, [hash]);
  return (<>
    <div ref={c} className="curtain" style={{ transform: 'scaleY(0)', transformOrigin: 'top' }} />
    {children}
  </>);
}
