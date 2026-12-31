/* Domain types — shared by UI now, and by the API / database layer later. */
export type SceneKind = 'peaks' | 'lake' | 'temple' | 'stupa' | 'jungle' | 'desert' | 'ridge' | 'plains';

export interface Destination {
  slug: string;
  name: string;
  region: string;
  province: string;
  altitude: string;
  coords: [number, number]; // [lon, lat]
  scene: SceneKind | string;
  palette: string[];
  short: string;
  heroCaption: string;
  overview: string;
  bestMonths: number[];
  bestText: string;
  experiences: string[];
  gettingThere: string;
  signature: { title: string; items: { name: string; text: string }[] };
  transport: { mode: string; text: string }[];
  tips: string[];
  itinerary: { day: string; text: string }[];
}
export interface Region { name: string; blurb: string }
export interface Attraction {
  slug: string; name: string; destination: string; category: string; type: string; budget: string; season: string;
  coords: [number, number]; description: string; fee: string; distance: string; howToReach: string; tips: string[];
}
export interface Dish {
  slug: string; name: string; vegetarian: boolean; vegOption: boolean; regions: string[]; price: string;
  description: string; origin: string; tags: string[];
}
export interface Restaurant { id: string; name: string; destination: string; cuisine: string; priceTier: string; dishes: string[]; note: string; sample: boolean }
export interface Room { name: string; price: number; sleeps: number }
export interface Hotel {
  id: string; name: string; destination: string; category: string; rating: number; priceFrom: number;
  amenities: string[]; description: string; rooms: Room[]; sample: boolean;
}
export interface Experience {
  id: string; name: string; category: string; destination: string; duration: string; priceFrom: number; level: string; description: string; sample: boolean;
}
export interface Guide { slug: string; kind: 'Guide' | 'Itinerary' | string; title: string; summary: string; route?: string[]; sections: { heading: string; text: string }[] }

export type TripItemType = 'd' | 'a' | 'f' | 'r' | 'h' | 'e';
export interface TripItem { t: TripItemType; id: string }
export interface Trip { items: TripItem[]; start: string; end: string; pax: number; style: 'budget' | 'mid' | 'luxury' }
