/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Dish } from "../types";

export const dishes: Dish[] = [
 {
  "slug": "dal-bhat",
  "name": "Dal Bhat",
  "vegetarian": true,
  "vegOption": false,
  "regions": [
   "kathmandu",
   "pokhara",
   "chitwan",
   "annapurna",
   "everest",
   "bandipur",
   "nagarkot",
   "lumbini",
   "janakpur"
  ],
  "price": "NPR 250–600",
  "description": "Lentil soup (dal), steamed rice (bhat) and tarkari vegetable curry, with pickles and greens. Most places refill for free.",
  "origin": "Eaten twice a day across Nepal, it is the country's everyday meal and trekking fuel — \"dal bhat power, 24 hour\".",
  "tags": [
   "Everyday",
   "Set meal"
  ]
 },
 {
  "slug": "thakali",
  "name": "Thakali Khana",
  "vegetarian": false,
  "vegOption": false,
  "regions": [
   "mustang",
   "pokhara",
   "kathmandu",
   "annapurna"
  ],
  "price": "NPR 450–900",
  "description": "A refined set meal from the Thakali people: rice or buckwheat, black-lentil dal, mustard greens, ghee, potato achar and often mutton curry, served on bronze plates.",
  "origin": "From the Thak Khola valley in Mustang, where Thakali families ran inns on the salt-trade route to Tibet.",
  "tags": [
   "Set meal",
   "Regional"
  ]
 },
 {
  "slug": "momo",
  "name": "Momo",
  "vegetarian": false,
  "vegOption": true,
  "regions": [
   "kathmandu",
   "pokhara",
   "patan",
   "bhaktapur",
   "everest",
   "chitwan",
   "nagarkot"
  ],
  "price": "NPR 150–350",
  "description": "Steamed, fried or soupy (jhol) dumplings filled with buffalo, chicken or vegetables, with tomato-sesame achar.",
  "origin": "Brought across the Himalaya by Tibetan and Newar traders, now Nepal's favourite snack. Vegetarian versions are everywhere.",
  "tags": [
   "Snack",
   "Street food"
  ]
 },
 {
  "slug": "samay-baji",
  "name": "Newari Samay Baji",
  "vegetarian": false,
  "vegOption": false,
  "regions": [
   "kathmandu",
   "patan",
   "bhaktapur"
  ],
  "price": "NPR 400–800",
  "description": "A festive platter of beaten rice (baji), black soybeans, choila, boiled egg, ginger, bara lentil patty and spiced potatoes.",
  "origin": "A Newar ritual offering, served at festivals and family gatherings in the Kathmandu Valley.",
  "tags": [
   "Newari",
   "Platter"
  ]
 },
 {
  "slug": "choila",
  "name": "Choila",
  "vegetarian": false,
  "vegOption": false,
  "regions": [
   "kathmandu",
   "patan",
   "bhaktapur"
  ],
  "price": "NPR 300–600",
  "description": "Grilled buffalo or chicken, marinated with mustard oil, chilli, garlic and fenugreek-tempered spices, served with beaten rice.",
  "origin": "Newari dish traditionally prepared over straw fire, a staple at feasts and with local rice wine.",
  "tags": [
   "Newari",
   "Spicy"
  ]
 },
 {
  "slug": "sel-roti",
  "name": "Sel Roti",
  "vegetarian": true,
  "vegOption": false,
  "regions": [
   "kathmandu",
   "pokhara",
   "bandipur",
   "nagarkot",
   "annapurna"
  ],
  "price": "NPR 30–80 each",
  "description": "A sweet ring-shaped rice bread, deep-fried until crisp outside and soft within.",
  "origin": "Made in every home during Tihar and Dashain; a hill-country breakfast with tea.",
  "tags": [
   "Festival",
   "Sweet"
  ]
 },
 {
  "slug": "chatamari",
  "name": "Chatamari",
  "vegetarian": false,
  "vegOption": true,
  "regions": [
   "kathmandu",
   "patan",
   "bhaktapur"
  ],
  "price": "NPR 200–450",
  "description": "A thin rice-flour crêpe topped with minced meat, egg, onion and tomato — often called \"Newari pizza\".",
  "origin": "A Newar speciality served at feasts and now in valley eateries.",
  "tags": [
   "Newari",
   "Snack"
  ]
 },
 {
  "slug": "yomari",
  "name": "Yomari",
  "vegetarian": true,
  "vegOption": false,
  "regions": [
   "kathmandu",
   "patan",
   "bhaktapur"
  ],
  "price": "NPR 60–150 each",
  "description": "A fish-shaped steamed rice-flour dumpling filled with molasses (chaku) and sesame.",
  "origin": "Central to Yomari Punhi, the Newar harvest festival on the full moon of December.",
  "tags": [
   "Festival",
   "Sweet",
   "Newari"
  ]
 },
 {
  "slug": "gundruk",
  "name": "Gundruk",
  "vegetarian": true,
  "vegOption": false,
  "regions": [
   "pokhara",
   "annapurna",
   "bandipur",
   "everest",
   "nagarkot"
  ],
  "price": "NPR 150–300",
  "description": "Fermented, sun-dried leafy greens eaten as a sour soup or pickle, with a deep, tangy flavour.",
  "origin": "A hill-country way of preserving mustard and radish leaves through the winter.",
  "tags": [
   "Hill food",
   "Fermented"
  ]
 },
 {
  "slug": "dhido",
  "name": "Dhido",
  "vegetarian": true,
  "vegOption": false,
  "regions": [
   "mustang",
   "annapurna",
   "pokhara",
   "bandipur"
  ],
  "price": "NPR 350–700 (set)",
  "description": "A thick porridge of buckwheat, millet or maize flour, eaten by hand with gundruk soup, ghee and curries.",
  "origin": "The traditional staple of the middle hills and mountains before rice became common.",
  "tags": [
   "Hill food",
   "Traditional"
  ]
 }
];
