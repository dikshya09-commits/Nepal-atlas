/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Restaurant } from "../types";

export const restaurants: Restaurant[] = [
 {
  "id": "r1",
  "name": "Courtyard Kitchen",
  "destination": "kathmandu",
  "cuisine": "Newari",
  "priceTier": "$$",
  "dishes": [
   "samay-baji",
   "choila",
   "chatamari",
   "yomari"
  ],
  "note": "Brick courtyard, Newari platters and rice wine.",
  "sample": true
 },
 {
  "id": "r2",
  "name": "Thamel Rooftop Café",
  "destination": "kathmandu",
  "cuisine": "Café",
  "priceTier": "$$",
  "dishes": [
   "momo",
   "sel-roti"
  ],
  "note": "Breakfast and momo with skyline views.",
  "sample": true
 },
 {
  "id": "r3",
  "name": "Old Town Momo House",
  "destination": "kathmandu",
  "cuisine": "Nepali",
  "priceTier": "$",
  "dishes": [
   "momo",
   "dal-bhat"
  ],
  "note": "Tiny, busy, jhol momo specialists.",
  "sample": true
 },
 {
  "id": "r4",
  "name": "Bronze Plate Thakali",
  "destination": "kathmandu",
  "cuisine": "Thakali",
  "priceTier": "$$",
  "dishes": [
   "thakali",
   "dal-bhat"
  ],
  "note": "Bronze-plate Thakali sets with free refills.",
  "sample": true
 },
 {
  "id": "r5",
  "name": "Lakeside Thakali House",
  "destination": "pokhara",
  "cuisine": "Thakali",
  "priceTier": "$$",
  "dishes": [
   "thakali",
   "dhido",
   "gundruk"
  ],
  "note": "Thakali sets and buckwheat dhido by the lake.",
  "sample": true
 },
 {
  "id": "r6",
  "name": "Phewa Shore Café",
  "destination": "pokhara",
  "cuisine": "Café",
  "priceTier": "$$",
  "dishes": [
   "sel-roti",
   "momo"
  ],
  "note": "Sunset terrace, coffee and cakes.",
  "sample": true
 },
 {
  "id": "r7",
  "name": "Fishtail Dal Bhat",
  "destination": "pokhara",
  "cuisine": "Nepali",
  "priceTier": "$",
  "dishes": [
   "dal-bhat",
   "gundruk"
  ],
  "note": "Honest local plates for trekkers.",
  "sample": true
 },
 {
  "id": "r8",
  "name": "Riverside Jungle Kitchen",
  "destination": "chitwan",
  "cuisine": "Tharu",
  "priceTier": "$$",
  "dishes": [
   "dal-bhat",
   "momo"
  ],
  "note": "Tharu-style fish curry and river views.",
  "sample": true
 },
 {
  "id": "r9",
  "name": "Sauraha Garden Café",
  "destination": "chitwan",
  "cuisine": "Café",
  "priceTier": "$",
  "dishes": [
   "momo"
  ],
  "note": "Shady garden after a morning safari.",
  "sample": true
 },
 {
  "id": "r10",
  "name": "Taumadhi Terrace",
  "destination": "bhaktapur",
  "cuisine": "Newari",
  "priceTier": "$$",
  "dishes": [
   "samay-baji",
   "yomari",
   "chatamari"
  ],
  "note": "Terrace overlooking Nyatapola.",
  "sample": true
 },
 {
  "id": "r11",
  "name": "Juju Dhau Corner",
  "destination": "bhaktapur",
  "cuisine": "Sweets",
  "priceTier": "$",
  "dishes": [
   "yomari"
  ],
  "note": "King curd in clay bowls.",
  "sample": true
 },
 {
  "id": "r12",
  "name": "Museum Garden Café",
  "destination": "patan",
  "cuisine": "Café",
  "priceTier": "$$",
  "dishes": [
   "momo",
   "chatamari"
  ],
  "note": "Lunch inside the palace garden.",
  "sample": true
 },
 {
  "id": "r13",
  "name": "Lalitpur Bhoj Ghar",
  "destination": "patan",
  "cuisine": "Newari",
  "priceTier": "$$$",
  "dishes": [
   "samay-baji",
   "choila"
  ],
  "note": "Multi-course Newari tasting dinner.",
  "sample": true
 },
 {
  "id": "r14",
  "name": "Marpha Apple Kitchen",
  "destination": "mustang",
  "cuisine": "Thakali",
  "priceTier": "$$",
  "dishes": [
   "thakali",
   "dhido"
  ],
  "note": "Apple pie and Thakali dal on the trail.",
  "sample": true
 },
 {
  "id": "r15",
  "name": "Namche Bakery Lodge",
  "destination": "everest",
  "cuisine": "Café",
  "priceTier": "$$",
  "dishes": [
   "momo",
   "dal-bhat"
  ],
  "note": "Bakery treats at 3,440 m.",
  "sample": true
 },
 {
  "id": "r16",
  "name": "Bazaar Balcony",
  "destination": "bandipur",
  "cuisine": "Nepali",
  "priceTier": "$",
  "dishes": [
   "dal-bhat",
   "sel-roti",
   "gundruk"
  ],
  "note": "Balcony seats above the bazaar.",
  "sample": true
 },
 {
  "id": "r17",
  "name": "Ghorepani Teahouse Kitchen",
  "destination": "annapurna",
  "cuisine": "Nepali",
  "priceTier": "$",
  "dishes": [
   "dal-bhat",
   "gundruk",
   "dhido"
  ],
  "note": "Trekker staples by the stove.",
  "sample": true
 },
 {
  "id": "r18",
  "name": "Mithila Thali House",
  "destination": "janakpur",
  "cuisine": "Mithila",
  "priceTier": "$",
  "dishes": [
   "dal-bhat"
  ],
  "note": "Vegetarian Mithila thalis.",
  "sample": true
 },
 {
  "id": "r19",
  "name": "Peace Garden Kitchen",
  "destination": "lumbini",
  "cuisine": "Nepali",
  "priceTier": "$",
  "dishes": [
   "dal-bhat",
   "momo"
  ],
  "note": "Simple vegetarian meals near the garden.",
  "sample": true
 },
 {
  "id": "r20",
  "name": "Ridge Sunrise Café",
  "destination": "nagarkot",
  "cuisine": "Café",
  "priceTier": "$$",
  "dishes": [
   "sel-roti",
   "momo"
  ],
  "note": "Hot tea and sel roti for the sunrise crowd.",
  "sample": true
 }
];
