import { useParams } from 'react-router-dom';
import { useTitle } from '@/lib/useTitle';
import NotFound from './NotFound';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import Split from '@/components/ui/Split';
import { SaveButton, SaveText } from '@/components/ui/bits';
import { PlaceCard } from '@/components/cards/Cards';
import { MapSVG } from '@/components/map/NepalMap';
import { pj } from '@/lib/geo';
import { getAttraction, getAttractions, destBySlug } from '@/lib/api';
import { placeScene } from '@/lib/visuals';
import { img } from '@/lib/images';


export default function Place() {
  const { slug = '' } = useParams(); const a = getAttraction(slug); useTitle(a?.name ?? 'Not found'); if (!a) return <NotFound />;
  const d = destBySlug(a.destination); const all = getAttractions();
  const near = all.filter(x => x.slug !== slug).map(x => ({ x, k: Math.hypot(x.coords[0] - a.coords[0], x.coords[1] - a.coords[1]) })).sort((p, q) => p.k - q.k).slice(0, 3).map(o => o.x);
  const [mx, my] = pj(...a.coords);
  return (<>
    <PageHero svg={placeScene(a)} src={img.place(a.slug)} crumbs={[['/places', 'Places'], [`/destinations/${d.slug}`, d.name], [null, a.name]]} title={a.name} lead={`${a.category} · ${d.name}`}>
      <div className="ctas" style={{ marginTop: 22 }}><SaveButton t="a" id={a.slug} name={a.name} /><SaveText t="a" id={a.slug} /></div>
    </PageHero>
    <section className="band"><div className="wrap split2">
      <div><p className="meta">About</p><p className="lead" style={{ margin: '14px 0 32px' }} data-reveal>{a.description}</p>
        <h3 className="h3" style={{ marginBottom: 12 }}>How to reach</h3><p className="muted" style={{ marginBottom: 28 }}>{a.howToReach}</p>
        <h3 className="h3" style={{ marginBottom: 12 }}>Travel tips</h3><ul style={{ paddingLeft: 20, display: 'grid', gap: 8 }}>{a.tips.map(t => <li key={t}>{t}</li>)}</ul></div>
      <aside className="panel sticky">
        <div className="facts-t" style={{ border: 0 }}><div><span className="meta">Location</span><b>{d.name}, {d.province}</b></div><div><span className="meta">Best time</span><b>{a.season}</b></div><div><span className="meta">Entry fee</span><b style={{ fontSize: 16 }}>{a.fee}</b></div><div><span className="meta">Distance</span><b style={{ fontSize: 16 }}>{a.distance}</b></div></div>
        <div className="map"><MapSVG selected={a.destination} viewBox={`${mx - 160} ${my - 100} 320 200`} /></div>
        <p className="meta">{a.coords[1].toFixed(3)}° N, {a.coords[0].toFixed(3)}° E · fees change — verify locally</p>
      </aside>
    </div></section>
    <section className="band soft"><div className="wrap"><div className="sec-head"><div><p className="meta">Nearby attractions</p><Split>Keep exploring</Split></div><Link className="btn btn-g" href={`/destinations/${d.slug}`}>About {d.name}</Link></div>
      <div className="grid g3" data-stagger>{near.map(x => <PlaceCard key={x.slug} a={x} />)}</div></div></section>
  </>);
}
