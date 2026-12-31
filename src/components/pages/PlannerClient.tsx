import Link from '@/lib/link';
import { useTrip } from '@/components/providers/TripProvider';
import { useUI } from '@/components/providers/UIProvider';
import { TripSettings, TripList, Budget, EmptyTrip } from '@/components/trip/TripParts';
import { DestCard } from '@/components/cards/Cards';
import { MapSVG } from '@/components/map/NepalMap';
import { plan, getItem, itemHref } from '@/lib/trip';
import { addDays, nice, usd } from '@/lib/format';
import { destBySlug, catalog } from '@/lib/api';

export default function PlannerClient() {
  const { trip, ready, clear } = useTrip(); const { modal, closeModal } = useUI();
  if (!ready) return <div className="skel" style={{ aspectRatio: '3/1' }} />;
  if (!trip.items.length) return (<>
    <EmptyTrip />
    <div className="sec-head" style={{ marginTop: 56 }}><div><p className="meta">Need ideas?</p><h2 className="h2">Popular starting points</h2></div></div>
    <div className="grid g3">{['kathmandu', 'pokhara', 'chitwan'].map(id => <DestCard key={id} d={destBySlug(id)} />)}</div>
  </>);
  const p = plan(trip); let day = 1;
  const dishes = trip.items.filter(i => i.t === 'f').map(i => catalog.dishes.find(f => f.slug === i.id)).filter(Boolean);
  const confirmClear = () => modal(<div className="pad"><h3 className="h3">Clear your whole trip?</h3><p className="muted">This removes all {trip.items.length} saved items and your dates. It cannot be undone.</p>
    <div className="ctas"><button className="btn btn-p" onClick={() => { clear(); closeModal(); }}>Clear trip</button><button className="btn btn-g" onClick={closeModal}>Cancel</button></div></div>);
  return (
    <div className="split2">
      <div className="grid" style={{ gap: 40 }}>
        <div><p className="meta" style={{ marginBottom: 12 }}>Trip details</p><TripSettings idp="pl" /></div>
        <div className="grid" style={{ gap: 22 }}><TripList /></div>
        <div><p className="meta" style={{ marginBottom: 6 }}>Your itinerary</p><h2 className="h2" style={{ marginBottom: 24 }}>{p.nights} nights across {p.ds.length} destination{p.ds.length > 1 ? 's' : ''}</h2>
          <div className="tl">{p.alloc.map(a => { const d = destBySlug(a.id), from = day, to = day + a.n - 1; day += a.n;
            const items = trip.items.filter(i => i.t !== 'd').map(i => ({ t: i.t, id: i.id, o: getItem(i.t, i.id) })).filter(x => x.o?.destination === a.id);
            return <div key={a.id}><b>Day {from}{to > from ? `–${to}` : ''} · {d.name}</b><p className="meta">{a.n} night{a.n > 1 ? 's' : ''}{p.start ? ` · ${nice(addDays(p.start, from - 1))} – ${nice(addDays(p.start, to))}` : ''}</p>
              <p className="muted" style={{ marginTop: 6 }}>{items.length ? items.map((x, k) => <span key={x.t + x.id}>{k ? ' · ' : ''}<Link href={itemHref(x.t, x.id)}>{x.o!.name}</Link></span>) : `Suggested: ${d.itinerary[0].text}`}</p></div>; })}
            <div><b>Day {day} · Depart</b><p className="muted">Return to Kathmandu for your onward flight.</p></div></div>
          {!!dishes.length && <p className="muted">Dishes to try along the way: {dishes.map((f, k) => <span key={f!.slug}>{k ? ', ' : ''}<Link href={`/food/${f!.slug}`}>{f!.name}</Link></span>)}.</p>}</div>
        <div><p className="meta" style={{ marginBottom: 12 }}>Route</p><div className="map"><MapSVG route={p.ds} /></div></div>
      </div>
      <aside className="panel sticky"><p className="meta">Estimated budget</p><h3 className="h2" style={{ fontSize: 44 }}>{usd(p.total)}</h3><Budget />
        <button className="btn btn-g btn-s" onClick={confirmClear} style={{ justifySelf: 'start' }}>Clear trip</button></aside>
    </div>
  );
}
