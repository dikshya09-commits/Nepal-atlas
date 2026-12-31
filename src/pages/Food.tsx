import { useTitle } from '@/lib/useTitle';
import Link from '@/lib/link';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import FoodClient from '@/components/pages/FoodClient';
import { getDishes, getDestinations } from '@/lib/api';
import { plate } from '@/lib/scenes';
import { img } from '@/lib/images';

export default function Food() {
  useTitle('Nepali Food');
  const [dishes, dests] = [getDishes(), getDestinations()] as const;
  return (<>
    <PageHero short svg={plate('momo', '#173D35') as string} src={img.page('food')} crumbs={[[null, 'Food']]} title="Nepali food" lead="From everyday dal bhat to Newari feasts and Thakali bronze plates — what to eat, where it comes from and where to try it." />
    <Suspense fallback={null}><FoodClient dishes={dishes} dests={dests} /></Suspense>
    <section className="band green"><div className="wrap split2"><div><p className="meta">Where to eat</p><h2 className="h2" style={{ margin: '12px 0 16px' }}>Restaurants and cafés</h2><p style={{ color: '#dfe7e2' }}>Browse sample restaurants by city, cuisine and price, and save them to your trip.</p></div><div><Link className="btn btn-p" href="/restaurants">Browse restaurants</Link></div></div></section>
  </>);
}
