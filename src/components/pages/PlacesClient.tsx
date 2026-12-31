import { useSearchParams } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { PlaceCard } from '@/components/cards/Cards';
import { Chips, Empty, Skeleton } from '@/components/ui/bits';
import { useLoading } from './useFilteredList';
import type { Attraction, Destination } from '@/lib/types';
import { MON, monthsOf } from '@/lib/format';

const INIT = { cat: 'All', dest: '', budget: '', month: '', type: '' };
export default function PlacesClient({ items, cats, dests }: { items: Attraction[]; cats: string[]; dests: Destination[] }) {
  const sp = useSearchParams(); const [f, setF] = useState({ ...INIT, dest: sp.get('dest') || '' });
  useEffect(() => { setF(p => ({ ...p, dest: sp.get('dest') || '' })); }, [sp]);
  const res = items.filter(a => (f.cat === 'All' || a.category === f.cat) && (!f.dest || a.destination === f.dest) && (!f.budget || a.budget === f.budget) && (!f.type || a.type === f.type) && (!f.month || monthsOf(a.season).includes(+f.month)));
  const { loading, box } = useLoading([f.cat, f.dest, f.budget, f.month, f.type]);
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <section className="band tight"><div className="wrap">
      <div style={{ marginBottom: 18 }}><Chips list={['All', ...cats]} value={f.cat} onPick={cat => setF({ ...f, cat })} /></div>
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="pd">Destination</label><select className="input" id="pd" value={f.dest} onChange={up('dest')}><option value="">All destinations</option>{dests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
        <div className="field"><label htmlFor="pb">Budget</label><select className="input" id="pb" value={f.budget} onChange={up('budget')}><option value="">Any budget</option>{['Free', 'Low', 'Mid', 'High'].map(x => <option key={x}>{x}</option>)}</select></div>
        <div className="field"><label htmlFor="pm">Best season</label><select className="input" id="pm" value={f.month} onChange={up('month')}><option value="">Any month</option>{MON.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
        <div className="field"><label htmlFor="pt">Experience type</label><select className="input" id="pt" value={f.type} onChange={up('type')}><option value="">Any type</option>{['Nature', 'Culture', 'Spiritual', 'Adventure'].map(x => <option key={x}>{x}</option>)}</select></div>
      </form>
      <div className="count"><span className="meta">{res.length} place{res.length === 1 ? '' : 's'}</span><button className="link" onClick={() => setF(INIT)}>Reset</button></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="grid g3">{res.map(a => <PlaceCard key={a.slug} a={a} />)}</div> : <Empty msg="No places match all these filters." onReset={() => setF(INIT)} />}</div>
    </div></section>
  );
}
