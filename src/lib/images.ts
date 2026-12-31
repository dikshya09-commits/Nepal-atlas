/* Which photo appears where. Every value is a key of lib/photos.ts (or undefined → illustrated fallback).
   To use your own photo instead, drop a file at public/images/<group>/<slug>.jpg (same key) — local files win. */
import { photos } from './photos';
import { hotels } from './data/hotels';

const has = (k: string) => (photos[k] ? k : undefined);
const DEST: Record<string, { hero: string; card: string }> = {
  kathmandu: { hero: 'dest:kathmandu', card: 'place:swayambhunath' },
  pokhara: { hero: 'place:phewa', card: 'place:sarangkot' },
  chitwan: { hero: 'place:chitwan-np', card: 'place:rapti' },
  lumbini: { hero: 'place:maya-devi', card: 'place:monastic-zone' },
  bhaktapur: { hero: 'place:bhaktapur-durbar', card: 'place:nyatapola' },
  patan: { hero: 'place:patan-durbar', card: 'place:golden-temple' },
  mustang: { hero: 'place:lo-manthang', card: 'place:kagbeni' },
  nagarkot: { hero: 'dest:nagarkot', card: 'place:nagarkot-tower' },
  bandipur: { hero: 'dest:bandipur', card: 'place:bandipur-bazaar' },
  janakpur: { hero: 'place:janaki-mandir', card: 'place:ganga-sagar' },
  everest: { hero: 'place:mt-everest', card: 'place:kala-patthar' },
  annapurna: { hero: 'place:abc', card: 'place:poon-hill' },
};
const EXP: Record<string, string> = {
  e1: 'place:ebc', e2: 'place:poon-hill', e3: 'place:abc', e4: 'exp:island-peak', e5: 'exp:paragliding', e6: 'exp:rafting', e7: 'exp:rafting',
  e8: 'place:chitwan-np', e9: 'place:rapti', e10: 'exp:everest-flight', e11: 'place:ktm-durbar', e12: 'exp:pottery', e13: 'place:boudhanath',
  e14: 'place:maya-devi', e15: 'place:bhaktapur-durbar', e16: 'dest:nagarkot', e17: 'food:momo', e18: 'food:thakali', e19: 'place:lo-manthang', e20: 'exp:mithila',
};
const GUIDE: Record<string, string> = {
  arrival: 'place:ktm-durbar', seasons: 'dest:nagarkot', permits: 'place:ebc', 'getting-around': 'place:phewa', etiquette: 'place:boudhanath', money: 'place:patan-durbar',
  'classic-7': 'place:chitwan-np', 'culture-10': 'place:maya-devi', 'himalaya-14': 'place:lo-manthang',
};
const PAGE: Record<string, string> = {
  explore: 'place:abc', destinations: 'dest:kathmandu', places: 'place:sarangkot', food: 'food:dal-bhat', restaurants: 'place:bhaktapur-durbar',
  hotels: 'place:begnas', experiences: 'exp:paragliding', guides: 'dest:nagarkot', planner: 'dest:bandipur', 'about-nepal': 'place:mt-everest', about: 'place:patan-durbar',
};
/* Sample hotels have no real photos of their own, so they show their destination. */
function hotelPhoto(id: string, n: number) {
  const h = hotels.find(x => x.id === id); if (!h) return undefined; const d = DEST[h.destination];
  return [d?.card, d?.hero, d?.card][(n - 1 + (Number(id.slice(1)) % 2)) % 3];
}

export const img = {
  homeHero: 'place:mt-everest',
  destHero: (slug: string) => DEST[slug]?.hero,
  destCard: (slug: string) => DEST[slug]?.card,
  place: (slug: string) => has('place:' + slug) ?? undefined,
  food: (slug: string) => has('food:' + slug),
  hotel: (id: string, n = 1) => hotelPhoto(id, n),
  experience: (id: string) => EXP[id],
  guide: (slug: string) => GUIDE[slug],
  page: (name: string) => PAGE[name],
};

export const localUrl = (key: string) => `/images/${key.replace(':', '/')}.jpg`;
export const remoteUrl = (key: string, width = 1280) => {
  const p = photos[key]; return p ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file.replace(/ /g, '_'))}?width=${width}` : '';
};
export const fileUrl = (key: string) => { const p = photos[key]; return p ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, '_'))}` : ''; };
