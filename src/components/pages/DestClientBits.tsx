import { useEffect, useState } from 'react';
import { useRouter } from '@/lib/nav';
import { HotelCard } from '@/components/cards/Cards';
import { Skeleton } from '@/components/ui/bits';
import { MapSVG } from '@/components/map/NepalMap';
import { useLoading } from './useFilteredList';
import type { Hotel } from '@/lib/types';

export function SubNav({ secs }: { secs: [string, string][] }) {
  const [on, setOn] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) setOn(en.target.id.slice(2)); }), { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach(([k]) => { const el = document.getElementById('s-' + k); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [secs]);
  return <nav className="subnav" aria-label="On this page"><div className="wrap scroll">{secs.map(([k, n]) => <button key={k} className={on === k ? 'on' : ''} onClick={() => document.getElementById('s-' + k)?.scrollIntoView({ behavior: 'smooth' })}>{n}</button>)}</div></nav>;
}
export function JumpButton({ to, children, className = 'btn btn-g', style }: { to: string; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <button className={className} style={style} onClick={() => document.getElementById('s-' + to)?.scrollIntoView({ behavior: 'smooth' })}>{children}</button>;
}
export function StayTabs({ all, lux, bud }: { all: Hotel[]; lux: Hotel[]; bud: Hotel[] }) {
  const [tab, setTab] = useState<'all' | 'lux' | 'bud'>('all'); const list = tab === 'lux' ? lux : tab === 'bud' ? bud : all;
  const { loading, box } = useLoading([tab]);
  return (<>
    <div className="chips" style={{ marginBottom: 22 }}>
      <button className="chip" aria-pressed={tab === 'all'} onClick={() => setTab('all')}>All ({all.length})</button>
      <button className="chip" aria-pressed={tab === 'lux'} onClick={() => setTab('lux')}>Best hotels & resorts ({lux.length})</button>
      <button className="chip" aria-pressed={tab === 'bud'} onClick={() => setTab('bud')}>Budget & homestays ({bud.length})</button>
    </div>
    <div ref={box}>{loading ? <Skeleton /> : list.length ? <div className="grid g3">{list.map(h => <HotelCard key={h.id} h={h} />)}</div> : <p className="muted">No sample listings in this category yet.</p>}</div>
  </>);
}
export function DestMap({ current }: { current: string }) {
  const router = useRouter();
  return <div className="map"><MapSVG selected={current} onPick={s => s !== current && router.push(`/destinations/${s}`)} /></div>;
}
