import { useTitle } from '@/lib/useTitle';
import { Suspense } from 'react';
import PageHero from '@/components/ui/PageHero';
import ExperiencesClient from '@/components/pages/ExperiencesClient';
import { Sample } from '@/components/ui/bits';
import { getExperiences, getExperienceCategories, getDestinations, destBySlug } from '@/lib/api';
import { kindScene } from '@/lib/visuals';
import { img } from '@/lib/images';

export default function Experiences() {
  useTitle('Experiences and Activities');
  const [items, cats, dests] = [getExperiences(), getExperienceCategories(), getDestinations()] as const;
  return (<>
    <PageHero short svg={kindScene('peaks', destBySlug('annapurna').palette, 'exph', { overlay: 'Trekking' })} src={img.page('experiences')} crumbs={[[null, 'Experiences']]} title="Experiences" lead="Trek to base camps, fly past Everest, paddle the Trishuli, eat your way through Kathmandu."><p style={{ marginTop: 16 }}><Sample /></p></PageHero>
    <Suspense fallback={null}><ExperiencesClient items={items} cats={cats} dests={dests} /></Suspense>
  </>);
}
