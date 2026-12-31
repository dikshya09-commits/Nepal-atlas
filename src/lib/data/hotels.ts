/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Hotel } from "../types";

export const hotelCategories = [
 "Luxury Hotels",
 "Boutique Hotels",
 "Mountain Resorts",
 "Budget Hotels",
 "Hostels",
 "Homestays",
 "Heritage Stays"
] as const;

export const hotels: Hotel[] = [
 {
  "id": "h1",
  "name": "Valley Courtyard Heritage",
  "destination": "kathmandu",
  "category": "Heritage Stays",
  "rating": 4.7,
  "priceFrom": 140,
  "amenities": [
   "Courtyard",
   "Restaurant",
   "Spa",
   "Airport pickup",
   "Wi-Fi"
  ],
  "description": "Restored Newar mansion around carved courtyards, ten minutes' walk from Thamel.",
  "rooms": [
   {
    "name": "Courtyard Room",
    "price": 140,
    "sleeps": 2
   },
   {
    "name": "Heritage Suite",
    "price": 220,
    "sleeps": 3
   },
   {
    "name": "Family Room",
    "price": 260,
    "sleeps": 4
   }
  ],
  "sample": true
 },
 {
  "id": "h2",
  "name": "Durbar Marg Grand",
  "destination": "kathmandu",
  "category": "Luxury Hotels",
  "rating": 4.8,
  "priceFrom": 210,
  "amenities": [
   "Pool",
   "Spa",
   "Gym",
   "Fine dining",
   "Wi-Fi",
   "Airport pickup"
  ],
  "description": "Contemporary five-star with a garden pool in the city centre.",
  "rooms": [
   {
    "name": "Deluxe King",
    "price": 210,
    "sleeps": 2
   },
   {
    "name": "Garden Suite",
    "price": 340,
    "sleeps": 3
   }
  ],
  "sample": true
 },
 {
  "id": "h3",
  "name": "Thamel Loft Hostel",
  "destination": "kathmandu",
  "category": "Hostels",
  "rating": 4.3,
  "priceFrom": 14,
  "amenities": [
   "Rooftop",
   "Lockers",
   "Wi-Fi",
   "Café"
  ],
  "description": "Social hostel with a rooftop terrace and trek-planning desk.",
  "rooms": [
   {
    "name": "Dorm Bed",
    "price": 14,
    "sleeps": 1
   },
   {
    "name": "Private Double",
    "price": 38,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h4",
  "name": "Lakeside Lantern Boutique",
  "destination": "pokhara",
  "category": "Boutique Hotels",
  "rating": 4.6,
  "priceFrom": 95,
  "amenities": [
   "Lake view",
   "Garden",
   "Restaurant",
   "Wi-Fi",
   "Bicycle hire"
  ],
  "description": "Twelve rooms in a garden a block from Phewa Lake.",
  "rooms": [
   {
    "name": "Garden Room",
    "price": 95,
    "sleeps": 2
   },
   {
    "name": "Lake-view Room",
    "price": 125,
    "sleeps": 2
   },
   {
    "name": "Loft Suite",
    "price": 170,
    "sleeps": 4
   }
  ],
  "sample": true
 },
 {
  "id": "h5",
  "name": "Annapurna Ridge Resort",
  "destination": "pokhara",
  "category": "Mountain Resorts",
  "rating": 4.8,
  "priceFrom": 240,
  "amenities": [
   "Infinity pool",
   "Spa",
   "Mountain view",
   "Yoga",
   "Restaurant"
  ],
  "description": "Hillside resort above the valley with an uninterrupted Annapurna panorama.",
  "rooms": [
   {
    "name": "Mountain Room",
    "price": 240,
    "sleeps": 2
   },
   {
    "name": "Villa",
    "price": 390,
    "sleeps": 4
   }
  ],
  "sample": true
 },
 {
  "id": "h6",
  "name": "Phewa Budget Inn",
  "destination": "pokhara",
  "category": "Budget Hotels",
  "rating": 4.1,
  "priceFrom": 22,
  "amenities": [
   "Wi-Fi",
   "Hot shower",
   "Luggage storage"
  ],
  "description": "Clean, simple rooms steps from Lakeside.",
  "rooms": [
   {
    "name": "Standard Double",
    "price": 22,
    "sleeps": 2
   },
   {
    "name": "Triple",
    "price": 30,
    "sleeps": 3
   }
  ],
  "sample": true
 },
 {
  "id": "h7",
  "name": "Sauraha Jungle Lodge",
  "destination": "chitwan",
  "category": "Mountain Resorts",
  "rating": 4.5,
  "priceFrom": 120,
  "amenities": [
   "Safari desk",
   "Pool",
   "Restaurant",
   "River view"
  ],
  "description": "Thatched cottages on the Rapti with naturalist guides on site.",
  "rooms": [
   {
    "name": "Jungle Cottage",
    "price": 120,
    "sleeps": 2
   },
   {
    "name": "Family Cottage",
    "price": 180,
    "sleeps": 4
   }
  ],
  "sample": true
 },
 {
  "id": "h8",
  "name": "Tharu Village Homestay",
  "destination": "chitwan",
  "category": "Homestays",
  "rating": 4.6,
  "priceFrom": 30,
  "amenities": [
   "Home-cooked meals",
   "Cultural evening",
   "Bicycles"
  ],
  "description": "Stay with a Tharu family in a painted mud-walled home.",
  "rooms": [
   {
    "name": "Family Room",
    "price": 30,
    "sleeps": 2
   },
   {
    "name": "Twin Room",
    "price": 30,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h9",
  "name": "Peace Garden Retreat",
  "destination": "lumbini",
  "category": "Boutique Hotels",
  "rating": 4.4,
  "priceFrom": 70,
  "amenities": [
   "Garden",
   "Meditation hall",
   "Bicycles",
   "Restaurant"
  ],
  "description": "Calm rooms near the monastic zone with daily meditation.",
  "rooms": [
   {
    "name": "Garden Room",
    "price": 70,
    "sleeps": 2
   },
   {
    "name": "Suite",
    "price": 110,
    "sleeps": 3
   }
  ],
  "sample": true
 },
 {
  "id": "h10",
  "name": "Nyatapola Guest House",
  "destination": "bhaktapur",
  "category": "Heritage Stays",
  "rating": 4.5,
  "priceFrom": 55,
  "amenities": [
   "Rooftop",
   "Breakfast",
   "Wi-Fi"
  ],
  "description": "Brick townhouse with a rooftop over Taumadhi Square.",
  "rooms": [
   {
    "name": "Square-view Room",
    "price": 55,
    "sleeps": 2
   },
   {
    "name": "Attic Room",
    "price": 45,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h11",
  "name": "Patan Courtyard Inn",
  "destination": "patan",
  "category": "Heritage Stays",
  "rating": 4.6,
  "priceFrom": 85,
  "amenities": [
   "Courtyard",
   "Breakfast",
   "Wi-Fi"
  ],
  "description": "Restored Newar house close to Patan Durbar Square.",
  "rooms": [
   {
    "name": "Courtyard Room",
    "price": 85,
    "sleeps": 2
   },
   {
    "name": "Suite",
    "price": 130,
    "sleeps": 3
   }
  ],
  "sample": true
 },
 {
  "id": "h12",
  "name": "Lo Manthang Royal Lodge",
  "destination": "mustang",
  "category": "Heritage Stays",
  "rating": 4.3,
  "priceFrom": 60,
  "amenities": [
   "Heating",
   "Meals",
   "Guided walks"
  ],
  "description": "Mud-brick lodge inside the walled city.",
  "rooms": [
   {
    "name": "Lodge Room",
    "price": 60,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h13",
  "name": "Sunrise Ridge Resort",
  "destination": "nagarkot",
  "category": "Mountain Resorts",
  "rating": 4.4,
  "priceFrom": 90,
  "amenities": [
   "Mountain view",
   "Restaurant",
   "Fireplace"
  ],
  "description": "Terraced rooms facing the Himalaya.",
  "rooms": [
   {
    "name": "View Room",
    "price": 90,
    "sleeps": 2
   },
   {
    "name": "Suite",
    "price": 140,
    "sleeps": 3
   }
  ],
  "sample": true
 },
 {
  "id": "h14",
  "name": "Old Bazaar Homestay",
  "destination": "bandipur",
  "category": "Homestays",
  "rating": 4.7,
  "priceFrom": 35,
  "amenities": [
   "Meals",
   "Balcony",
   "Guided walks"
  ],
  "description": "Family-run rooms in a 200-year-old merchant house.",
  "rooms": [
   {
    "name": "Balcony Room",
    "price": 35,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h15",
  "name": "Namche Summit Lodge",
  "destination": "everest",
  "category": "Mountain Resorts",
  "rating": 4.4,
  "priceFrom": 45,
  "amenities": [
   "Heated dining",
   "Bakery",
   "Wi-Fi"
  ],
  "description": "Warm teahouse-lodge on the Namche horseshoe.",
  "rooms": [
   {
    "name": "Twin Room",
    "price": 45,
    "sleeps": 2
   },
   {
    "name": "Attached-bath Room",
    "price": 70,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h16",
  "name": "Ghandruk Teahouse",
  "destination": "annapurna",
  "category": "Homestays",
  "rating": 4.5,
  "priceFrom": 25,
  "amenities": [
   "Meals",
   "Mountain view",
   "Hot shower"
  ],
  "description": "Gurung village teahouse facing Annapurna South.",
  "rooms": [
   {
    "name": "Twin Room",
    "price": 25,
    "sleeps": 2
   }
  ],
  "sample": true
 },
 {
  "id": "h17",
  "name": "Mithila House",
  "destination": "janakpur",
  "category": "Budget Hotels",
  "rating": 4,
  "priceFrom": 28,
  "amenities": [
   "Breakfast",
   "AC",
   "Wi-Fi"
  ],
  "description": "Simple hotel walking distance from Janaki Mandir.",
  "rooms": [
   {
    "name": "Double",
    "price": 28,
    "sleeps": 2
   },
   {
    "name": "Family",
    "price": 40,
    "sleeps": 4
   }
  ],
  "sample": true
 },
 {
  "id": "h18",
  "name": "Lakeside Backpackers",
  "destination": "pokhara",
  "category": "Hostels",
  "rating": 4.2,
  "priceFrom": 10,
  "amenities": [
   "Lake access",
   "Lockers",
   "Wi-Fi",
   "Bar"
  ],
  "description": "Easy-going hostel with kayak hire.",
  "rooms": [
   {
    "name": "Dorm Bed",
    "price": 10,
    "sleeps": 1
   },
   {
    "name": "Private Room",
    "price": 28,
    "sleeps": 2
   }
  ],
  "sample": true
 }
];
