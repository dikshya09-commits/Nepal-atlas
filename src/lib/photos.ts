/* Real photography from Wikimedia Commons (free licenses). Each photo is credited on /credits.
   Key format "<group>:<slug>". `npm run images` downloads all of them into public/images/<group>/<slug>.jpg
   so the live site serves them from your own domain; until then they load from Wikimedia. */
export interface Photo { file: string; artist: string; license: string }
export const photos: Record<string, Photo> = {
 "place:pashupatinath": {
  "file": "Pashupatinath Temple-2020.jpg",
  "artist": "Bijay Chaurasia",
  "license": "CC BY-SA 4.0"
 },
 "place:boudhanath": {
  "file": "Boudha Stupa 2018 04.jpg",
  "artist": "Nabin K. Sapkota",
  "license": "CC BY-SA 4.0"
 },
 "place:swayambhunath": {
  "file": "Swayambhunath temple - an ancient religious architecture of Nepal.jpg",
  "artist": "Nirmal Dulal",
  "license": "CC BY-SA 4.0"
 },
 "place:ktm-durbar": {
  "file": "Historic Pagoda Style Architecture in Kathmandu Durbar Square-IMG 4069.jpg",
  "artist": "Bijay Chaurasia",
  "license": "CC BY-SA 4.0"
 },
 "place:garden-dreams": {
  "file": "Kathmandu-Garden of Dreams-04-Amphitheater-2013-gje.jpg",
  "artist": "Gerd Eichmann",
  "license": "CC BY-SA 4.0"
 },
 "place:shivapuri": {
  "file": "Near BaagDwar @ Shivapuri National Park.jpg",
  "artist": "pratap baniya",
  "license": "CC BY-SA 4.0"
 },
 "place:patan-durbar": {
  "file": "Panoramic view of Patan Durbar Square.jpg",
  "artist": "Nrik kiran",
  "license": "CC BY-SA 4.0"
 },
 "place:golden-temple": {
  "file": "Golden Temple (Hiranya Varna Mahavihar).jpg",
  "artist": "Megh shakya",
  "license": "CC BY-SA 4.0"
 },
 "place:bhaktapur-durbar": {
  "file": "Bhaktapur Durbar Square 7.jpg",
  "artist": "Janak Bhatta",
  "license": "CC BY-SA 4.0"
 },
 "place:nyatapola": {
  "file": "Nepal - Bhaktapur Nyatapola temple.jpg",
  "artist": "Göran Höglund (Kartläsarn)",
  "license": "CC BY 2.0"
 },
 "place:phewa": {
  "file": "Phewa Lake with Annapurna Range.jpg",
  "artist": "Rajivkilanashrestha",
  "license": "CC BY-SA 4.0"
 },
 "place:nagarkot-tower": {
  "file": "Le Langtang Lirung (Himalaya, Népal) (8448200379).jpg",
  "artist": "Jean-Pierre Dalbéra",
  "license": "CC BY 2.0"
 },
 "place:sarangkot": {
  "file": "Sarangkot,Pokhara,Nepal.jpg",
  "artist": "Saddam Hussain Ansari",
  "license": "CC BY 4.0"
 },
 "place:peace-pagoda": {
  "file": "World Peace Pagoda, Pokhara by Y7.jpg",
  "artist": "Yallu007",
  "license": "CC BY-SA 4.0"
 },
 "place:davis-falls": {
  "file": "Davis Falls-Pokhara 02.jpg",
  "artist": "Sabina Bajracharya",
  "license": "CC BY-SA 4.0"
 },
 "place:begnas": {
  "file": "Begnas Lake, Pokhara, Kaski.jpg",
  "artist": "Shadow Ayush",
  "license": "CC BY-SA 4.0"
 },
 "place:chitwan-np": {
  "file": "Greater one-horned rhinoceros at Chitwan.jpg",
  "artist": "Aditya Pal",
  "license": "CC BY-SA 4.0"
 },
 "place:rapti": {
  "file": "Canoeing on river of gold.jpg",
  "artist": "Joshianuj",
  "license": "CC BY-SA 4.0"
 },
 "place:maya-devi": {
  "file": "Lumbini Maya Devi Temple 1.jpg",
  "artist": "Rangan Datta Wiki",
  "license": "CC BY-SA 4.0"
 },
 "place:monastic-zone": {
  "file": "Pal Thubten Shedrub Ling (Thousand Buddha Temple), Lumbini, Nepal.jpg",
  "artist": "Afzal Khan Visuals",
  "license": "CC BY-SA 4.0"
 },
 "place:ashoka-pillar": {
  "file": "Ashoka Pillar, Mayadevi Temple, Lumbini.jpg",
  "artist": "Rangan Datta Wiki",
  "license": "CC BY-SA 4.0"
 },
 "place:lo-manthang": {
  "file": "Mustang-Lo Manthang-14-Dachausflug-2015-gje.jpg",
  "artist": "Gerd Eichmann",
  "license": "CC BY-SA 4.0"
 },
 "place:muktinath": {
  "file": "Muktinath Temple (1).jpg",
  "artist": "Faj2323",
  "license": "CC BY-SA 4.0"
 },
 "place:kagbeni": {
  "file": "Kagbeni, Mustang 03.jpg",
  "artist": "Nrik kiran",
  "license": "CC BY-SA 4.0"
 },
 "place:bandipur-bazaar": {
  "file": "Mahalaxmi Temple Bandipur Tanahau Gandaki Pradesh Nepal Rajesh Dhungana (4).jpg",
  "artist": "Rajesh Dhungana",
  "license": "CC BY-SA 4.0"
 },
 "place:siddha-cave": {
  "file": "Siddha cave 04.jpg",
  "artist": "AndrewBokh",
  "license": "CC BY-SA 4.0"
 },
 "place:janaki-mandir": {
  "file": "Janaki Temple Janakpur-Janakpur030315 MG 36680059.jpg",
  "artist": "Bijaya 2043",
  "license": "CC BY-SA 4.0"
 },
 "place:ganga-sagar": {
  "file": "Ganga Sagar Pond.jpg",
  "artist": "Aditya Pal",
  "license": "CC BY-SA 4.0"
 },
 "place:ebc": {
  "file": "Gorak Shep to Everest Base Camp-48-Khumbu-Gletscher-2007-gje.jpg",
  "artist": "Gerd Eichmann",
  "license": "CC BY-SA 4.0"
 },
 "place:kala-patthar": {
  "file": "Everest, Nuptse, Khumbu Glacier, Nepal, Himalayas.jpg",
  "artist": "Vyacheslav Argenberg",
  "license": "CC BY 4.0"
 },
 "place:mt-everest": {
  "file": "Sunset view of Everest.jpg",
  "artist": "Nir B. Gurung",
  "license": "CC BY-SA 4.0"
 },
 "place:namche": {
  "file": "Namche Bazaar, Nepal.jpg",
  "artist": "Vyacheslav Argenberg",
  "license": "CC BY 4.0"
 },
 "place:gokyo": {
  "file": "Gokyo Lakes, Dudh Pokhari, Nepal, Himalayas.jpg",
  "artist": "Vyacheslav Argenberg",
  "license": "CC BY 4.0"
 },
 "place:tengboche": {
  "file": "Tengboche Monastery with Views of Mount Everest, Lhotse and Ama Dablam.jpg",
  "artist": "Rohit Sharma",
  "license": "CC BY-SA 4.0"
 },
 "place:abc": {
  "file": "Annapurna Base Camp with snow.jpg",
  "artist": "Samdesherpa",
  "license": "CC BY-SA 4.0"
 },
 "place:poon-hill": {
  "file": "Mount Dhaulagiri From Poon Hill.jpg",
  "artist": "Sajjan811",
  "license": "CC BY-SA 4.0"
 },
 "place:machhapuchhre": {
  "file": "Machapuchare Himal-3797.jpg",
  "artist": "Bijay Chaurasia",
  "license": "CC BY-SA 4.0"
 },
 "place:tilicho": {
  "file": "Tilicho lake, World's Highest Lake.jpg",
  "artist": "Prabeshsdev",
  "license": "CC BY-SA 4.0"
 },
 "place:rupse": {
  "file": "Rupse Fall, Myagdi District-WLV-1487.jpg",
  "artist": "Aasish Shah",
  "license": "CC BY-SA 4.0"
 },
 "place:thorong-la": {
  "file": "Thorong La Pass, Nepal.jpg",
  "artist": "Vyacheslav Argenberg",
  "license": "CC BY 4.0"
 },
 "place:tharu-museum": {
  "file": "Tharu Dance Sauraha Chitwan 2018.jpg",
  "artist": "Pratap Baniya",
  "license": "CC BY-SA 4.0"
 },
 "food:dal-bhat": {
  "file": "Nepali dal bhat thali, Kathmandu, Nepal (September 2026).jpg",
  "artist": "Getlostforever",
  "license": "CC BY 4.0"
 },
 "food:momo": {
  "file": "Momo 2.jpg",
  "artist": "Gaurav Dhwaj Khadka",
  "license": "CC BY-SA 4.0"
 },
 "dest:kathmandu": {
  "file": "Boudhanath Stupa view from Kapan Height-IMG 9815.jpg",
  "artist": "Bijay Chaurasia",
  "license": "CC BY-SA 4.0"
 },
 "food:thakali": {
  "file": "Nepali Thali- Blue Poppy Thakali, Kolkata-West Bengal-DSC025.jpg",
  "artist": "Pratiti090",
  "license": "CC BY-SA 4.0"
 },
 "food:choila": {
  "file": "Pork Choila, Nepali Lunch, La Cocina Food Conference.jpg",
  "artist": "Gary Stevens",
  "license": "CC BY 2.0"
 },
 "food:sel-roti": {
  "file": "Sel roti.jpg",
  "artist": "Gaurav Dhwaj Khadka",
  "license": "CC BY-SA 4.0"
 },
 "food:chatamari": {
  "file": "Meat Chatamari.jpg",
  "artist": "Raunak Maskay",
  "license": "CC BY-SA 4.0"
 },
 "food:yomari": {
  "file": "Yomari 1.jpg",
  "artist": "Gaurav Dhwaj Khadka",
  "license": "CC BY-SA 4.0"
 },
 "food:gundruk": {
  "file": "Gundruk Bhat.jpg",
  "artist": "Gaurav Dhwaj Khadka",
  "license": "CC BY-SA 4.0"
 },
 "food:dhido": {
  "file": "Nepali Dhido.jpg",
  "artist": "Janak Bhatta",
  "license": "CC BY-SA 4.0"
 },
 "exp:paragliding": {
  "file": "'Tandem Paragliding' over Pokhara.(Tuesday 22-11-2011).JPG",
  "artist": "Rudolph.A.furtado",
  "license": "CC0"
 },
 "exp:rafting": {
  "file": "Rafting in Trishuli River, Nepal-3087.jpg",
  "artist": "Bijay Chaurasia",
  "license": "CC BY-SA 4.0"
 },
 "exp:island-peak": {
  "file": "Island Peak (Imja Tse) from Dingboche Village.jpg",
  "artist": "Rohit Sharma",
  "license": "CC BY-SA 4.0"
 },
 "exp:everest-flight": {
  "file": "Everest, Himalayas.jpg",
  "artist": "Vyacheslav Argenberg",
  "license": "CC BY 4.0"
 },
 "exp:pottery": {
  "file": "In and around Bhaktapur Pottery Square 41.jpg",
  "artist": "Goutam1962",
  "license": "CC BY-SA 4.0"
 },
 "exp:mithila": {
  "file": "Mithila Painting artist - Flickr - askmeaks.jpg",
  "artist": "Abhishek Singh",
  "license": "CC BY-SA 2.0"
 },
 "dest:nagarkot": {
  "file": "Sunrise at Nagarkot, Nepal 4.jpg",
  "artist": "NSaad (WMF)",
  "license": "CC BY-SA 4.0"
 },
 "dest:bandipur": {
  "file": "Main Street Panorama from Balcony of Newa Guest House - Bandipur - Nepal.jpg",
  "artist": "Adam Jones",
  "license": "CC BY-SA 2.0"
 }
};
