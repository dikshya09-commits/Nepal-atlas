import { useTitle } from '@/lib/useTitle';
import Link from '@/lib/link';
import PageHero from '@/components/ui/PageHero';
import { destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';

export default function NotFound() {
  useTitle('Not found');
  return (
    <PageHero svg={destScene(destBySlug('mustang'), '404')} title="Lost in the mountains" lead="That page doesn't exist — but plenty of Nepal does.">
      <div className="ctas" style={{ marginTop: 22 }}><Link className="btn btn-p" href="/">Back home</Link><Link className="btn btn-g" href="/destinations" style={{ color: '#fff' }}>All destinations</Link></div>
    </PageHero>
  );
}
