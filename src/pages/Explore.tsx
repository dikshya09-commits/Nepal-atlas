import { useTitle } from '@/lib/useTitle';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import RouteMap from '@/components/pages/RouteMap';
import { getDestinations, getRegions, getGuides, catalog, destBySlug } from '@/lib/api';
import { destScene, kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Explore() {
  useTitle('Explore Nepal');
  const [dests, regions, guides] = [getDestinations(), getRegions(), getGuides()] as const;
  const ways: [string, string, string, string, string][] = [['/places', 'Places to visit', `${catalog.attractions.length} temples, lakes, viewpoints and trails`, 'Paragliding', 'pokhara'], ['/food', 'Nepali food', `${catalog.dishes.length} signature dishes and where to try them`, '', 'kathmandu'], ['/hotels', 'Hotels & stays', `${catalog.hotels.length} heritage stays, resorts and homestays`, '', 'bhaktapur'], ['/experiences', 'Experiences', `${catalog.experiences.length} treks, flights, safaris and tours`, 'Rafting', 'chitwan'], ['/guides', 'Travel guides', 'Visas, seasons, permits and etiquette', 'Trekking', 'annapurna'], ['/about-nepal', 'About Nepal', 'Geography, culture and festivals', '', 'lumbini']];
  return (<>
    <PageHero svg={destScene(destBySlug('annapurna'), 'explore')} src={img.page('explore')} crumbs={[[null, 'Explore']]} title="Explore Nepal" lead="Four landscapes stacked from south to north — read the country region by region, then trace a route across the map." />
    <section className="band"><div className="wrap">{regions.map((r, i) => { const ds = dests.filter(d => d.region === r.name), lead = ds[0];
      return (
        <div key={r.name} className="split2" style={{ marginBottom: 'clamp(48px,7vw,96px)', direction: i % 2 ? 'rtl' : undefined }}>
          <Link href={`/destinations/${lead.slug}`} className="scene-link zoom" style={{ direction: 'ltr' }}><Scene svg={destScene(lead, 'reg' + i)} src={img.destHero(lead.slug)} alt={r.name} className="mask" style={{ aspectRatio: '16/11' }} sizes="60vw" /></Link>
          <div style={{ direction: 'ltr' }} data-reveal>
            <p className="meta">Region {['one', 'two', 'three', 'four'][i]} of four · {ds.length} destinations</p>
            <h2 className="h2" style={{ margin: '12px 0 14px' }}>{r.name}</h2><p className="lead muted">{r.blurb}</p>
            <div className="chips" style={{ marginTop: 22 }}>{ds.map(d => <Link key={d.slug} className="chip" href={`/destinations/${d.slug}`}>{d.name}</Link>)}</div>
            <p style={{ marginTop: 22 }}><Link className="link" href={`/destinations?region=${encodeURIComponent(r.name)}`}>Filter destinations in {r.name} →</Link></p>
          </div>
        </div>); })}</div></section>
    <section className="band soft"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Route map</p><Split>Trace a journey across Nepal</Split><p className="lead muted">Choose a route to draw it on the map, or show the destinations saved in My Trip.</p></div></div>
      <RouteMap routes={guides.filter(g => g.route)} />
    </div></section>
    <section className="band"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Ways to explore</p><Split>Choose your way in</Split></div></div>
      <div className="grid g3" data-stagger>{ways.map(([h, t, s, ov, did]) => { const d = destBySlug(did);
        return <Link key={h} className="card zoom" href={h}><Scene svg={kindScene(String(d.scene), d.palette, h, { overlay: ov })} /><h3>{t}</h3><p className="muted">{s}</p></Link>; })}</div>
    </div></section>
  </>);
}
