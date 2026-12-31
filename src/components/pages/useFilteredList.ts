import { useEffect, useRef, useState } from 'react';
import { staggerIn, reduced } from '@/lib/motion';

/* Shows a short skeleton when filters change, then staggers the new results in. */
export function useLoading(deps: unknown[]) {
  const [loading, setLoading] = useState(false); const first = useRef(true); const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced()) return;
    setLoading(true); const t = setTimeout(() => { setLoading(false); requestAnimationFrame(() => staggerIn(box.current)); }, 240);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return { loading, box };
}
