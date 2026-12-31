import { useTitle } from '@/lib/useTitle';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import Scene from '@/components/ui/Scene';
import Split from '@/components/ui/Split';
import { LoadRoute } from '@/components/ui/bits';
import { getGuides, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Guides() {
  useTitle('Travel Guides');
  const guides = getGuides();
  return (<>
    <PageHero short svg={destScene(destBySlug('nagarkot'), 'guides')} src={img.page('guides')} crumbs={[[null, 'Travel guides']]} title="Travel guides" lead="Practical know-how and ready-made routes for planning Nepal." />
    <section className="band"><div className="wrap"><div className="sec-head"><div><p className="meta">Know before you go</p><Split>Essential guides</Split></div></div>
      <div className="list-rows" data-stagger>{guides.filter(g => !g.route).map(g => <Link key={g.slug} className="lr" href={`/guides/${g.slug}`} style={{ textDecoration: 'none', gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,2fr) auto' }}><b>{g.title}</b><span className="muted hide-s">{g.summary}</span><span className="link">Read →</span></Link>)}</div></div></section>
    <section className="band soft"><div className="wrap"><div className="sec-head"><div><p className="meta">Itineraries</p><Split>Ready-made routes</Split></div></div>
      <div className="grid g3" data-stagger>{guides.filter(g => g.route).map(g => (
        <article key={g.slug} className="card zoom"><Link href={`/guides/${g.slug}`} className="scene-link"><Scene svg={destScene(destBySlug(g.route![1] || g.route![0]), 'it' + g.slug)} src={img.guide(g.slug)} alt={g.title} style={{ aspectRatio: '16/10' }} /></Link>
          <p className="meta">{g.route!.map(r => destBySlug(r).name).join(' → ')}</p><h3>{g.title}</h3><p className="muted">{g.summary}</p>
          <div className="ctas"><Link className="btn btn-d btn-s" href={`/guides/${g.slug}`}>View route</Link><LoadRoute slug={g.slug} className="btn btn-g btn-s" /></div></article>))}</div></div></section>
  </>);
}
