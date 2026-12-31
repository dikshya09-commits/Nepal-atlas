import Scene from '@/components/ui/Scene';
import type { Hit } from '@/lib/search';
import { catalog, destBySlug } from '@/lib/api';
import { destScene, placeScene, dishScene, hotelScene, expScene } from '@/lib/visuals';

export function HitThumb({ e }: { e: Hit }) {
  const C = catalog; let svg = '';
  if (e.t === 'd') svg = destScene(destBySlug(e.id));
  else if (e.t === 'reg') svg = destScene(C.destinations.find(d => d.region === e.id)!, 'r' + e.id);
  else if (e.t === 'a') svg = placeScene(C.attractions.find(x => x.slug === e.id)!);
  else if (e.t === 'f') svg = dishScene(C.dishes.find(x => x.slug === e.id)!);
  else if (e.t === 'h') svg = hotelScene(C.hotels.find(x => x.id === e.id)!);
  else if (e.t === 'e') svg = expScene(C.experiences.find(x => x.id === e.id)!);
  else { const r = C.restaurants.find(x => x.id === e.id)!; svg = destScene(destBySlug(r.destination), r.id); }
  return <Scene svg={svg} />;
}
