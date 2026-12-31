import { useTitle } from '@/lib/useTitle';
import PageHero from '@/components/ui/PageHero';
import PlannerClient from '@/components/pages/PlannerClient';
import { destBySlug } from '@/lib/api';
import { kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Planner() {
  useTitle('Trip Planner');
  return (<>
    <PageHero short svg={kindScene('ridge', destBySlug('bandipur').palette, 'plan', { overlay: 'Trekking' })} src={img.page('planner')} crumbs={[[null, 'Trip planner']]} title="Plan your journey" lead="Collect destinations, places, stays and experiences, set your dates, arrange the order — and see a day-by-day plan with a rough budget." />
    <section className="band"><div className="wrap"><PlannerClient /></div></section>
  </>);
}
