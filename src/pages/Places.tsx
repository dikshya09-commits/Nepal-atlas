import { useTitle } from '@/lib/useTitle';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import PlacesClient from '@/components/pages/PlacesClient';
import { getAttractions, getAttractionCategories, getDestinations, destBySlug } from '@/lib/api';
import { kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Places() {
  useTitle('Places to Visit');
  const [items, cats, dests] = [getAttractions(), getAttractionCategories(), getDestinations()] as const;
  return (<>
    <PageHero short svg={kindScene('lake', destBySlug('pokhara').palette, 'places', { overlay: 'Paragliding' })} src={img.page('places')} crumbs={[[null, 'Places']]} title="Places to visit" lead="Mountains, lakes, temples, parks, waterfalls and the trails between them." />
    <Suspense fallback={null}><PlacesClient items={items} cats={cats} dests={dests} /></Suspense>
  </>);
}
