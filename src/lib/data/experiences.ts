/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Experience } from "../types";

export const experienceCategories = [
 "Trekking",
 "Mountaineering",
 "Paragliding",
 "Rafting",
 "Jungle Safari",
 "Mountain Flights",
 "Cultural Tours",
 "Spiritual Experiences",
 "Photography",
 "Local Food Tours"
] as const;

export const experiences: Experience[] = [
 {
  "id": "e1",
  "name": "Everest Base Camp Trek",
  "category": "Trekking",
  "destination": "everest",
  "duration": "12–14 days",
  "priceFrom": 1400,
  "level": "Challenging",
  "description": "The classic Khumbu journey via Namche, Tengboche and Gorak Shep.",
  "sample": true
 },
 {
  "id": "e2",
  "name": "Poon Hill Sunrise Trek",
  "category": "Trekking",
  "destination": "annapurna",
  "duration": "4 days",
  "priceFrom": 320,
  "level": "Moderate",
  "description": "Short teahouse trek with one of the great Himalayan sunrises.",
  "sample": true
 },
 {
  "id": "e3",
  "name": "Annapurna Base Camp Trek",
  "category": "Trekking",
  "destination": "annapurna",
  "duration": "8–10 days",
  "priceFrom": 780,
  "level": "Moderate–hard",
  "description": "Walk into the sanctuary ringed by 7,000 and 8,000-metre peaks.",
  "sample": true
 },
 {
  "id": "e4",
  "name": "Island Peak Climb",
  "category": "Mountaineering",
  "destination": "everest",
  "duration": "16–18 days",
  "priceFrom": 2600,
  "level": "Expert",
  "description": "A 6,165 m trekking peak with fixed lines and a glacier crossing.",
  "sample": true
 },
 {
  "id": "e5",
  "name": "Tandem Paragliding over Phewa",
  "category": "Paragliding",
  "destination": "pokhara",
  "duration": "30–60 min flight",
  "priceFrom": 90,
  "level": "Easy",
  "description": "Launch from Sarangkot and soar above the lake facing the Annapurnas.",
  "sample": true
 },
 {
  "id": "e6",
  "name": "Trishuli River Rafting",
  "category": "Rafting",
  "destination": "chitwan",
  "duration": "1 day",
  "priceFrom": 60,
  "level": "Easy–moderate",
  "description": "Lively rapids on the way between Kathmandu and Chitwan.",
  "sample": true
 },
 {
  "id": "e7",
  "name": "Seti River Kayak & Raft",
  "category": "Rafting",
  "destination": "pokhara",
  "duration": "2 days",
  "priceFrom": 150,
  "level": "Moderate",
  "description": "Warm-water rafting with a riverside camp.",
  "sample": true
 },
 {
  "id": "e8",
  "name": "Chitwan Full-day Jeep Safari",
  "category": "Jungle Safari",
  "destination": "chitwan",
  "duration": "8 h",
  "priceFrom": 85,
  "level": "Easy",
  "description": "Deep into the park for rhino, gaur and deer, with a guide.",
  "sample": true
 },
 {
  "id": "e9",
  "name": "Canoe & Jungle Walk",
  "category": "Jungle Safari",
  "destination": "chitwan",
  "duration": "4 h",
  "priceFrom": 45,
  "level": "Easy",
  "description": "Silent canoe down the Rapti then tracking on foot.",
  "sample": true
 },
 {
  "id": "e10",
  "name": "Everest Mountain Flight",
  "category": "Mountain Flights",
  "destination": "kathmandu",
  "duration": "1 h",
  "priceFrom": 220,
  "level": "Easy",
  "description": "A sunrise flight along the Himalaya to see Everest from the air.",
  "sample": true
 },
 {
  "id": "e11",
  "name": "Seven Heritage Sites Tour",
  "category": "Cultural Tours",
  "destination": "kathmandu",
  "duration": "2 days",
  "priceFrom": 110,
  "level": "Easy",
  "description": "The valley's UNESCO monument zones with a licensed guide.",
  "sample": true
 },
 {
  "id": "e12",
  "name": "Bhaktapur Pottery Workshop",
  "category": "Cultural Tours",
  "destination": "bhaktapur",
  "duration": "3 h",
  "priceFrom": 35,
  "level": "Easy",
  "description": "Throw your own pot with a Bhaktapur potter.",
  "sample": true
 },
 {
  "id": "e13",
  "name": "Boudhanath Meditation Morning",
  "category": "Spiritual Experiences",
  "destination": "kathmandu",
  "duration": "3 h",
  "priceFrom": 30,
  "level": "Easy",
  "description": "Guided meditation and kora at the great stupa.",
  "sample": true
 },
 {
  "id": "e14",
  "name": "Lumbini Pilgrimage Day",
  "category": "Spiritual Experiences",
  "destination": "lumbini",
  "duration": "1 day",
  "priceFrom": 55,
  "level": "Easy",
  "description": "The sacred garden, monasteries and Tilaurakot.",
  "sample": true
 },
 {
  "id": "e15",
  "name": "Golden-hour Photo Walk",
  "category": "Photography",
  "destination": "bhaktapur",
  "duration": "4 h",
  "priceFrom": 40,
  "level": "Easy",
  "description": "Squares, potters and portraits with a local photographer.",
  "sample": true
 },
 {
  "id": "e16",
  "name": "Himalayan Landscape Workshop",
  "category": "Photography",
  "destination": "nagarkot",
  "duration": "2 days",
  "priceFrom": 180,
  "level": "Easy",
  "description": "Sunrise, star trails and ridge panoramas.",
  "sample": true
 },
 {
  "id": "e17",
  "name": "Kathmandu Street Food Crawl",
  "category": "Local Food Tours",
  "destination": "kathmandu",
  "duration": "4 h",
  "priceFrom": 40,
  "level": "Easy",
  "description": "Momo, chatamari, choila and juju dhau across the old city.",
  "sample": true
 },
 {
  "id": "e18",
  "name": "Thakali Cooking Class",
  "category": "Local Food Tours",
  "destination": "pokhara",
  "duration": "3 h",
  "priceFrom": 35,
  "level": "Easy",
  "description": "Cook a full Thakali set with a family kitchen.",
  "sample": true
 },
 {
  "id": "e19",
  "name": "Upper Mustang Trek",
  "category": "Trekking",
  "destination": "mustang",
  "duration": "12–14 days",
  "priceFrom": 2100,
  "level": "Moderate–hard",
  "description": "Canyons and cave monasteries to walled Lo Manthang.",
  "sample": true
 },
 {
  "id": "e20",
  "name": "Mithila Painting Day",
  "category": "Cultural Tours",
  "destination": "janakpur",
  "duration": "1 day",
  "priceFrom": 30,
  "level": "Easy",
  "description": "Paint with women artists of the Mithila tradition.",
  "sample": true
 }
];
