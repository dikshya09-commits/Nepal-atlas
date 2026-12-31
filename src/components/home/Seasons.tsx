import { useState } from 'react';
import { Months } from '@/components/ui/bits';
import Split from '@/components/ui/Split';
import type { Destination } from '@/lib/types';

export default function Seasons({ items }: { items: Destination[] }) {
  const [id, setId] = useState('pokhara'); const d = items.find(x => x.slug === id)!;
  return (
    <section className="band"><div className="wrap">
      <div className="sec-head"><div><p className="meta">When to go</p><Split>Every destination has its season</Split></div>
        <div className="field" style={{ minWidth: 220 }}><label htmlFor="wsel">Destination</label><select className="input" id="wsel" value={id} onChange={e => setId(e.target.value)}>{items.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></div></div>
      <div data-reveal><Months best={d.bestMonths} /><p className="muted" style={{ marginTop: 14 }}>{d.name}: {d.bestText}. {d.tips[d.tips.length - 1]}</p></div>
    </div></section>
  );
}
