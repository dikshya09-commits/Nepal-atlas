import PageHero from '@/components/ui/PageHero';
import { photos } from '@/lib/photos';
import { fileUrl } from '@/lib/images';
import { destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { useTitle } from '@/lib/useTitle';

/* Attribution for every Creative Commons photo used on the site (required by CC BY / BY-SA). */
export default function Credits() {
  useTitle('Photo credits');
  const rows = Object.entries(photos);
  return (<>
    <PageHero short svg={destScene(destBySlug('nagarkot'), 'credits')} src="dest:nagarkot" crumbs={[[null, 'Photo credits']]} title="Photo credits" lead="Photography on Nepal Atlas comes from Wikimedia Commons contributors under free licenses. Thank you to every photographer below." />
    <section className="band"><div className="wrap">
      <div className="list-rows">{rows.map(([k, p]) => (
        <div key={k} className="lr" style={{ gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr) auto' }}>
          <div><b style={{ fontSize: 18 }}>{p.file.replace(/\.(jpe?g|png)$/i, '')}</b><p className="meta">{p.artist}</p></div>
          <span className="meta">{p.license}</span>
          <a className="link" href={fileUrl(k)} target="_blank" rel="noreferrer">Source</a>
        </div>))}</div>
      <p className="meta" style={{ marginTop: 20 }}>Photos are shown unmodified except for resizing and cropping to fit the layout. Licence texts: creativecommons.org/licenses.</p>
    </div></section>
  </>);
}
