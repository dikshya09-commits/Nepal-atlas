import { useSearchParams } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { DishCard } from '@/components/cards/Cards';
import { Chips, Empty, Skeleton } from '@/components/ui/bits';
import { useLoading } from './useFilteredList';
import type { Dish, Destination } from '@/lib/types';

export default function FoodClient({ dishes, dests }: { dishes: Dish[]; dests: Destination[] }) {
  const sp = useSearchParams(); const INIT = { diet: 'All', city: '', q: '' };
  const [f, setF] = useState({ ...INIT, city: sp.get('city') || '' });
  useEffect(() => { setF(p => ({ ...p, city: sp.get('city') || '' })); }, [sp]);
  const q = f.q.toLowerCase();
  const res = dishes.filter(x => (f.diet === 'All' || (f.diet === 'Vegetarian' ? x.vegetarian || x.vegOption : !x.vegetarian)) && (!f.city || x.regions.includes(f.city)) && (!q || (x.name + x.description + x.tags.join(' ')).toLowerCase().includes(q)));
  const { loading, box } = useLoading([f.diet, f.city, f.q]);
  const city = dests.find(d => d.slug === f.city);
  return (
    <section className="band tight"><div className="wrap">
      <div style={{ marginBottom: 18 }}><Chips list={['All', 'Vegetarian', 'Non-vegetarian']} value={f.diet} onPick={diet => setF({ ...f, diet })} /></div>
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="fc">Popular in city</label><select className="input" id="fc" value={f.city} onChange={e => setF({ ...f, city: e.target.value })}><option value="">Any city</option>{dests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
        <div className="field"><label htmlFor="fq">Search dishes</label><input className="input" id="fq" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} placeholder="e.g. dumpling, festival" /></div>
      </form>
      <div className="count"><span className="meta">{res.length} dish{res.length === 1 ? '' : 'es'}{city ? ` popular in ${city.name}` : ''}</span><span className="meta">Prices are approximate local ranges, NPR.</span></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="grid g3">{res.map(x => <DishCard key={x.slug} f={x} />)}</div> : <Empty msg="No dish matches — try another city or diet." onReset={() => setF(INIT)} />}</div>
    </div></section>
  );
}
