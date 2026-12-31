import { useParams } from 'react-router-dom';
import { useTitle } from '@/lib/useTitle';
import NotFound from './NotFound';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import { LoadRoute } from '@/components/ui/bits';
import { MapSVG } from '@/components/map/NepalMap';
import { getGuide, getGuides, destBySlug } from '@/lib/api';
import { destScene, hash } from '@/lib/visuals';
import { img } from '@/lib/images';


export default function Guide() {
  const { slug = '' } = useParams(); const g = getGuide(slug); useTitle(g?.title ?? 'Not found'); if (!g) return <NotFound />;
  const others = (getGuides()).filter(x => x.slug !== slug && !x.route);
  const bg = g.route ? destBySlug(g.route[0]) : destBySlug(['annapurna', 'everest', 'mustang', 'kathmandu', 'patan', 'pokhara'][hash(slug) % 6]);
  return (<>
    <PageHero short svg={destScene(bg, 'g' + slug)} src={img.guide(slug)} crumbs={[['/guides', 'Travel guides'], [null, g.title]]} title={g.title} lead={g.summary}>
      {g.route && <div className="ctas" style={{ marginTop: 22 }}><LoadRoute slug={g.slug} className="btn btn-p" /></div>}
    </PageHero>
    <section className="band"><div className="wrap split2">
      <article className="article">{g.sections.map(s => <div key={s.heading}><h3 className="h3">{s.heading}</h3><p>{s.text}</p></div>)}
        <p className="meta" style={{ marginTop: 36 }}>Rules, fees and schedules change. Confirm with official sources such as Nepal&apos;s Department of Immigration and the Nepal Tourism Board before travelling.</p></article>
      <aside className="sticky">{g.route ? <><div className="map"><MapSVG route={g.route} /></div><p className="meta" style={{ marginTop: 10 }}>Route: {g.route.map(r => destBySlug(r).name).join(' → ')}</p></>
        : <div className="panel"><p className="meta">More guides</p>{others.map(x => <Link key={x.slug} className="link" href={`/guides/${x.slug}`} style={{ justifySelf: 'start' }}>{x.title}</Link>)}</div>}</aside>
    </div></section>
  </>);
}
