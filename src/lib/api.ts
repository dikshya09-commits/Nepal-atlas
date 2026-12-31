/* Data access layer — the ONLY place pages read data from.
   Today every function returns the static sample data in lib/data.
   When the Express API is ready, move these to fetch() calls (e.g. with React Query:
   useQuery(['destinations'], () => fetch(`${import.meta.env.VITE_API_URL}/destinations`).then(r => r.json())))
   and keep the same return shapes from lib/types.ts. */
import { destinations, regions } from './data/destinations';
import { attractions, attractionCategories } from './data/attractions';
import { dishes } from './data/food';
import { restaurants } from './data/restaurants';
import { hotels, hotelCategories } from './data/hotels';
import { experiences, experienceCategories } from './data/experiences';
import { guides } from './data/guides';

export const getDestinations = () => destinations;
export const getDestination = (slug: string) => destinations.find(d => d.slug === slug) ?? null;
export const getRegions = () => regions;
export const getAttractions = () => attractions;
export const getAttraction = (slug: string) => attractions.find(a => a.slug === slug) ?? null;
export const getAttractionCategories = () => [...attractionCategories];
export const getDishes = () => dishes;
export const getDish = (slug: string) => dishes.find(f => f.slug === slug) ?? null;
export const getRestaurants = () => restaurants;
export const getHotels = () => hotels;
export const getHotel = (id: string) => hotels.find(h => h.id === id) ?? null;
export const getHotelCategories = () => [...hotelCategories];
export const getExperiences = () => experiences;
export const getExperienceCategories = () => [...experienceCategories];
export const getGuides = () => guides;
export const getGuide = (slug: string) => guides.find(g => g.slug === slug) ?? null;

/* Synchronous lookups for client components (search index, trip drawer). */
export const catalog = { destinations, regions, attractions, attractionCategories, dishes, restaurants, hotels, hotelCategories, experiences, experienceCategories, guides };
export const destBySlug = (slug: string) => destinations.find(d => d.slug === slug)!;
