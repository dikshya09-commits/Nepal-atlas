import { useParams } from 'react-router-dom';
import { useTitle } from '@/lib/useTitle';
import NotFound from './NotFound';
import Link from '@/lib/link';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import { SaveButton, Sample, Tags } from '@/components/ui/bits';
import { Star } from '@/components/ui/Icons';
import { HotelCard } from '@/components/cards/Cards';
import BookingPanel from '@/components/pages/BookingPanel';
import { getHotel, getHotels, destBySlug } from '@/lib/api';
import { hotelScene, destScene, kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';
import { usd } from '@/lib/format';


export default function Hotel() {
  const { id = '' } = useParams(); const h = getHotel(id); useTitle(h?.name ?? 'Not found'); if (!h) return <NotFound />;
  const d = destBySlug(h.destination); const more = (getHotels()).filter(x => x.id !== id && (x.destination === h.destination || x.category === h.category)).slice(0, 3);
  return (<>
    <section className="band" style={{ paddingTop: 'calc(var(--nav) + 28px)' }}><div className="wrap">
      <nav className="crumbs" style={{ color: 'var(--muted)' }}><Link href="/" style={{ color: 'inherit' }}>Home</Link><span>/</span><Link href="/hotels" style={{ color: 'inherit' }}>Hotels</Link><span>/</span><span>{h.name}</span></nav>
      <div className="sec-head" style={{ marginBottom: 24 }}><div><p className="meta">{h.category} · {d.name}, {d.province}</p><Split as="h1" className="h2" style={{ fontSize: 'clamp(36px,5vw,64px)', marginTop: 10 }}>{h.name}</Split>
        <p style={{ marginTop: 10 }}><Star /> {h.rating.toFixed(1)} <span className="muted">sample rating</span> &nbsp; <Sample /></p></div><SaveButton t="h" id={h.id} name={h.name} /></div>
      <div className="gal" data-reveal>
        <Scene svg={hotelScene(h, h.id + 'a')} src={img.hotel(h.id, 1)} alt={h.name} priority sizes="66vw" />
        <Scene svg={destScene(d, h.id + 'b')} src={img.hotel(h.id, 2)} alt={`${h.name} view`} sizes="33vw" />
        <Scene svg={kindScene(String(d.scene), d.palette, h.id + 'c', { stay: true, flip: true })} src={img.hotel(h.id, 3)} alt={`${h.name} exterior`} sizes="33vw" />
      </div>
    </div></section>
    <section className="band" style={{ paddingTop: 0 }}><div className="wrap split2">
      <div><p className="lead">{h.description}</p>
        <h3 className="h3" style={{ margin: '32px 0 14px' }}>Amenities</h3><div className="amen"><Tags items={h.amenities} /></div>
        <h3 className="h3" style={{ margin: '32px 0 14px' }}>Rooms</h3><div className="list-rows">{h.rooms.map(r => <div key={r.name} className="lr" style={{ gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr) auto' }}><b style={{ fontSize: 19 }}>{r.name}</b><span className="muted">Sleeps {r.sleeps}</span><span>{usd(r.price)} / night</span></div>)}</div>
        <h3 className="h3" style={{ margin: '32px 0 14px' }}>Location</h3><p className="muted">In {d.name} — {d.short} <Link className="link" href={`/destinations/${d.slug}`}>Destination guide →</Link></p></div>
      <BookingPanel h={h} />
    </div></section>
    {!!more.length && <section className="band soft"><div className="wrap"><div className="sec-head"><div><p className="meta">Similar stays</p><Split>You may also like</Split></div></div><div className="grid g3" data-stagger>{more.map(x => <HotelCard key={x.id} h={x} />)}</div></div></section>}
  </>);
}
