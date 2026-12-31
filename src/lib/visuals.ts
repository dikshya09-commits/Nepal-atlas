/* Picks an illustrated scene for each kind of content (fallback when a photo is missing). */
import { scene, plate, hash } from './scenes';
import type { Destination, Attraction, Hotel, Experience, Dish } from './types';
import { destBySlug } from './api';

type Opts = { overlay?: string; stay?: boolean; flip?: boolean | number; label?: string };
export const destScene = (d: Destination, seed?: string, o: Opts = {}) => scene(d.scene, d.palette, seed ?? d.slug, { label: d.heroCaption, ...o }) as string;
export const kindScene = (kind: string, pal: string[], seed: string, o: Opts = {}) => scene(kind, pal, seed, o) as string;
const buddhist = ['boudhanath', 'swayambhunath', 'peace-pagoda', 'monastic-zone', 'maya-devi', 'tengboche', 'golden-temple', 'ashoka-pillar'];
function placeKind(a: Attraction) {
  const d = destBySlug(a.destination);
  if (buddhist.includes(a.slug)) return 'stupa';
  if (a.category === 'Lakes' || a.category === 'Waterfalls') return d.scene === 'plains' ? 'plains' : 'lake';
  if (['Mountains', 'Viewpoints', 'Trekking destinations'].includes(a.category)) return d.scene === 'desert' ? 'desert' : d.scene === 'ridge' ? 'ridge' : 'peaks';
  if (a.category === 'National parks') return a.destination === 'chitwan' ? 'jungle' : 'ridge';
  return d.scene;
}
export const placeScene = (a: Attraction) => {
  const d = destBySlug(a.destination);
  return scene(placeKind(a), d.palette, a.slug, { label: a.name, overlay: a.type === 'Adventure' && a.category === 'Viewpoints' && a.destination === 'pokhara' ? 'Paragliding' : '' }) as string;
};
export const hotelScene = (h: Hotel, seed?: string) => { const d = destBySlug(h.destination); return scene(d.scene, d.palette, seed || h.id, { label: h.name, stay: true, flip: hash(h.id) % 2 }) as string; };
export const expScene = (e: Experience) => {
  const d = destBySlug(e.destination);
  const k = e.category === 'Rafting' ? 'jungle' : ['Trekking', 'Mountaineering', 'Mountain Flights'].includes(e.category) && d.scene !== 'desert' ? 'peaks' : e.category === 'Paragliding' ? 'lake' : d.scene;
  return scene(k, d.palette, e.id, { label: e.name, overlay: e.category }) as string;
};
export const dishScene = (f: Dish, bg?: string) => plate(f.slug, bg ?? '#' + ['173D35', 'B95A42', '2b3a33', '8a6a2a'][hash(f.slug) % 4]) as string;
export { hash };
