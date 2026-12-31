import { useTitle } from '@/lib/useTitle';
import PageHero from '@/components/ui/PageHero';
import HotelsClient from '@/components/pages/HotelsClient';
import { Sample } from '@/components/ui/bits';
import { getHotels, getHotelCategories, getDestinations, destBySlug } from '@/lib/api';
import { kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Hotels() {
  useTitle('Hotels and Stays');
  const [items, cats, dests] = [getHotels(), getHotelCategories(), getDestinations()] as const;
  return (<>
    <PageHero short svg={kindScene('lake', destBySlug('pokhara').palette, 'stays', { stay: true })} src={img.page('hotels')} crumbs={[[null, 'Hotels & stays']]} title="Hotels & stays" lead="Heritage courtyards, lakeside boutiques, jungle lodges and family homestays."><p style={{ marginTop: 16 }}><Sample /></p></PageHero>
    <HotelsClient items={items} cats={cats} dests={dests} />
  </>);
}
