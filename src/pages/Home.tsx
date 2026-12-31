import { useTitle } from '@/lib/useTitle';
import Link from '@/lib/link';
import HomeHero from '@/components/home/HomeHero';
import HorizontalGallery from '@/components/home/HorizontalGallery';
import FoodSpread from '@/components/home/FoodSpread';
import Seasons from '@/components/home/Seasons';
import MapExplorer from '@/components/map/NepalMap';
import { ExpCard, HotelCard } from '@/components/cards/Cards';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import { Sample, LoadRoute } from '@/components/ui/bits';
import { getDestinations, getDishes, getExperiences, getHotels, getGuides, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Home() {
  useTitle('');
  const [dests, dishes, exps, hotels, guides] = [getDestinations(), getDishes(), getExperiences(), getHotels(), getGuides()] as const;
  const featExp = ['e1', 'e5', 'e8', 'e10', 'e17'].map(id => exps.find(e => e.id === id)!);
  const featStay = hotels.filter(h => ['h1', 'h5', 'h7'].includes(h.id));
  return (<>
    <HomeHero />

    <section className="band"><div className="wrap">
      <p className="meta" data-reveal>One country. Endless experiences.</p>
      <Split style={{ maxWidth: '18ch', marginTop: 14 }}>From 59 metres to 8,849 metres, in a country you can cross in a day.</Split>
      <p className="lead muted" data-reveal style={{ marginTop: 20 }}>Nepal climbs from subtropical jungle to the top of the world in under 200 km. Between them: medieval cities, sacred lakes, Sherpa villages and a kitchen shaped by more than a hundred ethnic groups.</p>
      <div className="stats" data-stagger>
        <div><b>8 of 14</b><span className="muted">of the world&apos;s 8,000-metre peaks</span></div>
        <div><b>8,849 m</b><span className="muted">Everest, the highest point on Earth</span></div>
        <div><b>4</b><span className="muted">UNESCO World Heritage Sites</span></div>
        <div><b>7</b><span className="muted">provinces, 12 destinations here</span></div>
      </div>
    </div></section>

    <HorizontalGallery items={dests} />

    <section className="band"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Interactive map</p><Split>Pick a point. Start a story.</Split><p className="lead muted">Tap a marker to preview a destination, then step inside.</p></div><Link className="btn btn-g" href="/explore">Full explore map</Link></div>
      <div data-reveal><MapExplorer initial="pokhara" /></div>
    </div></section>

    <FoodSpread dishes={dishes} />

    <section className="band"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Experiences</p><Split>Fly, trek, paddle, taste</Split></div><Link className="btn btn-g" href="/experiences">All experiences</Link></div>
      <div className="mosaic" data-stagger>{featExp.map((e, i) => <ExpCard key={e.id} e={e} className={i === 0 ? 'w4' : i < 3 ? '' : 'w3'} />)}</div>
    </div></section>

    <section className="band soft"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Stays</p><Split>Courtyards, lake views and jungle lodges</Split></div><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Sample /><Link className="btn btn-g" href="/hotels">All stays</Link></div></div>
      <div className="grid g3" data-stagger>{featStay.map(h => <HotelCard key={h.id} h={h} />)}</div>
    </div></section>

    <Seasons items={dests} />

    <section className="band green"><div className="wrap">
      <div className="sec-head"><div><p className="meta">Plan your journey</p><Split>Start from a route, make it yours</Split><p className="lead" style={{ color: '#dfe7e2' }}>Load a ready-made route into My Trip, then add stays, dishes and experiences.</p></div></div>
      <div className="grid g3" data-stagger>{guides.filter(g => g.route).map(g => (
        <article className="card" key={g.slug}>
          <Link href={`/guides/${g.slug}`} className="scene-link"><Scene svg={destScene(destBySlug(g.route![g.route!.length - 1]), g.slug)} src={img.guide(g.slug)} alt={g.title} style={{ aspectRatio: '16/10' }} /></Link>
          <p className="meta">{g.route!.map(r => destBySlug(r).name).join(' → ')}</p><h3>{g.title}</h3>
          <div className="ctas"><LoadRoute slug={g.slug} /><Link className="btn btn-g btn-s" href={`/guides/${g.slug}`}>Read route</Link></div>
        </article>))}</div>
    </div></section>
  </>);
}
