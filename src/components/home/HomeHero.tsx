import Link from '@/lib/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import Hero3D from './Hero3D';
import { HitRow } from '@/components/layout/SearchOverlay';
import { useUI } from '@/components/providers/UIProvider';
import { KINDS, search } from '@/lib/search';
import { destScene } from '@/lib/visuals';
import { destBySlug } from '@/lib/api';
import { img } from '@/lib/images';

export default function HomeHero() {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const onReady = useCallback((ok: boolean) => setWebgl(ok), []);
  const { openSearch } = useUI(); const [q, setQ] = useState(''); const [kind, setKind] = useState('All'); const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { const f = (e: MouseEvent) => { if (!form.current?.contains(e.target as Node)) setOpen(false); }; document.addEventListener('click', f); return () => document.removeEventListener('click', f); }, []);
  const all = q.trim() ? search(q.trim(), kind) : [];
  return (
    <section className="hero" id="hero">
      <div className="bg" style={webgl ? { background: 'linear-gradient(180deg,#5d7f99 0%,#b9c9d1 45%,#e7d6bc 100%)' } : undefined}>
        {!webgl && <Scene svg={destScene(destBySlug('everest'), 'hero')} src={webgl === false ? img.homeHero : undefined} alt="Himalayan landscape" priority sizes="100vw" />}
      </div>
      <Hero3D onReady={onReady} />
      <div className="shade" />
      <div className="wrap in">
        <p className="meta" style={{ color: 'rgba(255,255,255,.8)' }} data-hero>Nepal Atlas — Discover every side of Nepal</p>
        <Split as="h1" className="display">{'Find your\nown Nepal.'}</Split>
        <p className="lead" data-hero>From the highest Himalayan peaks to ancient cities, peaceful lakes and unforgettable food experiences. Discover Nepal your way.</p>
        <div className="ctas" data-hero><Link className="btn btn-p mag" href="/explore">Explore Nepal</Link><Link className="btn btn-g mag" href="/planner" style={{ color: '#fff' }}>Plan your journey</Link></div>
        <form className="hs" ref={form} data-hero role="search" onSubmit={e => { e.preventDefault(); setOpen(false); openSearch(q.trim(), kind); }}>
          <div className="f"><label htmlFor="hq">Where or what</label><input id="hq" value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} placeholder="Try Pokhara, momo, rafting…" autoComplete="off" /></div>
          <div className="f"><label htmlFor="hk">Category</label><select id="hk" value={kind} onChange={e => { setKind(e.target.value); setOpen(true); }}>{KINDS.map(k => <option key={k}>{k}</option>)}</select></div>
          <button className="btn btn-p" type="submit">Search</button>
          <div className={`hs-res${open && q.trim() ? ' on' : ''}`}>
            {all.length ? <>{all.slice(0, 6).map(e => <HitRow key={e.k + e.id} e={e} q={q} />)}<button className="link" style={{ margin: 10 }} type="submit">See all {all.length} results →</button></>
              : <p className="muted" style={{ padding: 14 }}>No matches — try “lake” or “Newari”.</p>}
          </div>
        </form>
      </div>
      <div className="coords">28.3949° N<br />84.1240° E<br />59 m → 8,849 m</div>
    </section>
  );
}
