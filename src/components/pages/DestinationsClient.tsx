import { useSearchParams } from '@/lib/nav';
import { useEffect, useState } from 'react';
import { DestCard } from '@/components/cards/Cards';
import { Empty, Skeleton } from '@/components/ui/bits';
import { useLoading } from './useFilteredList';
import type { Destination, Region } from '@/lib/types';
import { MON } from '@/lib/format';

export default function DestinationsClient({ dests, regions }: { dests: Destination[]; regions: Region[] }) {
  const sp = useSearchParams();
  const [f, setF] = useState({ q: '', region: sp.get('region') || '', exp: '', month: '' });
  useEffect(() => { setF(p => ({ ...p, region: sp.get('region') || '' })); }, [sp]);
  const allExp = [...new Set(dests.flatMap(d => d.experiences))].sort();
  const q = f.q.toLowerCase();
  const res = dests.filter(d => (!f.region || d.region === f.region) && (!f.exp || d.experiences.includes(f.exp)) && (!f.month || d.bestMonths.includes(+f.month)) && (!q || (d.name + d.short + d.region).toLowerCase().includes(q)));
  const { loading, box } = useLoading([f.region, f.exp, f.month, f.q]);
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const reset = () => setF({ q: '', region: '', exp: '', month: '' });
  return (
    <section className="band tight"><div className="wrap">
      <form className="fbar" onSubmit={e => e.preventDefault()}>
        <div className="field"><label htmlFor="dq">Search</label><input className="input" id="dq" value={f.q} onChange={up('q')} placeholder="Name or keyword" /></div>
        <div className="field"><label htmlFor="dr">Region</label><select className="input" id="dr" value={f.region} onChange={up('region')}><option value="">All regions</option>{regions.map(r => <option key={r.name}>{r.name}</option>)}</select></div>
        <div className="field"><label htmlFor="de">Experience</label><select className="input" id="de" value={f.exp} onChange={up('exp')}><option value="">Any experience</option>{allExp.map(x => <option key={x}>{x}</option>)}</select></div>
        <div className="field"><label htmlFor="dm">Travel month</label><select className="input" id="dm" value={f.month} onChange={up('month')}><option value="">Any month</option>{MON.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
      </form>
      <div className="count"><span className="meta">{res.length} of {dests.length} destinations</span><button className="link" onClick={reset}>Reset</button></div>
      <div ref={box}>{loading ? <Skeleton /> : res.length ? <div className="mosaic">{res.map((d, i) => <DestCard key={d.slug} d={d} className={[0, 7].includes(i % 8) ? 'w4' : [4, 5].includes(i % 8) ? 'w3' : ''} />)}</div> : <Empty msg="Try another region, month or experience." onReset={reset} />}</div>
    </div></section>
  );
}
