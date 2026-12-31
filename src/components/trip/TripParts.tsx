import Link from '@/lib/link';
import { useRef } from 'react';
import { useTrip } from '@/components/providers/TripProvider';
import Scene from '@/components/ui/Scene';
import { Up, Down, Close, MapIcon } from '@/components/ui/Icons';
import { LoadRoute } from '@/components/ui/bits';
import { TYPE_LABEL, getItem, itemHref, itemPlace, plan } from '@/lib/trip';
import type { TripItemType } from '@/lib/types';
import { usd } from '@/lib/format';
import { catalog, destBySlug } from '@/lib/api';
import { destScene, placeScene, dishScene, hotelScene, expScene } from '@/lib/visuals';

function thumb(t: TripItemType, id: string) {
  const C = catalog;
  if (t === 'd') return destScene(destBySlug(id));
  if (t === 'a') return placeScene(C.attractions.find(x => x.slug === id)!);
  if (t === 'f') return dishScene(C.dishes.find(x => x.slug === id)!);
  if (t === 'h') return hotelScene(C.hotels.find(x => x.id === id)!);
  if (t === 'e') return expScene(C.experiences.find(x => x.id === id)!);
  const r = C.restaurants.find(x => x.id === id)!; return destScene(destBySlug(r.destination), r.id);
}

export function TripSettings({ idp }: { idp: string }) {
  const { trip, set, ready } = useTrip();
  if (!ready) return null;
  return (
    <div className="grid g2" style={{ gap: 12 }}>
      <div className="field"><label htmlFor={idp + 's'}>Start date</label><input className="input" type="date" id={idp + 's'} value={trip.start} onChange={e => set('start', e.target.value)} /></div>
      <div className="field"><label htmlFor={idp + 'e'}>End date</label><input className="input" type="date" id={idp + 'e'} value={trip.end} min={trip.start || undefined} onChange={e => set('end', e.target.value)} /></div>
      <div className="field"><label htmlFor={idp + 'p'}>Travellers</label><input className="input" type="number" min={1} max={20} id={idp + 'p'} value={trip.pax} onChange={e => set('pax', Math.min(20, Math.max(1, +e.target.value || 1)))} /></div>
      <div className="field"><label htmlFor={idp + 'y'}>Travel style</label><select className="input" id={idp + 'y'} value={trip.style} onChange={e => set('style', e.target.value as 'budget' | 'mid' | 'luxury')}><option value="budget">Budget</option><option value="mid">Comfort</option><option value="luxury">Luxury</option></select></div>
    </div>
  );
}
export function TripList() {
  const { trip, remove, step, move } = useTrip();
  const from = useRef<number | null>(null);
  return (<>{(Object.keys(TYPE_LABEL) as TripItemType[]).map(t => {
    const its = trip.items.map((x, i) => ({ ...x, i })).filter(x => x.t === t); if (!its.length) return null;
    return (
      <div key={t}><p className="meta" style={{ marginBottom: 8 }}>{TYPE_LABEL[t]}{t === 'd' ? ' — drag or use arrows to set the order' : ''}</p>
        <div className="grid" style={{ gap: 8 }}>{its.map(x => { const o = getItem(t, x.id); if (!o) return null; const movable = t === 'd';
          return (
            <div key={t + x.id} className="ti" draggable={movable}
              onDragStart={e => { from.current = x.i; e.currentTarget.classList.add('drag'); }} onDragEnd={e => e.currentTarget.classList.remove('drag')}
              onDragOver={e => movable && e.preventDefault()} onDrop={e => { e.preventDefault(); if (from.current !== null) move(from.current, x.i); from.current = null; }}>
              {movable ? <div className="mv"><button onClick={() => step(x.i, -1)} aria-label={`Move ${o.name} earlier`}><Up /></button><button onClick={() => step(x.i, 1)} aria-label={`Move ${o.name} later`}><Down /></button></div> : <span />}
              <Scene svg={thumb(t, x.id)} />
              <Link href={itemHref(t, x.id)}><b>{o.name}</b><span className="meta">{itemPlace(t, o)}</span></Link>
              <button className="rm" onClick={() => remove(t, x.id)} aria-label={`Remove ${o.name}`}><Close /></button>
            </div>); })}</div></div>);
  })}</>);
}
export function Budget() {
  const { trip } = useTrip(); const p = plan(trip); const max = Math.max(...p.rows.map(r => r[1]), 1);
  return (
    <div className="bud">
      {p.rows.map(([k, v]) => <div className="row" key={k}><span>{k}</span><span className="bar"><i style={{ width: `${(v / max) * 100}%` }} /></span><span>{usd(v)}</span></div>)}
      <div className="brk"><div className="tot"><span>Estimated total</span><span>{usd(p.total)}</span></div></div>
      <p className="meta">{p.nights} nights · {p.pax} traveller{p.pax > 1 ? 's' : ''} · rough illustrative estimate in USD, not a quote.</p>
    </div>
  );
}
export function EmptyTrip() {
  return (
    <div className="empty"><MapIcon /><h3 className="h3">Your trip is empty</h3><p className="muted">Tap the heart on any destination, place, dish, stay or experience to collect it here.</p>
      <div className="chips" style={{ justifyContent: 'center' }}><Link className="btn btn-d btn-s" href="/destinations">Browse destinations</Link><LoadRoute slug="classic-7" className="btn btn-g btn-s">Load a sample 7-day trip</LoadRoute></div></div>
  );
}
