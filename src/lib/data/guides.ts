/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Guide } from "../types";

export const guides: Guide[] = [
 {
  "slug": "arrival",
  "kind": "Guide",
  "title": "Arriving in Nepal",
  "summary": "Visas, airport and your first 24 hours.",
  "sections": [
   {
    "heading": "Visas",
    "text": "Most nationalities can get a tourist visa on arrival at Tribhuvan International Airport or apply online in advance; 15, 30 and 90-day options exist. Indian citizens do not need a visa. Fees and rules change — check Nepal's Department of Immigration before you travel."
   },
   {
    "heading": "At the airport",
    "text": "Use the online arrival form to save time, carry passport photos as backup and exchange a little cash at the airport. Prepaid taxi counters are in the arrivals hall."
   },
   {
    "heading": "First 24 hours",
    "text": "Base yourself in Thamel or Patan, buy a local SIM (Ncell or Nepal Telecom) with your passport, and keep your first day light."
   }
  ]
 },
 {
  "slug": "seasons",
  "kind": "Guide",
  "title": "When to go",
  "summary": "Seasons, festivals and the mountain-view calendar.",
  "sections": [
   {
    "heading": "Autumn (Sep–Nov)",
    "text": "The classic season: post-monsoon clear skies, trekking at its best and the festivals of Dashain and Tihar."
   },
   {
    "heading": "Winter (Dec–Feb)",
    "text": "Cold, clear and quiet in the hills; high passes may close. Ideal for Chitwan, Lumbini and the valley."
   },
   {
    "heading": "Spring (Mar–May)",
    "text": "Rhododendrons bloom and the Everest climbing season peaks; haze increases by May."
   },
   {
    "heading": "Monsoon (Jun–Aug)",
    "text": "Lush and green with daily rain; leeches on trails and road delays — but Mustang stays dry."
   }
  ]
 },
 {
  "slug": "permits",
  "kind": "Guide",
  "title": "Trekking permits & safety",
  "summary": "What you need before hitting the trail.",
  "sections": [
   {
    "heading": "Permits",
    "text": "Most treks need a conservation area or national park permit; some regions (e.g. Upper Mustang, Manaslu) are restricted and require a registered agency and guide. Rules on solo trekking have changed in recent years — confirm current requirements with the Nepal Tourism Board."
   },
   {
    "heading": "Altitude",
    "text": "Ascend slowly above 3,000 m, add rest days, and descend if symptoms worsen."
   },
   {
    "heading": "Insurance",
    "text": "Choose cover that includes helicopter evacuation up to your maximum altitude."
   }
  ]
 },
 {
  "slug": "getting-around",
  "kind": "Guide",
  "title": "Getting around",
  "summary": "Flights, buses, jeeps and taxis explained.",
  "sections": [
   {
    "heading": "Domestic flights",
    "text": "Fast but weather-dependent; mountain airstrips run mornings only. Always leave buffer days."
   },
   {
    "heading": "Tourist buses",
    "text": "Daily services link Kathmandu, Pokhara and Chitwan; comfortable and affordable."
   },
   {
    "heading": "Private car or jeep",
    "text": "Flexible for small groups; mountain roads are slow — 200 km can take a full day."
   },
   {
    "heading": "In cities",
    "text": "Ride-hailing apps and negotiated taxis; walking is best in the old towns."
   }
  ]
 },
 {
  "slug": "etiquette",
  "kind": "Guide",
  "title": "Culture & etiquette",
  "summary": "Small gestures that matter.",
  "sections": [
   {
    "heading": "Greeting",
    "text": "Press palms together and say \"Namaste\"."
   },
   {
    "heading": "Temples",
    "text": "Walk clockwise around stupas, remove shoes where asked and ask before photographing people or rituals."
   },
   {
    "heading": "Food",
    "text": "Eat with the right hand; avoid touching shared food with used utensils."
   },
   {
    "heading": "Dress",
    "text": "Cover shoulders and knees at religious sites."
   }
  ]
 },
 {
  "slug": "money",
  "kind": "Guide",
  "title": "Money & connectivity",
  "summary": "Cash, cards, SIMs and power.",
  "sections": [
   {
    "heading": "Currency",
    "text": "Nepalese rupee (NPR). ATMs are common in cities but scarce on treks — carry cash for the trail."
   },
   {
    "heading": "Cards & wallets",
    "text": "Hotels and larger restaurants take cards; small places prefer cash or local QR wallets."
   },
   {
    "heading": "SIM & data",
    "text": "Ncell and Nepal Telecom offer tourist SIMs; coverage reaches many trekking villages."
   },
   {
    "heading": "Power",
    "text": "230 V; plug types C, D and M. Load-shedding is now rare in cities."
   }
  ]
 },
 {
  "slug": "classic-7",
  "kind": "Itinerary",
  "title": "Classic Nepal in 7 days",
  "summary": "Kathmandu, Pokhara and Chitwan.",
  "route": [
   "kathmandu",
   "bhaktapur",
   "pokhara",
   "chitwan"
  ],
  "sections": [
   {
    "heading": "Days 1–2",
    "text": "Kathmandu heritage sites; evening in Boudhanath."
   },
   {
    "heading": "Day 3",
    "text": "Bhaktapur and sunset over the valley."
   },
   {
    "heading": "Days 4–5",
    "text": "Fly or drive to Pokhara; Sarangkot sunrise and paragliding."
   },
   {
    "heading": "Days 6–7",
    "text": "Chitwan safari and canoe, return to Kathmandu."
   }
  ]
 },
 {
  "slug": "culture-10",
  "kind": "Itinerary",
  "title": "Heritage & spirit in 10 days",
  "summary": "Valley cities, Bandipur and Lumbini.",
  "route": [
   "kathmandu",
   "patan",
   "bhaktapur",
   "bandipur",
   "pokhara",
   "lumbini"
  ],
  "sections": [
   {
    "heading": "Days 1–3",
    "text": "Kathmandu, Patan and Bhaktapur — the three royal cities."
   },
   {
    "heading": "Day 4",
    "text": "Bandipur's car-free bazaar."
   },
   {
    "heading": "Days 5–7",
    "text": "Pokhara lakes and the Peace Pagoda."
   },
   {
    "heading": "Days 8–10",
    "text": "Lumbini, birthplace of the Buddha."
   }
  ]
 },
 {
  "slug": "himalaya-14",
  "kind": "Itinerary",
  "title": "Himalaya in 14 days",
  "summary": "Kathmandu, Pokhara and the Annapurnas.",
  "route": [
   "kathmandu",
   "pokhara",
   "annapurna",
   "mustang"
  ],
  "sections": [
   {
    "heading": "Days 1–2",
    "text": "Kathmandu and permits."
   },
   {
    "heading": "Days 3–9",
    "text": "Poon Hill and Annapurna Base Camp."
   },
   {
    "heading": "Days 10–12",
    "text": "Fly to Jomsom; Kagbeni and Muktinath."
   },
   {
    "heading": "Days 13–14",
    "text": "Pokhara recovery, return to Kathmandu."
   }
  ]
 }
];
