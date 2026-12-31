import { useState } from 'react';
import { HotelCard } from '@/components/cards/Cards';
import { Chips, Empty, Skeleton } from '@/components/ui/bits';
import { useLoading } from './useFilteredList';
import type { Hotel, Destination } from '@/lib/types';
import { usd } from '@/lib/format';

const INIT = { cat: 'All', dest: '', max: 400, sort: 'rec' };
export default function HotelsClient({ items, cats, dests }: { items: Hotel[]; cats: string[]; dests: Destination[] }) {
  const [f, setF] = useState(INIT); const [maxDraft, setMaxDraft] = useState(400);
  let res = items.filter(h => (f.cat === 'All' || h.category === f.cat) && (!f.dest || h.destination === f.dest) && h.priceFrom <= f.max);
  if (f.sort === 'low') res = [...res].sort((a, b) => a.priceFrom - b.priceFrom);
  if (f.sort === 'high') res = [...res].sort((a, b) => b.priceFrom - a.priceFrom);
  if (f.sort === 'rate') res = [...res].sort((a, b) => b.rating - a.rating);
  const { loading, box } = useLoading([f.cat, f.dest, f.max, f.sort]);
  const reset = () => { setF(INIT); setMaxDraft(400); };
  return (
    <section className="band tight"><div className="wrap">
      <div style={{ marginBottom: 18 }}><Chips list={['All', ...cats]} value={f.cat} onPick={cat => setF({ ...f, cat })} /></div>
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="hd">Destination</label><select className="input" id="hd" value={f.dest} onChange={e => setF({ ...f, dest: e.target.value })}><option value="">All destinations</option>{dests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
        <div className="field"><label htmlFor="hm">Max price per night: {usd(maxDraft)}</label><input type="range" id="hm" min={10} max={400} step={10} value={maxDraft} onChange={e => setMaxDraft(+e.target.value)} onPointerUp={() => setF({ ...f, max: maxDraft })} onKeyUp={() => setF({ ...f, max: maxDraft })} style={{ accentColor: 'var(--terra)', minHeight: 46 }} /></div>
        <div className="field"><label htmlFor="hs2">Sort by</label><select className="input" id="hs2" value={f.sort} onChange={e => setF({ ...f, sort: e.target.value })}><option value="rec">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rate">Rating</option></select></div>
      </form>
      <div className="count"><span className="meta">{res.length} stay{res.length === 1 ? '' : 's'} up to {usd(f.max)} / night</span><span className="meta">Ratings and prices are illustrative, not live availability.</span></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="grid g3">{res.map(h => <HotelCard key={h.id} h={h} />)}</div> : <Empty msg="No stays match — raise the price limit or change category." onReset={reset} />}</div>
    </div></section>
  );
}
