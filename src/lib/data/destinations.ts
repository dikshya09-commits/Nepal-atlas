/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Destination, Region } from "../types";

export const destinations: Destination[] = [
 {
  "slug": "kathmandu",
  "name": "Kathmandu",
  "region": "Kathmandu Valley",
  "province": "Bagmati Province",
  "altitude": "1,400 m",
  "coords": [
   85.32,
   27.71
  ],
  "scene": "temple",
  "palette": [
   "#e9b46a",
   "#f6dcb0",
   "#9a8f8a",
   "#6d5a4e",
   "#3b2a22",
   "#B95A42"
  ],
  "short": "A living museum of temples, courtyards and bazaars where every lane leads to a shrine.",
  "heroCaption": "The Kathmandu Valley at golden hour, pagoda roofs layered against the hills.",
  "overview": "Nepal's capital sits in a bowl-shaped valley that holds seven UNESCO-listed monument zones within a few kilometres of each other. Mornings start with bells and butter lamps; evenings end in Thamel's rooftop cafés. It is the arrival point for almost every journey and rewards travellers who give it more than a transit day.",
  "bestMonths": [
   10,
   11,
   3,
   4
  ],
  "bestText": "October–November and March–April",
  "experiences": [
   "Cultural Tours",
   "Spiritual Experiences",
   "Local Food Tours",
   "Photography",
   "Mountain Flights"
  ],
  "gettingThere": "Arrival hub — Tribhuvan International Airport",
  "signature": {
   "title": "Four sacred sites to start with",
   "items": [
    {
     "name": "Pashupatinath",
     "text": "Hindu temple complex on the Bagmati, with evening aarti on the ghats."
    },
    {
     "name": "Boudhanath",
     "text": "One of the largest stupas in the world, the heart of Tibetan Buddhist life in the valley."
    },
    {
     "name": "Swayambhunath",
     "text": "The hilltop \"Monkey Temple\" with the valley's best sunrise panorama."
    },
    {
     "name": "Kathmandu Durbar Square",
     "text": "Former royal palace square, home of the living goddess Kumari."
    }
   ]
  },
  "transport": [
   {
    "mode": "Taxi & ride-hailing",
    "text": "Metered taxis are rare — agree a fare first, or use local ride-hailing apps such as Pathao or inDrive."
   },
   {
    "mode": "Micro-buses & local buses",
    "text": "Cheap and crowded; routes radiate from Ratna Park."
   },
   {
    "mode": "Walking",
    "text": "The old city core (Asan, Indra Chowk, Durbar Square) is best on foot."
   },
   {
    "mode": "Domestic flights",
    "text": "Mountain flights and connections to Pokhara, Lukla and Bharatpur leave from the domestic terminal."
   }
  ],
  "tips": [
   "Carry small notes — many heritage sites charge foreign visitors an entry fee at the gate.",
   "Walk clockwise around stupas and ask before photographing rituals at Pashupatinath.",
   "Dust and traffic peak midday; plan old-city walks for early morning."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Durbar Square, Asan bazaar and Indra Chowk on foot; rooftop dinner in Thamel."
   },
   {
    "day": "Day 2",
    "text": "Sunrise at Swayambhunath, afternoon at Pashupatinath, sunset kora at Boudhanath."
   },
   {
    "day": "Day 3",
    "text": "Day trip to Patan and Bhaktapur, or an early Everest mountain flight."
   }
  ]
 },
 {
  "slug": "pokhara",
  "name": "Pokhara",
  "region": "Gandaki",
  "province": "Gandaki Province",
  "altitude": "820 m",
  "coords": [
   83.99,
   28.21
  ],
  "scene": "lake",
  "palette": [
   "#8fb7c9",
   "#e9efe9",
   "#dfe7ea",
   "#5f7f86",
   "#2e4d4f",
   "#D9A441"
  ],
  "short": "Lakeside calm under the Annapurnas — paragliding, boating and the gateway to great treks.",
  "heroCaption": "Phewa Lake at dawn with the Annapurna range and Machhapuchhre reflected in still water.",
  "overview": "Pokhara is where Nepal exhales. Phewa Lake mirrors a wall of 7,000 and 8,000-metre peaks, Lakeside's cafés spill onto the shore, and the sky fills with paragliders by mid-morning. It is the base for the Annapurna treks and the easiest place in the country to mix adventure with doing nothing at all.",
  "bestMonths": [
   10,
   11,
   12,
   3,
   4
  ],
  "bestText": "October–December and March–April",
  "experiences": [
   "Paragliding",
   "Trekking",
   "Rafting",
   "Photography",
   "Spiritual Experiences"
  ],
  "gettingThere": "≈ 200 km from Kathmandu — 25-min flight or 6–8 h by road",
  "signature": {
   "title": "Lakes and viewpoints",
   "items": [
    {
     "name": "Phewa Lake",
     "text": "Row out to Tal Barahi temple on its island."
    },
    {
     "name": "Begnas & Rupa lakes",
     "text": "Quieter twin lakes east of the city."
    },
    {
     "name": "Sarangkot",
     "text": "Sunrise viewpoint and paragliding launch above the lake."
    },
    {
     "name": "World Peace Pagoda",
     "text": "White stupa on the ridge across the lake; hike up, boat back."
    }
   ]
  },
  "transport": [
   {
    "mode": "Taxi",
    "text": "Plentiful in Lakeside; fares are negotiated."
   },
   {
    "mode": "Rented scooter or bicycle",
    "text": "The easiest way to reach Begnas Lake and the caves."
   },
   {
    "mode": "Boats",
    "text": "Hire a rowing boat at the Lakeside ghats by the hour."
   },
   {
    "mode": "Tourist buses",
    "text": "Daily buses to Kathmandu and Chitwan leave early morning."
   }
  ],
  "tips": [
   "Book paragliding for a morning slot — afternoon thermals bring cloud over the peaks.",
   "Mountain views are clearest after the monsoon (October–November).",
   "Hire boats only from registered stands with life jackets."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Sunrise at Sarangkot, afternoon paddle on Phewa, Lakeside dinner."
   },
   {
    "day": "Day 2",
    "text": "Paragliding flight, then Davis Falls and Gupteshwor Cave."
   },
   {
    "day": "Day 3",
    "text": "Hike to the World Peace Pagoda and boat back across the lake."
   }
  ]
 },
 {
  "slug": "chitwan",
  "name": "Chitwan",
  "region": "Terai",
  "province": "Bagmati Province",
  "altitude": "150 m",
  "coords": [
   84.43,
   27.53
  ],
  "scene": "jungle",
  "palette": [
   "#cfdcb8",
   "#f1edd6",
   "#9fb48a",
   "#4d6b45",
   "#22382a",
   "#B95A42"
  ],
  "short": "Jungle, rivers and one-horned rhinos in Nepal's first national park.",
  "heroCaption": "Morning mist over the Rapti River and the sal forest of Chitwan National Park.",
  "overview": "In the lowland Terai, Chitwan National Park protects grassland and sal forest that shelter the greater one-horned rhinoceros, Bengal tigers, gharial crocodiles and hundreds of bird species. Sauraha village on the park edge is the base for jeep safaris, canoe trips and evenings of Tharu dance.",
  "bestMonths": [
   10,
   11,
   12,
   1,
   2,
   3
  ],
  "bestText": "October–March",
  "experiences": [
   "Jungle Safari",
   "Photography",
   "Cultural Tours",
   "Local Food Tours"
  ],
  "gettingThere": "≈ 150 km from Kathmandu — 5–6 h by road or a short flight to Bharatpur",
  "signature": {
   "title": "Into the jungle",
   "items": [
    {
     "name": "Jeep safari",
     "text": "Half or full day into the core zone with a licensed guide."
    },
    {
     "name": "Dugout canoe",
     "text": "Drift down the Rapti spotting crocodiles and kingfishers."
    },
    {
     "name": "Jungle walk",
     "text": "Guided walks on foot — the most intense way to track wildlife."
    },
    {
     "name": "Tharu stick dance",
     "text": "Evening cultural shows in Sauraha."
    }
   ]
  },
  "transport": [
   {
    "mode": "Tourist bus",
    "text": "Daily to Sauraha from Kathmandu and Pokhara."
   },
   {
    "mode": "Flights",
    "text": "To Bharatpur, then 30 min by taxi."
   },
   {
    "mode": "Bicycles",
    "text": "Ideal for the villages around Sauraha."
   },
   {
    "mode": "Park entry",
    "text": "Only with a licensed guide; permits arranged in Sauraha."
   }
  ],
  "tips": [
   "Wear muted colours and keep quiet on safaris.",
   "February–March grass cutting brings better visibility.",
   "Summer is extremely hot and humid; the park partly closes during the monsoon."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Arrive in Sauraha, sunset by the Rapti, Tharu cultural show."
   },
   {
    "day": "Day 2",
    "text": "Morning canoe then a full-day jeep safari."
   },
   {
    "day": "Day 3",
    "text": "Village cycle and Tharu Cultural Museum before departure."
   }
  ]
 },
 {
  "slug": "lumbini",
  "name": "Lumbini",
  "region": "Terai",
  "province": "Lumbini Province",
  "altitude": "150 m",
  "coords": [
   83.28,
   27.48
  ],
  "scene": "stupa",
  "palette": [
   "#f2d9c4",
   "#fbf1e6",
   "#e1cdb8",
   "#b8957a",
   "#7b5a44",
   "#D9A441"
  ],
  "short": "Birthplace of the Buddha — a quiet garden of monasteries from around the world.",
  "heroCaption": "Prayer flags and a white stupa in the Lumbini monastic zone at dusk.",
  "overview": "Lumbini is the place where Siddhartha Gautama was born, marked by the Maya Devi Temple and an Ashoka pillar from the 3rd century BCE. Around the sacred garden, the monastic zone holds temples built by countries across the Buddhist world. It is calm, spacious and best explored slowly, by bicycle.",
  "bestMonths": [
   10,
   11,
   12,
   1,
   2,
   3
  ],
  "bestText": "October–March",
  "experiences": [
   "Spiritual Experiences",
   "Cultural Tours",
   "Photography"
  ],
  "gettingThere": "≈ 280 km from Kathmandu — flight to Bhairahawa then 30 min",
  "signature": {
   "title": "The sacred garden",
   "items": [
    {
     "name": "Maya Devi Temple",
     "text": "Shelters the marker stone of the Buddha's birthplace."
    },
    {
     "name": "Ashokan Pillar",
     "text": "Inscribed by Emperor Ashoka in 249 BCE."
    },
    {
     "name": "Monastic zone",
     "text": "Dozens of monasteries along a central canal."
    },
    {
     "name": "Eternal Peace Flame",
     "text": "Burning since 1986 at the head of the canal."
    }
   ]
  },
  "transport": [
   {
    "mode": "Bicycle & e-rickshaw",
    "text": "The monastic zone is large — rent a bicycle at the gate."
   },
   {
    "mode": "Flights",
    "text": "Gautam Buddha International Airport at Bhairahawa."
   },
   {
    "mode": "Buses",
    "text": "Overland from Pokhara, Chitwan and the Indian border at Sunauli."
   }
  ],
  "tips": [
   "Dress modestly and remove shoes at temples.",
   "Mornings in winter can be foggy — plan sightseeing later in the day.",
   "Buddha Jayanti (April–May) is busy and beautiful."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Sacred garden and Maya Devi Temple, sunset at the Peace Pagoda."
   },
   {
    "day": "Day 2",
    "text": "Cycle the monastic zone; afternoon at Kapilvastu ruins (Tilaurakot)."
   }
  ]
 },
 {
  "slug": "bhaktapur",
  "name": "Bhaktapur",
  "region": "Kathmandu Valley",
  "province": "Bagmati Province",
  "altitude": "1,400 m",
  "coords": [
   85.43,
   27.67
  ],
  "scene": "temple",
  "palette": [
   "#d97b55",
   "#f3c9a1",
   "#a1705c",
   "#6e3f31",
   "#3a1f18",
   "#D9A441"
  ],
  "short": "Brick lanes, potters' squares and the tallest pagoda in Nepal.",
  "heroCaption": "Nyatapola temple rising five tiers over Taumadhi Square in warm evening light.",
  "overview": "Bhaktapur, the \"city of devotees\", is the best preserved of the valley's three royal cities. Traffic is limited in the core, so its squares feel like a medieval town still in use: potters spin clay in the open, woodcarvers work in courtyards and juju dhau, the city's famous yoghurt, is sold in clay bowls.",
  "bestMonths": [
   10,
   11,
   3,
   4
  ],
  "bestText": "October–November and March–April",
  "experiences": [
   "Cultural Tours",
   "Photography",
   "Local Food Tours"
  ],
  "gettingThere": "≈ 13 km east of Kathmandu — 45 min by taxi",
  "signature": {
   "title": "Four squares",
   "items": [
    {
     "name": "Durbar Square",
     "text": "The 55-Window Palace and the Golden Gate."
    },
    {
     "name": "Taumadhi Square",
     "text": "Nyatapola, Nepal's tallest pagoda."
    },
    {
     "name": "Pottery Square",
     "text": "Wheels, kilns and clay drying in the sun."
    },
    {
     "name": "Dattatreya Square",
     "text": "The oldest quarter, with the Peacock Window."
    }
   ]
  },
  "transport": [
   {
    "mode": "Walking",
    "text": "The core is pedestrian-friendly."
   },
   {
    "mode": "Taxi or bus",
    "text": "From Kathmandu's Ratna Park or by taxi."
   }
  ],
  "tips": [
   "The city entry ticket is checked at the gates — keep it for multi-day visits.",
   "Try juju dhau (king curd) near Durbar Square.",
   "Stay overnight to see the squares after day-trippers leave."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Durbar and Taumadhi squares, pottery square, juju dhau."
   },
   {
    "day": "Day 2",
    "text": "Sunrise walk, then hike or drive to Nagarkot for sunset."
   }
  ]
 },
 {
  "slug": "patan",
  "name": "Patan",
  "region": "Kathmandu Valley",
  "province": "Bagmati Province",
  "altitude": "1,350 m",
  "coords": [
   85.32,
   27.67
  ],
  "scene": "temple",
  "palette": [
   "#c8b7d6",
   "#f2e6df",
   "#b8aab9",
   "#6f5b6b",
   "#3a2c35",
   "#D9A441"
  ],
  "short": "The city of fine arts — metalwork, museums and the most elegant Durbar Square.",
  "heroCaption": "Krishna Mandir's stone shikhara above Patan Durbar Square at twilight.",
  "overview": "Also called Lalitpur, Patan sits just across the Bagmati from Kathmandu yet feels a world apart. Its Durbar Square is a dense gallery of Newar architecture, the Patan Museum is one of the finest in South Asia, and backstreet workshops still cast bronze statues by the lost-wax method.",
  "bestMonths": [
   10,
   11,
   3,
   4
  ],
  "bestText": "October–November and March–April",
  "experiences": [
   "Cultural Tours",
   "Photography",
   "Local Food Tours"
  ],
  "gettingThere": "≈ 5 km south of central Kathmandu",
  "signature": {
   "title": "Made in Patan",
   "items": [
    {
     "name": "Patan Museum",
     "text": "Bronze and stone art in a restored palace wing."
    },
    {
     "name": "Golden Temple",
     "text": "A 12th-century Buddhist monastery (Hiranya Varna Mahavihar)."
    },
    {
     "name": "Krishna Mandir",
     "text": "Stone temple with Mahabharata reliefs."
    },
    {
     "name": "Metal workshops",
     "text": "Watch lost-wax casting in the side lanes."
    }
   ]
  },
  "transport": [
   {
    "mode": "Taxi",
    "text": "Short ride from Thamel or Durbar Marg."
   },
   {
    "mode": "Walking",
    "text": "Patan Gate to Durbar Square is a lovely stroll."
   }
  ],
  "tips": [
   "Allow a few hours for the Patan Museum.",
   "Jawalakhel is a good area for Tibetan carpets and handicrafts."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Durbar Square, Patan Museum, Golden Temple and a Newari dinner."
   }
  ]
 },
 {
  "slug": "mustang",
  "name": "Mustang",
  "region": "High Himalaya",
  "province": "Gandaki Province",
  "altitude": "2,800–3,800 m",
  "coords": [
   83.95,
   29
  ],
  "scene": "desert",
  "palette": [
   "#7fa6c9",
   "#e8dcc6",
   "#d9a77a",
   "#a8643f",
   "#6e3a24",
   "#B95A42"
  ],
  "short": "A high desert kingdom of red cliffs, cave dwellings and walled Lo Manthang.",
  "heroCaption": "Eroded ochre cliffs and the walled city of Lo Manthang under a deep blue sky.",
  "overview": "Beyond the Annapurnas lies the rain shadow of Mustang — wind-carved canyons, apple orchards in Lower Mustang and, further north, the restricted region of Upper Mustang with its walled capital Lo Manthang. Culturally Tibetan, it feels unlike anywhere else in Nepal.",
  "bestMonths": [
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "bestText": "March–October (it lies in a rain shadow)",
  "experiences": [
   "Trekking",
   "Photography",
   "Spiritual Experiences",
   "Cultural Tours"
  ],
  "gettingThere": "Flight Pokhara → Jomsom (≈ 20 min) or a long jeep ride",
  "signature": {
   "title": "Upper and Lower Mustang",
   "items": [
    {
     "name": "Lo Manthang",
     "text": "15th-century walled city and royal palace."
    },
    {
     "name": "Muktinath",
     "text": "Temple sacred to both Hindus and Buddhists, at 3,710 m."
    },
    {
     "name": "Kagbeni",
     "text": "Gateway village to the restricted upper region."
    },
    {
     "name": "Sky caves",
     "text": "Cliff dwellings carved centuries ago."
    }
   ]
  },
  "transport": [
   {
    "mode": "Flights to Jomsom",
    "text": "Morning-only, weather dependent."
   },
   {
    "mode": "Jeeps",
    "text": "The road now reaches Lo Manthang; rough and long."
   },
   {
    "mode": "Trekking",
    "text": "Classic 10–14 day treks from Jomsom."
   }
  ],
  "tips": [
   "Upper Mustang requires a special restricted-area permit arranged through a registered agency — check current rules.",
   "Strong afternoon winds blow up the Kali Gandaki valley.",
   "Acclimatise: Lo Manthang is about 3,800 m."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Fly to Jomsom, walk to Kagbeni."
   },
   {
    "day": "Day 2",
    "text": "Muktinath temple, return to Jomsom via Marpha's apple orchards."
   },
   {
    "day": "Day 3+",
    "text": "Upper Mustang trek or jeep journey to Lo Manthang."
   }
  ]
 },
 {
  "slug": "nagarkot",
  "name": "Nagarkot",
  "region": "Kathmandu Valley",
  "province": "Bagmati Province",
  "altitude": "2,175 m",
  "coords": [
   85.52,
   27.72
  ],
  "scene": "peaks",
  "palette": [
   "#f0a77a",
   "#fbe1c6",
   "#e4d6dc",
   "#6f6b86",
   "#353a52",
   "#D9A441"
  ],
  "short": "A ridge-top village famous for Himalayan sunrise views on clear days.",
  "heroCaption": "Sunrise from the Nagarkot ridge, layered blue hills below a pink Himalayan skyline.",
  "overview": "On the eastern rim of the Kathmandu Valley, Nagarkot offers a wide panorama of the Himalaya stretching from Langtang towards Everest when skies are clear. It is a quiet overnight escape from the city and the start of gentle day hikes.",
  "bestMonths": [
   10,
   11,
   12,
   1
  ],
  "bestText": "October–January for the clearest skies",
  "experiences": [
   "Photography",
   "Trekking"
  ],
  "gettingThere": "≈ 32 km from Kathmandu — 1.5 h by road",
  "signature": {
   "title": "Sunrise ritual",
   "items": [
    {
     "name": "View tower",
     "text": "Walk up before dawn for a 360° panorama."
    },
    {
     "name": "Changu Narayan hike",
     "text": "Downhill walk to the valley's oldest temple."
    },
    {
     "name": "Telkot ridge",
     "text": "Pine forest trail along the ridge."
    }
   ]
  },
  "transport": [
   {
    "mode": "Taxi or private car",
    "text": "Easiest from Kathmandu or Bhaktapur."
   },
   {
    "mode": "Local bus",
    "text": "Via Bhaktapur, slow but cheap."
   }
  ],
  "tips": [
   "Views vary hugely with weather — stay at least one night.",
   "Nights are cold in winter; pack a warm layer."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Afternoon drive, sunset at the view tower."
   },
   {
    "day": "Day 2",
    "text": "Sunrise, then hike down to Changu Narayan."
   }
  ]
 },
 {
  "slug": "bandipur",
  "name": "Bandipur",
  "region": "Gandaki",
  "province": "Gandaki Province",
  "altitude": "1,030 m",
  "coords": [
   84.41,
   27.94
  ],
  "scene": "ridge",
  "palette": [
   "#a9c4d4",
   "#eef0e6",
   "#d3dcdc",
   "#6c8a77",
   "#34503f",
   "#B95A42"
  ],
  "short": "A car-free Newar hill town frozen in the trading days of the old Tibet route.",
  "heroCaption": "Bandipur's traditional houses on the ridge, with the Annapurnas beyond.",
  "overview": "Perched on a saddle above the Prithvi Highway, Bandipur was a trading town for Newar merchants. Its pedestrian bazaar of three-storey houses with carved windows, quiet viewpoints and caves makes it the perfect slow stop between Kathmandu and Pokhara.",
  "bestMonths": [
   10,
   11,
   12,
   3,
   4
  ],
  "bestText": "October–December and March–April",
  "experiences": [
   "Cultural Tours",
   "Photography",
   "Trekking"
  ],
  "gettingThere": "≈ 140 km from Kathmandu — 4–5 h by road via Dumre",
  "signature": {
   "title": "Slow town",
   "items": [
    {
     "name": "Main bazaar",
     "text": "Car-free street of Newar merchant houses."
    },
    {
     "name": "Tundikhel",
     "text": "Grassy parade ground with mountain views."
    },
    {
     "name": "Siddha Cave",
     "text": "One of Nepal's largest caves, a short hike down."
    },
    {
     "name": "Thani Mai temple",
     "text": "Hilltop sunrise viewpoint."
    }
   ]
  },
  "transport": [
   {
    "mode": "Bus to Dumre",
    "text": "Then a 30-minute jeep ride up the hill."
   },
   {
    "mode": "Walking",
    "text": "The town itself is car-free."
   }
  ],
  "tips": [
   "Stay overnight — evenings in the bazaar are the highlight.",
   "Siddha Cave needs a local guide and a torch."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Arrive, wander the bazaar, sunset at Tundikhel."
   },
   {
    "day": "Day 2",
    "text": "Sunrise at Thani Mai, Siddha Cave, continue to Pokhara."
   }
  ]
 },
 {
  "slug": "janakpur",
  "name": "Janakpur",
  "region": "Terai",
  "province": "Madhesh Province",
  "altitude": "75 m",
  "coords": [
   85.92,
   26.73
  ],
  "scene": "plains",
  "palette": [
   "#f3c278",
   "#fbeccc",
   "#efd8b3",
   "#c9a26f",
   "#7a5a35",
   "#B95A42"
  ],
  "short": "Mithila art, sacred ponds and the marble Janaki Mandir.",
  "heroCaption": "The white domes of Janaki Mandir glowing over a ceremonial pond.",
  "overview": "Janakpur is the heart of the Mithila region and, in the Ramayana, the birthplace of Sita. The Janaki Mandir, a white palace-temple built in 1910, dominates the city, while women's Mithila paintings decorate homes and walls. Festivals here — Vivaha Panchami, Chhath — are among the most colourful in South Asia.",
  "bestMonths": [
   10,
   11,
   12,
   1,
   2
  ],
  "bestText": "October–February",
  "experiences": [
   "Cultural Tours",
   "Spiritual Experiences",
   "Photography"
  ],
  "gettingThere": "≈ 225 km from Kathmandu — 30-min flight",
  "signature": {
   "title": "Mithila life",
   "items": [
    {
     "name": "Janaki Mandir",
     "text": "Hindu-Rajput style temple of Sita."
    },
    {
     "name": "Janakpur Women's Art Centre",
     "text": "Mithila paintings and ceramics."
    },
    {
     "name": "Sacred ponds",
     "text": "Ganga Sagar and Dhanush Sagar at dawn."
    }
   ]
  },
  "transport": [
   {
    "mode": "Flights",
    "text": "Daily from Kathmandu."
   },
   {
    "mode": "E-rickshaws",
    "text": "The easy way around town."
   }
  ],
  "tips": [
   "Visit Janaki Mandir at evening aarti.",
   "Summers are very hot; winter has foggy mornings."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Janaki Mandir, sacred ponds at dusk."
   },
   {
    "day": "Day 2",
    "text": "Mithila art centre and villages."
   }
  ]
 },
 {
  "slug": "everest",
  "name": "Everest Region",
  "region": "High Himalaya",
  "province": "Koshi Province",
  "altitude": "2,800–5,550 m",
  "coords": [
   86.72,
   27.85
  ],
  "scene": "peaks",
  "palette": [
   "#2e4f7a",
   "#b8cde0",
   "#f4f7fa",
   "#8aa0b5",
   "#3d4f62",
   "#D9A441"
  ],
  "short": "The Khumbu — Sherpa villages, monasteries and the roof of the world.",
  "heroCaption": "Snowfields and the summit pyramid of Everest above the Khumbu glacier.",
  "overview": "The Khumbu valley in Sagarmatha National Park (a UNESCO World Heritage Site) leads from the airstrip at Lukla to the foot of Mount Everest, at 8,849 m the highest point on Earth. Sherpa villages like Namche Bazaar, monasteries like Tengboche and turquoise lakes at Gokyo make it far more than a single-summit trip.",
  "bestMonths": [
   3,
   4,
   5,
   10,
   11
  ],
  "bestText": "March–May and October–November",
  "experiences": [
   "Trekking",
   "Mountaineering",
   "Mountain Flights",
   "Photography"
  ],
  "gettingThere": "35-min flight Kathmandu (or Ramechhap) → Lukla",
  "signature": {
   "title": "Khumbu highlights",
   "items": [
    {
     "name": "Namche Bazaar",
     "text": "Sherpa trading town and acclimatisation stop at 3,440 m."
    },
    {
     "name": "Tengboche Monastery",
     "text": "Facing Ama Dablam, the spiritual centre of the Khumbu."
    },
    {
     "name": "Kala Patthar",
     "text": "5,545 m viewpoint with the classic Everest view."
    },
    {
     "name": "Gokyo Lakes",
     "text": "Turquoise glacial lakes in a parallel valley."
    }
   ]
  },
  "transport": [
   {
    "mode": "Flights to Lukla",
    "text": "Weather-dependent; build buffer days."
   },
   {
    "mode": "On foot",
    "text": "No roads beyond Lukla — trails, porters and yaks."
   },
   {
    "mode": "Helicopters",
    "text": "Charter options for return or emergencies."
   }
  ],
  "tips": [
   "Plan acclimatisation days at Namche and Dingboche.",
   "Get insurance that covers helicopter evacuation at altitude.",
   "Permits: Sagarmatha National Park plus a local area fee — check current requirements."
  ],
  "itinerary": [
   {
    "day": "Day 1–2",
    "text": "Fly to Lukla, trek to Namche Bazaar."
   },
   {
    "day": "Day 3–6",
    "text": "Acclimatise, continue via Tengboche and Dingboche."
   },
   {
    "day": "Day 7–9",
    "text": "Everest Base Camp and Kala Patthar, start descent."
   }
  ]
 },
 {
  "slug": "annapurna",
  "name": "Annapurna Region",
  "region": "High Himalaya",
  "province": "Gandaki Province",
  "altitude": "1,000–5,416 m",
  "coords": [
   83.85,
   28.55
  ],
  "scene": "peaks",
  "palette": [
   "#e48a6a",
   "#f7d6bf",
   "#f8ede6",
   "#9e8a91",
   "#4b4552",
   "#D9A441"
  ],
  "short": "Nepal's most varied trekking region, from rhododendron forest to high passes.",
  "heroCaption": "Annapurna South and Hiunchuli glowing pink above the sanctuary at sunset.",
  "overview": "The Annapurna Conservation Area wraps around one of the great Himalayan massifs. Treks range from the short Poon Hill circuit to the Annapurna Base Camp sanctuary and the full circuit over the 5,416 m Thorong La. Teahouses are comfortable and villages are home to Gurung, Magar and Thakali communities.",
  "bestMonths": [
   3,
   4,
   10,
   11
  ],
  "bestText": "March–April and October–November",
  "experiences": [
   "Trekking",
   "Photography",
   "Mountaineering",
   "Spiritual Experiences"
  ],
  "gettingThere": "Trailheads 1–3 h by road from Pokhara",
  "signature": {
   "title": "Choose your trail",
   "items": [
    {
     "name": "Poon Hill",
     "text": "3–5 days; sunrise over Dhaulagiri and Annapurna."
    },
    {
     "name": "Annapurna Base Camp",
     "text": "7–12 days into a ring of peaks."
    },
    {
     "name": "Annapurna Circuit",
     "text": "12–18 days over Thorong La."
    },
    {
     "name": "Mardi Himal",
     "text": "Quiet ridge trek below Machhapuchhre."
    }
   ]
  },
  "transport": [
   {
    "mode": "Jeep or bus from Pokhara",
    "text": "To Nayapul, Ulleri, Ghandruk or Besisahar."
   },
   {
    "mode": "On foot",
    "text": "Teahouse trails link the villages."
   }
  ],
  "tips": [
   "An ACAP entry permit is required; trekking rules change — check current guide requirements.",
   "Book ABC teahouses ahead in peak season.",
   "Spring brings rhododendron blooms below 3,000 m."
  ],
  "itinerary": [
   {
    "day": "Day 1",
    "text": "Drive from Pokhara, trek to Tikhedhunga."
   },
   {
    "day": "Day 2–3",
    "text": "Ghorepani and sunrise at Poon Hill."
   },
   {
    "day": "Day 4",
    "text": "Ghandruk village, return to Pokhara."
   }
  ]
 }
];

export const regions: Region[] = [
 {
  "name": "Kathmandu Valley",
  "blurb": "Three royal cities, seven UNESCO monument zones and the country's cultural heart."
 },
 {
  "name": "Gandaki",
  "blurb": "Lakes, hill towns and the doorway to the Annapurnas."
 },
 {
  "name": "Terai",
  "blurb": "Subtropical lowlands of jungle parks, Mithila art and the Buddha's birthplace."
 },
 {
  "name": "High Himalaya",
  "blurb": "Eight of the world's fourteen 8,000-metre peaks and the trails that reach them."
 }
];
