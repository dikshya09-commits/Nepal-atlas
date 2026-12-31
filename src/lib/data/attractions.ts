/* Sample content. Replace with database/API data later — see lib/api.ts */
import type { Attraction } from "../types";

export const attractionCategories = [
 "Mountains",
 "Lakes",
 "Temples",
 "Historical places",
 "National parks",
 "Waterfalls",
 "Viewpoints",
 "Trekking destinations",
 "Adventure locations"
] as const;

export const attractions: Attraction[] = [
 {
  "slug": "pashupatinath",
  "name": "Pashupatinath Temple",
  "destination": "kathmandu",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.35,
   27.71
  ],
  "description": "Nepal's holiest Hindu temple, dedicated to Shiva, on the banks of the Bagmati. Pilgrims, sadhus and cremation ghats make it one of the most intense places in the country. Only Hindus may enter the main temple; visitors watch from the opposite bank.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "5 km from Thamel",
  "howToReach": "Taxi from Thamel (20 min) or walk from Boudhanath (40 min)",
  "tips": [
   "Evening aarti on the ghats starts around sunset.",
   "Be respectful around cremations — no close-up photos."
  ]
 },
 {
  "slug": "boudhanath",
  "name": "Boudhanath Stupa",
  "destination": "kathmandu",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.36,
   27.72
  ],
  "description": "A vast white dome crowned by the all-seeing eyes of the Buddha, ringed by monasteries, butter lamps and rooftop cafés. Join the clockwise kora at dusk with Tibetan pilgrims.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "7 km from Thamel",
  "howToReach": "Taxi (25 min); local buses to Chabahil",
  "tips": [
   "Go at sunset for the kora.",
   "Rooftop cafés give the best views of the dome."
  ]
 },
 {
  "slug": "swayambhunath",
  "name": "Swayambhunath",
  "destination": "kathmandu",
  "category": "Viewpoints",
  "type": "Spiritual",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.29,
   27.715
  ],
  "description": "The hilltop \"Monkey Temple\", reached by 365 steps, with an ancient stupa and sweeping views across the valley.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "3 km from Thamel",
  "howToReach": "Walk (40 min) or taxi to the east stairway",
  "tips": [
   "Keep food out of sight — the monkeys are bold.",
   "Sunrise brings the clearest valley views."
  ]
 },
 {
  "slug": "ktm-durbar",
  "name": "Kathmandu Durbar Square",
  "destination": "kathmandu",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.307,
   27.704
  ],
  "description": "Former royal palace square with Hanuman Dhoka, dozens of temples and Kumari Ghar, home of the living goddess.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "1.5 km from Thamel",
  "howToReach": "Walk via Indra Chowk and Asan",
  "tips": [
   "Keep your ticket for repeat entry.",
   "Kumari may appear at her window in the courtyard; photos are not allowed."
  ]
 },
 {
  "slug": "garden-dreams",
  "name": "Garden of Dreams",
  "destination": "kathmandu",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.315,
   27.714
  ],
  "description": "A restored neo-classical garden from the 1920s, a calm escape at the edge of Thamel.",
  "fee": "Small entry fee",
  "distance": "Next to Thamel",
  "howToReach": "Walk",
  "tips": [
   "A good mid-afternoon break from the traffic."
  ]
 },
 {
  "slug": "shivapuri",
  "name": "Shivapuri Nagarjun National Park",
  "destination": "kathmandu",
  "category": "National parks",
  "type": "Nature",
  "budget": "Low",
  "season": "Oct–May",
  "coords": [
   85.39,
   27.8
  ],
  "description": "Forested hills on the valley's northern rim with day hikes to Shivapuri peak (2,732 m) and Nagi Gompa.",
  "fee": "Park entry fee",
  "distance": "12 km north of Thamel",
  "howToReach": "Taxi to Budhanilkantha gate",
  "tips": [
   "Start early; carry water.",
   "Combine with Budhanilkantha's sleeping Vishnu."
  ]
 },
 {
  "slug": "patan-durbar",
  "name": "Patan Durbar Square",
  "destination": "patan",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.325,
   27.673
  ],
  "description": "The most refined of the valley's three royal squares, with Krishna Mandir and the Patan Museum.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "5 km from Thamel",
  "howToReach": "Taxi (20 min) or walk via Patan Gate",
  "tips": [
   "Museum café is a pleasant lunch stop."
  ]
 },
 {
  "slug": "golden-temple",
  "name": "Golden Temple (Hiranya Varna Mahavihar)",
  "destination": "patan",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.323,
   27.676
  ],
  "description": "A gilded 12th-century Buddhist monastery courtyard tucked behind a narrow lane.",
  "fee": "Small entry fee",
  "distance": "Short walk from Patan Durbar Square",
  "howToReach": "Walk",
  "tips": [
   "Remove leather items and shoes inside."
  ]
 },
 {
  "slug": "bhaktapur-durbar",
  "name": "Bhaktapur Durbar Square",
  "destination": "bhaktapur",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Low",
  "season": "All year",
  "coords": [
   85.428,
   27.672
  ],
  "description": "Palace square with the Golden Gate, the 55-Window Palace and stone temples, at the heart of a car-free old town.",
  "fee": "City entry ticket for foreign visitors (check current rate)",
  "distance": "13 km from Kathmandu",
  "howToReach": "Taxi (45 min) or bus from Ratna Park",
  "tips": [
   "Stay for sunset when tour groups leave."
  ]
 },
 {
  "slug": "nyatapola",
  "name": "Nyatapola Temple",
  "destination": "bhaktapur",
  "category": "Temples",
  "type": "Culture",
  "budget": "Free",
  "season": "All year",
  "coords": [
   85.429,
   27.671
  ],
  "description": "Five-tiered pagoda from 1702, the tallest in Nepal, guarded by stone figures on its stairway.",
  "fee": "Included with Bhaktapur entry",
  "distance": "In Taumadhi Square",
  "howToReach": "Walk from Durbar Square",
  "tips": [
   "Climb the steps for a view over the square."
  ]
 },
 {
  "slug": "nagarkot-tower",
  "name": "Nagarkot View Tower",
  "destination": "nagarkot",
  "category": "Viewpoints",
  "type": "Nature",
  "budget": "Free",
  "season": "Oct–Jan",
  "coords": [
   85.52,
   27.715
  ],
  "description": "Hilltop tower with a Himalayan panorama from Langtang towards the Everest massif on clear mornings.",
  "fee": "Free",
  "distance": "32 km from Kathmandu",
  "howToReach": "Walk (45 min) from the village before dawn",
  "tips": [
   "Bring a head torch and a warm jacket."
  ]
 },
 {
  "slug": "phewa",
  "name": "Phewa Lake & Tal Barahi",
  "destination": "pokhara",
  "category": "Lakes",
  "type": "Nature",
  "budget": "Low",
  "season": "All year",
  "coords": [
   83.95,
   28.21
  ],
  "description": "Pokhara's second-largest lake and centrepiece, with the Tal Barahi temple on an island and the Annapurnas reflected on calm mornings.",
  "fee": "Free; boat hire paid by the hour",
  "distance": "Lakeside, central Pokhara",
  "howToReach": "Walk to the Lakeside ghats",
  "tips": [
   "Calm water and clear reflections are best before 9 am."
  ]
 },
 {
  "slug": "sarangkot",
  "name": "Sarangkot",
  "destination": "pokhara",
  "category": "Viewpoints",
  "type": "Adventure",
  "budget": "Free",
  "season": "Oct–Apr",
  "coords": [
   83.94,
   28.24
  ],
  "description": "Ridge viewpoint above the lake with sunrise over Dhaulagiri, Annapurna and Machhapuchhre — and Pokhara's main paragliding launch.",
  "fee": "Small viewpoint fee",
  "distance": "≈ 10 km from Lakeside",
  "howToReach": "Taxi (30 min) or a 2-hour hike",
  "tips": [
   "Leave Lakeside by 5 am for sunrise in autumn."
  ]
 },
 {
  "slug": "peace-pagoda",
  "name": "World Peace Pagoda",
  "destination": "pokhara",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Free",
  "season": "All year",
  "coords": [
   83.94,
   28.2
  ],
  "description": "A white Buddhist stupa on the ridge south of Phewa Lake with a superb lake-and-mountain view.",
  "fee": "Free",
  "distance": "Across Phewa Lake",
  "howToReach": "Boat across, then a 45-min hike",
  "tips": [
   "Dress modestly; quiet please on the upper level."
  ]
 },
 {
  "slug": "davis-falls",
  "name": "Davis Falls",
  "destination": "pokhara",
  "category": "Waterfalls",
  "type": "Nature",
  "budget": "Low",
  "season": "Jun–Oct",
  "coords": [
   83.96,
   28.19
  ],
  "description": "Phewa's outflow plunges into an underground tunnel — most dramatic during and after the monsoon.",
  "fee": "Small entry fee",
  "distance": "2 km south of Lakeside",
  "howToReach": "Taxi or bicycle",
  "tips": [
   "Pair with Gupteshwor Cave across the road."
  ]
 },
 {
  "slug": "begnas",
  "name": "Begnas Lake",
  "destination": "pokhara",
  "category": "Lakes",
  "type": "Nature",
  "budget": "Free",
  "season": "All year",
  "coords": [
   84.1,
   28.17
  ],
  "description": "A quieter lake 15 km east of the city with fish farms, rowing boats and village trails.",
  "fee": "Free",
  "distance": "15 km from Lakeside",
  "howToReach": "Scooter, taxi or local bus",
  "tips": [
   "Hike the ridge between Begnas and Rupa lakes."
  ]
 },
 {
  "slug": "chitwan-np",
  "name": "Chitwan National Park",
  "destination": "chitwan",
  "category": "National parks",
  "type": "Nature",
  "budget": "Mid",
  "season": "Oct–Mar",
  "coords": [
   84.4,
   27.5
  ],
  "description": "UNESCO-listed park of grassland and sal forest, home to one-horned rhinos, tigers, sloth bears, gharials and over 500 bird species.",
  "fee": "Park permit for foreign visitors (check current rate)",
  "distance": "Sauraha is at the park edge",
  "howToReach": "Enter with a licensed guide from Sauraha",
  "tips": [
   "Morning safaris see the most activity.",
   "Never enter without a guide."
  ]
 },
 {
  "slug": "rapti",
  "name": "Rapti River canoe",
  "destination": "chitwan",
  "category": "Adventure locations",
  "type": "Adventure",
  "budget": "Mid",
  "season": "Oct–Mar",
  "coords": [
   84.49,
   27.57
  ],
  "description": "Silent dugout canoe trips down the Rapti and Budhi Rapti watching for mugger crocodiles and kingfishers.",
  "fee": "Included in canoe trip price",
  "distance": "At Sauraha",
  "howToReach": "Book with a guide in Sauraha",
  "tips": [
   "Combine with a jungle walk back."
  ]
 },
 {
  "slug": "tharu-museum",
  "name": "Tharu Cultural Museum",
  "destination": "chitwan",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Low",
  "season": "All year",
  "coords": [
   84.49,
   27.58
  ],
  "description": "Small museum on the indigenous Tharu people, their mud-walled homes and murals.",
  "fee": "Small entry fee",
  "distance": "In Sauraha",
  "howToReach": "Walk or bicycle",
  "tips": [
   "Then cycle out to a Tharu village."
  ]
 },
 {
  "slug": "maya-devi",
  "name": "Maya Devi Temple",
  "destination": "lumbini",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "All year",
  "coords": [
   83.276,
   27.469
  ],
  "description": "The temple enclosing the marker stone of the Buddha's birthplace, beside the sacred pond and Ashoka pillar.",
  "fee": "Ticketed for foreign visitors (check current rate)",
  "distance": "Centre of the Lumbini garden",
  "howToReach": "Walk or e-rickshaw from the gate",
  "tips": [
   "Shoes off; no photography inside."
  ]
 },
 {
  "slug": "monastic-zone",
  "name": "Lumbini Monastic Zone",
  "destination": "lumbini",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Free",
  "season": "Oct–Mar",
  "coords": [
   83.27,
   27.48
  ],
  "description": "Monasteries built by Buddhist communities from Myanmar, Thailand, China, Germany, Vietnam and more along a long central canal.",
  "fee": "Free (some monasteries ask for donations)",
  "distance": "Lumbini",
  "howToReach": "Bicycle or e-rickshaw",
  "tips": [
   "Distances are long — rent a bicycle."
  ]
 },
 {
  "slug": "ashoka-pillar",
  "name": "Ashokan Pillar",
  "destination": "lumbini",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Free",
  "season": "All year",
  "coords": [
   83.276,
   27.47
  ],
  "description": "A sandstone pillar raised by Emperor Ashoka in 249 BCE, whose inscription confirms Lumbini as the Buddha's birthplace.",
  "fee": "Included with Maya Devi entry",
  "distance": "Beside Maya Devi Temple",
  "howToReach": "Walk",
  "tips": [
   "Read the translation on the information board."
  ]
 },
 {
  "slug": "lo-manthang",
  "name": "Lo Manthang",
  "destination": "mustang",
  "category": "Historical places",
  "type": "Culture",
  "budget": "High",
  "season": "Mar–Oct",
  "coords": [
   83.95,
   29.18
  ],
  "description": "The walled capital of the former Kingdom of Lo, with whitewashed monasteries and medieval murals.",
  "fee": "Upper Mustang restricted-area permit required (check current rate)",
  "distance": "≈ 80 km north of Jomsom",
  "howToReach": "Trek (8–10 days) or jeep from Jomsom",
  "tips": [
   "Permits require a registered agency and guide."
  ]
 },
 {
  "slug": "muktinath",
  "name": "Muktinath Temple",
  "destination": "mustang",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "Mar–Nov",
  "coords": [
   83.87,
   28.82
  ],
  "description": "At 3,710 m, a temple holy to Hindus and Buddhists with 108 water spouts and an eternal natural flame.",
  "fee": "Annapurna conservation area permit applies",
  "distance": "≈ 20 km from Jomsom",
  "howToReach": "Jeep from Jomsom or trek",
  "tips": [
   "Arrive in the morning before wind picks up."
  ]
 },
 {
  "slug": "kagbeni",
  "name": "Kagbeni",
  "destination": "mustang",
  "category": "Trekking destinations",
  "type": "Culture",
  "budget": "Low",
  "season": "Mar–Nov",
  "coords": [
   83.79,
   28.84
  ],
  "description": "Mud-brick village at the confluence of the Kali Gandaki and Jhong rivers, gateway to Upper Mustang.",
  "fee": "Annapurna conservation area permit applies",
  "distance": "10 km from Jomsom",
  "howToReach": "Walk or jeep from Jomsom",
  "tips": [
   "Climb to the red monastery for views."
  ]
 },
 {
  "slug": "bandipur-bazaar",
  "name": "Bandipur Bazaar",
  "destination": "bandipur",
  "category": "Historical places",
  "type": "Culture",
  "budget": "Free",
  "season": "All year",
  "coords": [
   84.41,
   27.94
  ],
  "description": "Pedestrian high street of 18th-century Newar merchant houses, now guesthouses and cafés.",
  "fee": "Free",
  "distance": "Centre of Bandipur",
  "howToReach": "Walk",
  "tips": [
   "Best in the evening when lanterns come on."
  ]
 },
 {
  "slug": "siddha-cave",
  "name": "Siddha Cave",
  "destination": "bandipur",
  "category": "Adventure locations",
  "type": "Adventure",
  "budget": "Low",
  "season": "Oct–May",
  "coords": [
   84.42,
   27.93
  ],
  "description": "One of the largest caves in Nepal with huge chambers of stalactites.",
  "fee": "Entry fee with guide",
  "distance": "1.5 h walk below Bandipur",
  "howToReach": "Hike with a local guide",
  "tips": [
   "Bring a torch and shoes with grip."
  ]
 },
 {
  "slug": "janaki-mandir",
  "name": "Janaki Mandir",
  "destination": "janakpur",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Low",
  "season": "Oct–Feb",
  "coords": [
   85.925,
   26.73
  ],
  "description": "A white marble and stone temple-palace from 1910 dedicated to Sita, centre of Mithila devotion.",
  "fee": "Small entry fee for some sections",
  "distance": "Centre of Janakpur",
  "howToReach": "Walk or e-rickshaw",
  "tips": [
   "Evening aarti is the most atmospheric time."
  ]
 },
 {
  "slug": "ganga-sagar",
  "name": "Ganga Sagar",
  "destination": "janakpur",
  "category": "Lakes",
  "type": "Spiritual",
  "budget": "Free",
  "season": "Oct–Feb",
  "coords": [
   85.93,
   26.728
  ],
  "description": "Sacred pond where pilgrims bathe at dawn, ringed by small shrines.",
  "fee": "Free",
  "distance": "Near Janaki Mandir",
  "howToReach": "Walk",
  "tips": [
   "Visit at dawn for daily rituals."
  ]
 },
 {
  "slug": "ebc",
  "name": "Everest Base Camp",
  "destination": "everest",
  "category": "Trekking destinations",
  "type": "Adventure",
  "budget": "High",
  "season": "Mar–May, Oct–Nov",
  "coords": [
   86.85,
   28
  ],
  "description": "The 5,364 m base camp at the foot of the Khumbu Icefall, the goal of one of the world's great treks.",
  "fee": "Sagarmatha NP permit + local area fee (check current rate)",
  "distance": "12–14 day round trip from Lukla",
  "howToReach": "Fly to Lukla, trek via Namche and Dingboche",
  "tips": [
   "Build in two acclimatisation days.",
   "Turn back if you have altitude symptoms."
  ]
 },
 {
  "slug": "kala-patthar",
  "name": "Kala Patthar",
  "destination": "everest",
  "category": "Viewpoints",
  "type": "Adventure",
  "budget": "High",
  "season": "Mar–May, Oct–Nov",
  "coords": [
   86.83,
   27.99
  ],
  "description": "A 5,545 m black rock hill above Gorak Shep with the closest classic view of Everest's summit.",
  "fee": "Covered by Everest region permits",
  "distance": "Above Gorak Shep",
  "howToReach": "Pre-dawn climb from Gorak Shep",
  "tips": [
   "Sunset is as good as sunrise and less crowded."
  ]
 },
 {
  "slug": "mt-everest",
  "name": "Mount Everest (Sagarmatha)",
  "destination": "everest",
  "category": "Mountains",
  "type": "Adventure",
  "budget": "High",
  "season": "Mar–May",
  "coords": [
   86.925,
   27.988
  ],
  "description": "At 8,849 m, the highest mountain on Earth, called Sagarmatha in Nepali and Chomolungma in Tibetan.",
  "fee": "Expedition royalties apply for climbing",
  "distance": "Seen from Kala Patthar or on mountain flights",
  "howToReach": "Mountain flight from Kathmandu or trek",
  "tips": [
   "Mountain flights show it in an hour with no trekking."
  ]
 },
 {
  "slug": "namche",
  "name": "Namche Bazaar",
  "destination": "everest",
  "category": "Trekking destinations",
  "type": "Culture",
  "budget": "Mid",
  "season": "Mar–May, Oct–Nov",
  "coords": [
   86.71,
   27.805
  ],
  "description": "The Sherpa capital of the Khumbu, a horseshoe of lodges, bakeries and shops at 3,440 m.",
  "fee": "Covered by Everest region permits",
  "distance": "2 days' trek from Lukla",
  "howToReach": "Trek from Lukla",
  "tips": [
   "Hike to the Everest View Hotel ridge on your rest day."
  ]
 },
 {
  "slug": "gokyo",
  "name": "Gokyo Lakes",
  "destination": "everest",
  "category": "Lakes",
  "type": "Nature",
  "budget": "High",
  "season": "Mar–May, Oct–Nov",
  "coords": [
   86.69,
   27.95
  ],
  "description": "A chain of turquoise glacial lakes below Gokyo Ri, among the highest freshwater lake systems on Earth.",
  "fee": "Covered by Everest region permits",
  "distance": "4–5 days from Namche",
  "howToReach": "Trek via Dole and Machhermo",
  "tips": [
   "Gokyo Ri sunrise rivals Kala Patthar."
  ]
 },
 {
  "slug": "tengboche",
  "name": "Tengboche Monastery",
  "destination": "everest",
  "category": "Temples",
  "type": "Spiritual",
  "budget": "Mid",
  "season": "Mar–May, Oct–Nov",
  "coords": [
   86.764,
   27.836
  ],
  "description": "The largest monastery in the Khumbu, set on a ridge facing Ama Dablam, Everest and Lhotse.",
  "fee": "Covered by Everest region permits",
  "distance": "1 day from Namche",
  "howToReach": "Trek",
  "tips": [
   "Attend afternoon prayers quietly."
  ]
 },
 {
  "slug": "abc",
  "name": "Annapurna Base Camp",
  "destination": "annapurna",
  "category": "Trekking destinations",
  "type": "Adventure",
  "budget": "Mid",
  "season": "Mar–Apr, Oct–Nov",
  "coords": [
   83.88,
   28.53
  ],
  "description": "At 4,130 m, a natural amphitheatre ringed by Annapurna I, Hiunchuli and Machhapuchhre.",
  "fee": "ACAP entry permit (check current rate)",
  "distance": "7–12 days from Pokhara",
  "howToReach": "Drive to Nayapul or Ghandruk, trek via Chhomrong",
  "tips": [
   "Avalanche risk in the gorge after heavy snow — follow local advice."
  ]
 },
 {
  "slug": "poon-hill",
  "name": "Poon Hill",
  "destination": "annapurna",
  "category": "Viewpoints",
  "type": "Nature",
  "budget": "Low",
  "season": "Oct–Apr",
  "coords": [
   83.69,
   28.4
  ],
  "description": "3,210 m viewpoint above Ghorepani with a sunrise panorama of Dhaulagiri and the Annapurnas.",
  "fee": "ACAP entry permit",
  "distance": "3–5 day trek from Pokhara",
  "howToReach": "Drive to Ulleri, trek to Ghorepani",
  "tips": [
   "Rhododendron forests bloom in March–April."
  ]
 },
 {
  "slug": "machhapuchhre",
  "name": "Machhapuchhre (Fishtail)",
  "destination": "annapurna",
  "category": "Mountains",
  "type": "Nature",
  "budget": "Free",
  "season": "Oct–Apr",
  "coords": [
   83.95,
   28.49
  ],
  "description": "The sacred 6,993 m \"fish tail\" peak towering over Pokhara; closed to climbing.",
  "fee": "Free to view",
  "distance": "Visible from Pokhara",
  "howToReach": "View from Sarangkot or Phewa",
  "tips": [
   "Clearest after the monsoon."
  ]
 },
 {
  "slug": "tilicho",
  "name": "Tilicho Lake",
  "destination": "annapurna",
  "category": "Lakes",
  "type": "Adventure",
  "budget": "Mid",
  "season": "Apr–May, Oct–Nov",
  "coords": [
   83.86,
   28.68
  ],
  "description": "A high glacial lake at about 4,900 m, a demanding side trip on the Annapurna Circuit.",
  "fee": "ACAP entry permit",
  "distance": "Side trek from Manang",
  "howToReach": "Trek from Manang via Tilicho Base Camp",
  "tips": [
   "Acclimatise in Manang first."
  ]
 },
 {
  "slug": "rupse",
  "name": "Rupse Falls",
  "destination": "annapurna",
  "category": "Waterfalls",
  "type": "Nature",
  "budget": "Free",
  "season": "Jun–Nov",
  "coords": [
   83.6,
   28.6
  ],
  "description": "A tall roadside cascade on the Kali Gandaki route to Jomsom.",
  "fee": "Free",
  "distance": "On the Beni–Jomsom road",
  "howToReach": "Jeep or bus towards Jomsom",
  "tips": [
   "Most powerful after the monsoon."
  ]
 },
 {
  "slug": "thorong-la",
  "name": "Annapurna Circuit & Thorong La",
  "destination": "annapurna",
  "category": "Trekking destinations",
  "type": "Adventure",
  "budget": "Mid",
  "season": "Mar–Apr, Oct–Nov",
  "coords": [
   83.93,
   28.79
  ],
  "description": "The classic circuit crosses the 5,416 m Thorong La between Manang and Muktinath.",
  "fee": "ACAP entry permit",
  "distance": "12–18 days",
  "howToReach": "Drive to Besisahar or Chame",
  "tips": [
   "Start the pass crossing before dawn."
  ]
 }
];
