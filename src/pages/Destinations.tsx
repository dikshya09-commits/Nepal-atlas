import { useTitle } from '@/lib/useTitle';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import DestinationsClient from '@/components/pages/DestinationsClient';
import { getDestinations, getRegions, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Destinations() {
  useTitle('All Destinations');
  const [dests, regions] = [getDestinations(), getRegions()] as const;
  return (<>
    <PageHero short svg={destScene(destBySlug('kathmandu'), 'alld')} src={img.page('destinations')} crumbs={[[null, 'Destinations']]} title="All destinations" lead="Twelve places, each with its own page, season and character." />
    <Suspense fallback={null}><DestinationsClient dests={dests} regions={regions} /></Suspense>
  </>);
}
