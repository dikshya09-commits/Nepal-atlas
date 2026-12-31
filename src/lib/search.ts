import { catalog, destBySlug } from './api';

export type Hit = { k: string; t: string; id: string; name: string; sub: string; txt: string; href: string };
export const KINDS = ['All', 'Destinations', 'Regions', 'Places', 'Food', 'Stays', 'Experiences', 'Restaurants'];
const C = catalog;
export const INDEX: Hit[] = [
  ...C.destinations.map(d => ({ k: 'Destinations', t: 'd', id: d.slug, name: d.name, sub: `${d.region} · ${d.short}`, txt: [d.name, d.region, d.province, d.short, d.experiences.join(' ')].join(' '), href: `/destinations/${d.slug}` })),
  ...C.regions.map(r => ({ k: 'Regions', t: 'reg', id: r.name, name: r.name, sub: r.blurb, txt: `${r.name} ${r.blurb}`, href: `/destinations?region=${encodeURIComponent(r.name)}` })),
  ...C.attractions.map(a => ({ k: 'Places', t: 'a', id: a.slug, name: a.name, sub: `${a.category} · ${destBySlug(a.destination).name}`, txt: [a.name, a.category, a.type, destBySlug(a.destination).name, a.description].join(' '), href: `/places/${a.slug}` })),
  ...C.dishes.map(f => ({ k: 'Food', t: 'f', id: f.slug, name: f.name, sub: `${f.vegetarian ? 'Vegetarian' : 'Non-veg'} · ${f.price}`, txt: [f.name, f.description, f.origin, f.tags.join(' '), f.regions.map(r => destBySlug(r).name).join(' ')].join(' '), href: `/food/${f.slug}` })),
  ...C.hotels.map(h => ({ k: 'Stays', t: 'h', id: h.id, name: h.name, sub: `${h.category} · ${destBySlug(h.destination).name}`, txt: [h.name, h.category, destBySlug(h.destination).name, h.amenities.join(' ')].join(' '), href: `/hotels/${h.id}` })),
  ...C.experiences.map(e => ({ k: 'Experiences', t: 'e', id: e.id, name: e.name, sub: `${e.category} · ${destBySlug(e.destination).name}`, txt: [e.name, e.category, destBySlug(e.destination).name, e.description].join(' '), href: `/experiences?open=${e.id}` })),
  ...C.restaurants.map(r => ({ k: 'Restaurants', t: 'r', id: r.id, name: r.name, sub: `${r.cuisine} · ${destBySlug(r.destination).name}`, txt: [r.name, r.cuisine, destBySlug(r.destination).name, r.note].join(' '), href: `/restaurants?city=${r.destination}` })),
];
export function search(q: string, kind = 'All') {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const f = terms[0] || '';
  return INDEX.filter(e => (kind === 'All' || e.k === kind) && terms.every(t => e.txt.toLowerCase().includes(t)))
    .map(e => ({ e, s: e.name.toLowerCase().startsWith(f) ? 2 : e.name.toLowerCase().includes(f) ? 1 : 0 }))
    .sort((a, b) => b.s - a.s).map(x => x.e);
}
