import { useParams } from 'react-router-dom';
import { useTitle } from '@/lib/useTitle';
import NotFound from './NotFound';
import Link from '@/lib/link';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import { Crumbs, Months, SaveText, Sample, Tags } from '@/components/ui/bits';
import { PlaceCard, ExpCard, DishCard, RestRow } from '@/components/cards/Cards';
import { SubNav, JumpButton, StayTabs, DestMap } from '@/components/pages/DestClientBits';
import { getDestination, getDestinations, getAttractions, getDishes, getRestaurants, getHotels, getExperiences } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';
import { photos } from '@/lib/photos';


export default function Destination() {
  const { slug = '' } = useParams(); const d = getDestination(slug); useTitle(d?.name ?? 'Not found'); if (!d) return <NotFound />;
  const [all, attr, food, rest, hotels, exps] = [getDestinations(), getAttractions(), getDishes(), getRestaurants(), getHotels(), getExperiences()] as const;
  const i = all.findIndex(x => x.slug === slug), prev = all[(i + all.length - 1) % all.length], next = all[(i + 1) % all.length];
  const at = attr.filter(a => a.destination === slug), fd = food.filter(f => f.regions.includes(slug)), rs = rest.filter(r => r.destination === slug), hs = hotels.filter(h => h.destination === slug), ex = exps.filter(e => e.destination === slug);
  const lux = hs.filter(h => ['Luxury Hotels', 'Boutique Hotels', 'Mountain Resorts', 'Heritage Stays'].includes(h.category)), bud = hs.filter(h => !lux.includes(h));
  const near = all.filter(x => x.slug !== slug).map(x => ({ x, k: Math.hypot(x.coords[0] - d.coords[0], x.coords[1] - d.coords[1]) })).sort((a, b) => a.k - b.k).slice(0, 3).map(o => o.x);
  const secs = ([['ov', 'Overview'], ['sig', d.signature.title], at.length ? ['pl', 'Famous places'] : null, ex.length ? ['ex', 'Experiences'] : null, fd.length ? ['fd', 'Food'] : null, rs.length ? ['rs', 'Restaurants & cafés'] : null, hs.length ? ['st', 'Where to stay'] : null, ['tr', 'Getting around'], ['wh', 'When to go'], ['tp', 'Travel tips'], ['it', 'Suggested itinerary']].filter(Boolean)) as [string, string][];
  return (<>
    <section className="phero" style={{ minHeight: 'clamp(520px,92vh,860px)' }}>
      <Scene svg={destScene(d, 'hero')} src={img.destHero(d.slug)} alt={d.heroCaption} priority sizes="100vw" />
      <div className="wrap">
        <Crumbs items={[['/destinations', 'Destinations'], [null, d.name]]} />
        <p className="meta">{d.province} · {d.coords[1].toFixed(2)}° N {d.coords[0].toFixed(2)}° E · {d.altitude}</p>
        <Split as="h1" className="display" style={{ marginTop: 12 }}>{d.name}</Split>
        <p className="lead">{d.short}</p>
        <div className="ctas" style={{ marginTop: 24 }}><SaveText t="d" id={d.slug} className="btn btn-p mag" on="Saved in My Trip" off="Save to My Trip" /><JumpButton to="it" style={{ color: '#fff' }}>See itinerary</JumpButton></div>
        {(() => { const k = img.destHero(d.slug); const p = k ? photos[k] : undefined; return p ? <p className="meta" style={{ marginTop: 28, maxWidth: '60ch' }}>Photo: {p.artist} · {p.license} · <Link href="/credits" style={{ color: 'inherit' }}>Credits</Link></p> : null; })()}
      </div>
    </section>
    <SubNav secs={secs} />

    <section className="band" id="s-ov"><div className="wrap split2">
      <div><p className="meta">Overview</p><Split style={{ margin: '12px 0 20px' }}>{`${d.name} at a glance`}</Split><p className="lead" data-reveal>{d.overview}</p></div>
      <div className="panel" data-reveal><div className="facts-t" style={{ border: 0 }}>
        <div><span className="meta">Region</span><b>{d.region}</b></div><div><span className="meta">Altitude</span><b>{d.altitude}</b></div>
        <div><span className="meta">Best time</span><b style={{ fontSize: 17 }}>{d.bestText}</b></div><div><span className="meta">Getting there</span><b style={{ fontSize: 17 }}>{d.gettingThere}</b></div>
      </div><div className="chips"><Tags items={d.experiences} /></div></div>
    </div></section>

    <section className="band green" id="s-sig"><div className="wrap"><p className="meta">Signature of {d.name}</p><Split style={{ margin: '12px 0 36px' }}>{d.signature.title}</Split>
      <div className="grid g4" data-stagger>{d.signature.items.map((s, k) => <div key={s.name} style={{ borderTop: '1px solid rgba(255,255,255,.25)', paddingTop: 18 }}><p className="meta">{String.fromCharCode(65 + k)}</p><h3 className="h3" style={{ margin: '6px 0 8px' }}>{s.name}</h3><p style={{ color: '#dfe7e2' }}>{s.text}</p></div>)}</div>
    </div></section>

    {!!at.length && <section className="band" id="s-pl"><div className="wrap"><div className="sec-head"><div><p className="meta">Famous places</p><Split>{`Where to go in ${d.name}`}</Split></div><Link className="btn btn-g" href={`/places?dest=${d.slug}`}>All places</Link></div><div className="grid g3" data-stagger>{at.map(a => <PlaceCard key={a.slug} a={a} />)}</div></div></section>}
    {!!ex.length && <section className="band soft" id="s-ex"><div className="wrap"><div className="sec-head"><div><p className="meta">Experiences</p><Split>Things to do</Split></div></div><div className="grid g3" data-stagger>{ex.map(e => <ExpCard key={e.id} e={e} />)}</div></div></section>}
    {!!fd.length && <section className="band" id="s-fd"><div className="wrap"><div className="sec-head"><div><p className="meta">Famous local food</p><Split>{`What to eat in ${d.name}`}</Split></div><Link className="btn btn-g" href={`/food?city=${d.slug}`}>Food guide</Link></div><div className="grid g4" data-stagger>{fd.slice(0, 8).map(f => <DishCard key={f.slug} f={f} />)}</div></div></section>}
    {!!rs.length && <section className="band soft" id="s-rs"><div className="wrap"><div className="sec-head"><div><p className="meta">Restaurants & cafés</p><Split>Tables worth finding</Split></div><Sample /></div><div className="list-rows">{rs.map(r => <RestRow key={r.id} r={r} />)}</div></div></section>}
    {!!hs.length && <section className="band" id="s-st"><div className="wrap"><div className="sec-head"><div><p className="meta">Where to stay</p><Split>Hotels, resorts & homestays</Split></div><Sample /></div><StayTabs all={hs} lux={lux} bud={bud} /></div></section>}

    <section className="band soft" id="s-tr"><div className="wrap split2">
      <div><p className="meta">Local transportation</p><Split style={{ margin: '12px 0 26px' }}>Getting around</Split>
        <div className="list-rows">{d.transport.map(t => <div key={t.mode} className="lr" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)' }}><b style={{ fontSize: 19 }}>{t.mode}</b><span className="muted">{t.text}</span></div>)}</div></div>
      <div><DestMap current={d.slug} /><p className="meta" style={{ marginTop: 10 }}>Schematic map — tap a marker to jump to that destination.</p></div>
    </div></section>
    <section className="band" id="s-wh"><div className="wrap"><p className="meta">Best time to visit</p><Split style={{ margin: '12px 0 26px' }}>{d.bestText}</Split><div data-reveal><Months best={d.bestMonths} /></div></div></section>
    <section className="band soft" id="s-tp"><div className="wrap split2"><div><p className="meta">Travel tips</p><Split style={{ marginTop: 12 }}>Know before you go</Split></div>
      <ol style={{ margin: 0, paddingLeft: 22, display: 'grid', gap: 16, fontSize: 17 }} data-stagger>{d.tips.map(t => <li key={t}>{t}</li>)}</ol></div></section>
    <section className="band" id="s-it"><div className="wrap split2">
      <div><p className="meta">Suggested itinerary</p><Split style={{ margin: '12px 0 28px' }}>{`${d.itinerary.length > 2 ? d.itinerary.length + '-step' : 'A short'} plan for ${d.name}`}</Split>
        <div className="tl" data-stagger>{d.itinerary.map(s => <div key={s.day}><b>{s.day}</b><p className="muted">{s.text}</p></div>)}</div>
        <div className="ctas" style={{ marginTop: 12 }}><SaveText t="d" id={d.slug} on="Saved in My Trip" off="Save to My Trip" /><Link className="btn btn-g" href="/planner">Open planner</Link></div></div>
      <div><p className="meta" style={{ marginBottom: 14 }}>Nearby destinations</p><div className="grid" style={{ gap: 12 }}>{near.map(x => (
        <Link key={x.slug} className="res" href={`/destinations/${x.slug}`} style={{ gridTemplateColumns: '96px minmax(0,1fr)' }}><Scene svg={destScene(x, 'nb')} src={img.destCard(x.slug)} alt={x.name} style={{ width: 96, height: 72 }} sizes="96px" /><span><b>{x.name}</b><span className="meta">{x.region}</span></span></Link>))}</div></div>
    </div></section>
    <section className="band tight"><div className="wrap dnav"><Link href={`/destinations/${prev.slug}`}><span className="meta">← Previous</span><b>{prev.name}</b></Link><Link href={`/destinations/${next.slug}`}><span className="meta">Next →</span><b>{next.name}</b></Link></div></section>
  </>);
}
