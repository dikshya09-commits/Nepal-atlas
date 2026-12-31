import Link from '@/lib/link';
import { useEffect, useRef, useState } from 'react';
import { useUI } from '@/components/providers/UIProvider';
import { KINDS, search, type Hit } from '@/lib/search';
import { HitThumb } from './HitThumb';
import { Search, Close } from '@/components/ui/Icons';

export function Highlight({ text, q }: { text: string; q: string }) {
  const words = q.split(/\s+/).filter(w => w.length > 1).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!words.length) return <>{text}</>;
  const re = new RegExp(`(${words.join('|')})`, 'gi');
  return <>{text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))}</>;
}
export function HitRow({ e, q, onGo }: { e: Hit; q: string; onGo?: () => void }) {
  return <Link className="res" href={e.href} onClick={onGo}><HitThumb e={e} /><span><b><Highlight text={e.name} q={q} /></b><span className="meta">{e.sub.slice(0, 110)}</span></span><span className="tag">{e.k}</span></Link>;
}
export default function SearchOverlay() {
  const { searchOpen, closeSearch, searchSeed } = useUI();
  const [q, setQ] = useState(''); const [kind, setKind] = useState('All'); const inp = useRef<HTMLInputElement>(null);
  useEffect(() => { if (searchOpen) { setQ(searchSeed.q); setKind(searchSeed.kind); setTimeout(() => inp.current?.focus(), 60); } }, [searchOpen, searchSeed]);
  const res = q.trim() ? search(q.trim(), kind) : [];
  const groups: Record<string, Hit[]> = {}; res.slice(0, 40).forEach(e => (groups[e.k] = groups[e.k] || []).push(e));
  return (
    <div className={`so${searchOpen ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Search Nepal Atlas">
      <div className="head"><div className="wrap"><span style={{ width: 26 }}><Search /></span>
        <input ref={inp} value={q} onChange={e => setQ(e.target.value)} placeholder="Search cities, places, dishes, stays…" autoComplete="off" aria-label="Search" />
        <button className="x" onClick={closeSearch} aria-label="Close search"><Close /></button></div></div>
      <div className="body"><div className="wrap">
        <div className="chips">{KINDS.map(k => <button key={k} className="chip" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
        {!q.trim() ? <div className="res-g"><h4>Popular searches</h4><div className="chips">{['Pokhara', 'Momo', 'Trekking', 'Temples', 'Chitwan safari', 'Heritage stay', 'Lakes', 'Newari'].map(s => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}</div></div>
          : !res.length ? <div className="empty" style={{ marginTop: 28 }}><h3 className="h3">Nothing found for “{q}”</h3><p className="muted">Try a city (Kathmandu), a dish (momo) or an activity (rafting).</p></div>
          : <><p className="meta" style={{ marginTop: 20 }}>{res.length} result{res.length > 1 ? 's' : ''}</p>
            {Object.entries(groups).map(([k, es]) => <div className="res-g" key={k}><h4>{k}</h4>{es.map(e => <HitRow key={e.k + e.id} e={e} q={q} onGo={closeSearch} />)}</div>)}</>}
      </div></div>
    </div>
  );
}
