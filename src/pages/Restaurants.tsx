import { useTitle } from '@/lib/useTitle';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import RestaurantsClient from '@/components/pages/RestaurantsClient';
import { getRestaurants, getDestinations, getDishes, destBySlug } from '@/lib/api';
import { destScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Restaurants() {
  useTitle('Restaurants');
  const [items, dests, dishes] = [getRestaurants(), getDestinations(), getDishes()] as const;
  return (<>
    <PageHero short svg={destScene(destBySlug('bhaktapur'), 'rest')} src={img.page('restaurants')} crumbs={[['/food', 'Food'], [null, 'Restaurants']]} title="Restaurants & cafés" lead="Courtyard Newari kitchens, lakeside cafés and teahouse stoves." />
    <Suspense fallback={null}><RestaurantsClient items={items} dests={dests} dishes={dishes} /></Suspense>
  </>);
}
