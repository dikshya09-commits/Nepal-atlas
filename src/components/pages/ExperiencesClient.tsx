import { useSearchParams } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { ExpCard, ExpModal } from '@/components/cards/Cards';
import { Chips, Empty, Skeleton } from '@/components/ui/bits';
import { useUI } from '@/components/providers/UIProvider';
import { useLoading } from './useFilteredList';
import type { Experience, Destination } from '@/lib/types';

const INIT = { cat: 'All', dest: '', dur: '' };
export default function ExperiencesClient({ items, cats, dests }: { items: Experience[]; cats: string[]; dests: Destination[] }) {
  const sp = useSearchParams(); const { modal } = useUI(); const [f, setF] = useState(INIT);
  useEffect(() => { const id = sp.get('open'); const e = id && items.find(x => x.id === id); if (e) setTimeout(() => modal(<ExpModal e={e} />), 400); }, [sp, items, modal]);
  const res = items.filter(e => (f.cat === 'All' || e.category === f.cat) && (!f.dest || e.destination === f.dest) && (!f.dur || (f.dur === 'short' ? !/days/.test(e.duration) : /days/.test(e.duration))));
  const { loading, box } = useLoading([f.cat, f.dest, f.dur]);
  return (
    <section className="band tight"><div className="wrap">
      <div style={{ marginBottom: 18 }}><Chips list={['All', ...cats]} value={f.cat} onPick={cat => setF({ ...f, cat })} /></div>
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="ed">Destination</label><select className="input" id="ed" value={f.dest} onChange={e => setF({ ...f, dest: e.target.value })}><option value="">All destinations</option>{dests.map(d => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
        <div className="field"><label htmlFor="eu">Duration</label><select className="input" id="eu" value={f.dur} onChange={e => setF({ ...f, dur: e.target.value })}><option value="">Any length</option><option value="short">A day or less</option><option value="multi">Multi-day</option></select></div>
      </form>
      <div className="count"><span className="meta">{res.length} experience{res.length === 1 ? '' : 's'}</span><button className="link" onClick={() => setF(INIT)}>Reset</button></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="mosaic">{res.map((e, i) => <ExpCard key={e.id} e={e} className={i % 7 === 0 ? 'w4' : i % 7 >= 5 ? 'w3' : ''} />)}</div> : <Empty msg="Nothing matches — try another category or destination." onReset={() => setF(INIT)} />}</div>
    </div></section>
  );
}
