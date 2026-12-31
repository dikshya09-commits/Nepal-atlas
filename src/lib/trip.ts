/* Pure trip-planning maths (itinerary allocation + rough budget). Shared by drawer and planner page. */
import type { Trip, TripItemType } from './types';
import { catalog, destBySlug } from './api';
import { parseD } from './format';

export const TYPE_LABEL: Record<TripItemType, string> = { d: 'Destinations', a: 'Places', h: 'Stays', e: 'Experiences', r: 'Restaurants', f: 'Dishes to try' };
type Any = { name: string; destination?: string; regions?: string[]; slug?: string; id?: string };
export function getItem(t: TripItemType, id: string): Any | undefined {
  const C = catalog;
  if (t === 'd') return C.destinations.find(x => x.slug === id);
  if (t === 'a') return C.attractions.find(x => x.slug === id);
  if (t === 'f') return C.dishes.find(x => x.slug === id);
  if (t === 'r') return C.restaurants.find(x => x.id === id);
  if (t === 'h') return C.hotels.find(x => x.id === id);
  return C.experiences.find(x => x.id === id);
}
export const itemHref = (t: TripItemType, id: string) =>
  ({ d: `/destinations/${id}`, a: `/places/${id}`, f: `/food/${id}`, h: `/hotels/${id}`, r: '/restaurants', e: `/experiences?open=${id}` })[t];
export const itemPlace = (t: TripItemType, o: Any) => (t === 'd' ? (o as { region?: string }).region ?? '' : destBySlug(o.destination || (o.regions || [])[0] || 'kathmandu')?.name ?? '');

export function tripDests(trip: Trip) {
  const ids = trip.items.filter(i => i.t === 'd').map(i => i.id);
  trip.items.forEach(i => { if (i.t !== 'd') { const o = getItem(i.t, i.id); if (o?.destination && !ids.includes(o.destination)) ids.push(o.destination); } });
  return ids;
}
export function plan(trip: Trip) {
  const ds = tripDests(trip), pax = Math.max(1, +trip.pax || 1), st = trip.style;
  const s = parseD(trip.start), e = parseD(trip.end);
  const nights = s && e && e > s ? Math.round((+e - +s) / 864e5) : Math.max(3, ds.length * 2);
  const per = ds.length ? Math.max(1, Math.floor(nights / ds.length)) : nights;
  const alloc = ds.map((id, i) => ({ id, n: i === ds.length - 1 ? Math.max(1, nights - per * (ds.length - 1)) : per }));
  const rate = { budget: 25, mid: 90, luxury: 220 }[st], food = { budget: 12, mid: 30, luxury: 70 }[st], hop = { budget: 15, mid: 45, luxury: 120 }[st];
  const rooms = Math.ceil(pax / 2);
  const hs = trip.items.filter(i => i.t === 'h').map(i => catalog.hotels.find(h => h.id === i.id)).filter(Boolean);
  let stay = 0; alloc.forEach(a => { const h = hs.find(x => x!.destination === a.id); stay += (h ? h.priceFrom : rate) * a.n * rooms; });
  const exps = trip.items.filter(i => i.t === 'e').map(i => catalog.experiences.find(x => x.id === i.id)).reduce((t, x) => t + (x ? x.priceFrom * pax : 0), 0);
  const meals = food * (nights + 1) * pax, move = hop * Math.max(1, ds.length - 1) * pax;
  const fees = trip.items.filter(i => i.t === 'a').length * 8 * pax;
  const rows: [string, number][] = [['Stays', stay], ['Experiences', exps], ['Food', meals], ['Transport', move], ['Entry & permits', fees]];
  return { ds, nights, alloc, rows, total: rows.reduce((t, r) => t + r[1], 0), pax, start: s };
}
