import Link from '@/lib/link';
import Scene from '@/components/ui/Scene';
import { SaveButton, SaveText, Tags, Sample } from '@/components/ui/bits';
import { Star, Close } from '@/components/ui/Icons';
import { useUI } from '@/components/providers/UIProvider';
import type { Destination, Attraction, Dish, Hotel, Experience, Restaurant } from '@/lib/types';
import { destScene, placeScene, dishScene, hotelScene, expScene } from '@/lib/visuals';
import { destBySlug, catalog } from '@/lib/api';
import { img } from '@/lib/images';
import { firstSentence, usd } from '@/lib/format';

export function DestCard({ d, className = '' }: { d: Destination; className?: string }) {
  return (
    <article className={`card zoom ${className}`}>
      <Link href={`/destinations/${d.slug}`} className="scene-link tilt" aria-label={`Explore ${d.name}`}><Scene svg={destScene(d)} src={img.destCard(d.slug)} alt={d.name} /></Link>
      <div className="card-over"><SaveButton t="d" id={d.slug} name={d.name} /></div>
      <div><p className="meta">{d.region} · {d.altitude}</p><h3>{d.name}</h3></div>
      <p className="muted">{d.short}</p>
      <p className="meta">Best time: {d.bestText}</p>
      <div className="chips"><Tags items={d.experiences.slice(0, 3)} /></div>
      <Link className="link" href={`/destinations/${d.slug}`} style={{ justifySelf: 'start' }}>Explore {d.name} →</Link>
    </article>
  );
}
export function PlaceCard({ a }: { a: Attraction }) {
  const d = destBySlug(a.destination);
  return (
    <article className="card zoom">
      <Link href={`/places/${a.slug}`} className="scene-link tilt" aria-label={a.name}><Scene svg={placeScene(a)} src={img.place(a.slug)} alt={a.name} /></Link>
      <div className="card-over"><SaveButton t="a" id={a.slug} name={a.name} /></div>
      <div><p className="meta">{a.category} · {d.name}</p><h3>{a.name}</h3></div>
      <p className="muted">{firstSentence(a.description)}</p>
      <div className="chips"><Tags items={[a.season, a.budget === 'Free' ? 'Free' : `${a.budget} budget`, a.type]} /></div>
      <Link className="link" href={`/places/${a.slug}`} style={{ justifySelf: 'start' }}>View details →</Link>
    </article>
  );
}
export function DishCard({ f }: { f: Dish }) {
  return (
    <article className="card zoom">
      <Link href={`/food/${f.slug}`} className="scene-link tilt" aria-label={f.name}><Scene svg={dishScene(f)} src={img.food(f.slug)} alt={f.name} /></Link>
      <div className="card-over"><SaveButton t="f" id={f.slug} name={f.name} /></div>
      <div><p className="meta">{f.vegetarian ? 'Vegetarian' : f.vegOption ? 'Meat or veg' : 'Non-vegetarian'} · {f.price}</p><h3>{f.name}</h3></div>
      <p className="muted">{firstSentence(f.description)}</p>
      <div className="chips"><Tags items={f.tags} /></div>
      <Link className="link" href={`/food/${f.slug}`} style={{ justifySelf: 'start' }}>Taste the story →</Link>
    </article>
  );
}
export function HotelCard({ h }: { h: Hotel }) {
  const d = destBySlug(h.destination);
  return (
    <article className="card zoom">
      <Link href={`/hotels/${h.id}`} className="scene-link tilt" aria-label={h.name}><Scene svg={hotelScene(h)} src={img.hotel(h.id, 1)} alt={h.name} /></Link>
      <div className="card-over"><SaveButton t="h" id={h.id} name={h.name} /></div>
      <div className="row"><div><p className="meta">{h.category} · {d.name}</p><h3>{h.name}</h3></div><span style={{ whiteSpace: 'nowrap' }}><Star /> {h.rating.toFixed(1)}</span></div>
      <p className="muted">{h.description}</p>
      <div className="chips"><Tags items={h.amenities.slice(0, 3)} /></div>
      <div className="row" style={{ alignItems: 'center' }}><span><b style={{ fontSize: 20 }}>{usd(h.priceFrom)}</b> <span className="muted">/ night from</span></span><Sample /></div>
      <Link className="btn btn-d btn-s" href={`/hotels/${h.id}`} style={{ justifySelf: 'start' }}>View details</Link>
    </article>
  );
}
export function ExpModal({ e }: { e: Experience }) {
  const { closeModal } = useUI(); const d = destBySlug(e.destination);
  return (<>
    <Scene svg={expScene(e)} src={img.experience(e.id)} alt={e.name} style={{ aspectRatio: '16/9', borderRadius: '24px 24px 0 0' }} sizes="640px" />
    <div className="pad">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start' }}><div><p className="meta">{e.category} · {d.name}</p><h3 className="h2" style={{ fontSize: 34 }}>{e.name}</h3></div><button className="x" onClick={closeModal} aria-label="Close"><Close /></button></div>
      <p>{e.description}</p>
      <div className="facts-t"><div><span className="meta">Duration</span><b>{e.duration}</b></div><div><span className="meta">Level</span><b>{e.level}</b></div><div><span className="meta">From (per person)</span><b>{usd(e.priceFrom)}</b></div></div>
      <p><Sample /> <span className="meta">Operators, prices and dates are placeholders until booking partners are connected.</span></p>
      <div className="ctas"><SaveButton t="e" id={e.id} name={e.name} /><SaveText t="e" id={e.id} /><Link className="btn btn-g" href={`/destinations/${d.slug}`}>About {d.name}</Link></div>
    </div>
  </>);
}
export function ExpCard({ e, className = '' }: { e: Experience; className?: string }) {
  const { modal } = useUI(); const d = destBySlug(e.destination);
  const open = () => modal(<ExpModal e={e} />);
  return (
    <article className={`card zoom ${className}`}>
      <button className="scene-link tilt" onClick={open} aria-label={`Details for ${e.name}`} style={{ border: 0, padding: 0, cursor: 'pointer', background: 'none' }}><Scene svg={expScene(e)} src={img.experience(e.id)} alt={e.name} /></button>
      <div className="card-over"><SaveButton t="e" id={e.id} name={e.name} /></div>
      <div><p className="meta">{e.category} · {d.name}</p><h3>{e.name}</h3></div>
      <p className="muted">{e.description}</p>
      <div className="row" style={{ alignItems: 'center' }}><span className="meta">{e.duration} · {e.level}</span><span>from <b>{usd(e.priceFrom)}</b></span></div>
      <button className="link" onClick={open} style={{ justifySelf: 'start' }}>Details →</button>
    </article>
  );
}
export function RestRow({ r }: { r: Restaurant }) {
  const d = destBySlug(r.destination);
  return (
    <div className="lr">
      <div><b>{r.name}</b><p className="meta">{d.name} · {r.cuisine}</p></div>
      <span className="hide-s"><span className="tag">{r.priceTier}</span></span>
      <span className="muted hide-s">{r.note} Try: {r.dishes.map((x, i) => <span key={x}>{i ? ', ' : ''}<Link href={`/food/${x}`}>{catalog.dishes.find(f => f.slug === x)!.name}</Link></span>)}</span>
      <SaveButton t="r" id={r.id} name={r.name} />
    </div>
  );
}
