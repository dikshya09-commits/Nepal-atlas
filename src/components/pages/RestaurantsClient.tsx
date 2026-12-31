import { useSearchParams } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { RestRow } from '@/components/cards/Cards';
import { Empty, Sample, Skeleton } from '@/components/ui/bits';
import { useLoading } from './useFilteredList';
import type { Restaurant, Destination, Dish } from '@/lib/types';

export default function RestaurantsClient({ items, dests, dishes }: { items: Restaurant[]; dests: Destination[]; dishes: Dish[] }) {
  const sp = useSearchParams(); const INIT = { city: '', cuisine: '', tier: '', dish: '' };
  const [f, setF] = useState({ ...INIT, city: sp.get('city') || '' });
  useEffect(() => { setF(p => ({ ...p, city: sp.get('city') || '' })); }, [sp]);
  const cuis = [...new Set(items.map(r => r.cuisine))].sort();
  const res = items.filter(x => (!f.city || x.destination === f.city) && (!f.cuisine || x.cuisine === f.cuisine) && (!f.tier || x.priceTier === f.tier) && (!f.dish || x.dishes.includes(f.dish)));
  const { loading, box } = useLoading([f.city, f.cuisine, f.tier, f.dish]);
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <section className="band tight"><div className="wrap">
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="rc">City</label><select className="input" id="rc" value={f.city} onChange={up('city')}><option value="">All cities</option>{dests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
        <div className="field"><label htmlFor="ru">Cuisine</label><select className="input" id="ru" value={f.cuisine} onChange={up('cuisine')}><option value="">Any cuisine</option>{cuis.map(c => <option key={c}>{c}</option>)}</select></div>
        <div className="field"><label htmlFor="rt">Price</label><select className="input" id="rt" value={f.tier} onChange={up('tier')}><option value="">Any price</option><option value="$">$ — budget</option><option value="$$">$$ — mid-range</option><option value="$$$">$$$ — special</option></select></div>
        <div className="field"><label htmlFor="rd">Serves dish</label><select className="input" id="rd" value={f.dish} onChange={up('dish')}><option value="">Any dish</option>{dishes.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></div>
      </form>
      <div className="count"><span className="meta">{res.length} restaurant{res.length === 1 ? '' : 's'}</span><Sample /></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="list-rows">{res.map(r => <RestRow key={r.id} r={r} />)}</div> : <Empty msg="No restaurants match these filters." onReset={() => setF(INIT)} />}</div>
    </div></section>
  );
}
