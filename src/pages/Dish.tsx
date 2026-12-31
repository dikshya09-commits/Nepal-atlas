import { useParams } from 'react-router-dom';
import { useTitle } from '@/lib/useTitle';
import NotFound from './NotFound';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import Split from '@/components/ui/Split';
import { SaveButton, SaveText, Sample } from '@/components/ui/bits';
import { DishCard, RestRow } from '@/components/cards/Cards';
import { getDish, getDishes, getRestaurants, destBySlug } from '@/lib/api';
import { dishScene } from '@/lib/visuals';
import { img } from '@/lib/images';


export default function Dish() {
  const { slug = '' } = useParams(); const f = getDish(slug); useTitle(f?.name ?? 'Not found'); if (!f) return <NotFound />;
  const [all, rest] = [getDishes(), getRestaurants()] as const;
  const rs = rest.filter(r => r.dishes.includes(slug)), rel = all.filter(x => x.slug !== slug && x.tags.some(t => f.tags.includes(t))).slice(0, 4);
  return (<>
    <PageHero svg={dishScene(f, '#173D35')} src={img.food(f.slug)} crumbs={[['/food', 'Food'], [null, f.name]]} title={f.name} lead={f.description}>
      <div className="ctas" style={{ marginTop: 22 }}><SaveButton t="f" id={f.slug} name={f.name} /><SaveText t="f" id={f.slug} /></div>
    </PageHero>
    <section className="band"><div className="wrap split2">
      <div><p className="meta">Origin & cultural background</p><p className="lead" style={{ margin: '14px 0 30px' }} data-reveal>{f.origin}</p>
        <h3 className="h3" style={{ marginBottom: 14 }}>Popular in</h3><div className="chips">{f.regions.map(r => <Link key={r} className="chip" href={`/destinations/${r}`}>{destBySlug(r).name}</Link>)}</div></div>
      <aside className="panel"><div className="facts-t" style={{ border: 0 }}><div><span className="meta">Diet</span><b>{f.vegetarian ? 'Vegetarian' : f.vegOption ? 'Meat, with veg versions' : 'Non-vegetarian'}</b></div><div><span className="meta">Approx. price</span><b>{f.price}</b></div><div><span className="meta">Type</span><b>{f.tags.join(', ')}</b></div></div><p className="meta">Prices vary by city and venue — indicative only.</p></aside>
    </div></section>
    <section className="band soft"><div className="wrap"><div className="sec-head"><div><p className="meta">Recommended restaurants</p><Split>{`Where to try ${f.name}`}</Split></div><Sample /></div>
      {rs.length ? <div className="list-rows">{rs.map(r => <RestRow key={r.id} r={r} />)}</div> : <p className="muted">Ask locally — sample listings coming soon.</p>}</div></section>
    {!!rel.length && <section className="band"><div className="wrap"><div className="sec-head"><div><p className="meta">Related dishes</p><Split>You might also like</Split></div></div><div className="grid g4" data-stagger>{rel.map(x => <DishCard key={x.slug} f={x} />)}</div></div></section>}
  </>);
}
