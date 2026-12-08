import {
  KA_ATTRACTIONS,
  KA_DISTRICTS,
  type KAAttraction,
  type KACategory,
  type KADistrict,
} from './karnataka-districts'

export type Coords = { lat: number; lng: number }

export const DISTRICT_COORDS: Record<string, Coords> = {
  bagalkote: { lat: 16.185, lng: 75.696 },
  ballari: { lat: 15.1394, lng: 76.9214 },
  belagavi: { lat: 15.8497, lng: 74.4977 },
  'bengaluru-rural': { lat: 13.2846, lng: 77.6078 },
  'bengaluru-urban': { lat: 12.9716, lng: 77.5946 },
  bidar: { lat: 17.9104, lng: 77.5199 },
  chamarajanagar: { lat: 11.9261, lng: 76.9437 },
  chikkaballapura: { lat: 13.4355, lng: 77.7315 },
  chikkamagaluru: { lat: 13.3161, lng: 75.772 },
  chitradurga: { lat: 14.2251, lng: 76.398 },
  'dakshina-kannada': { lat: 12.9141, lng: 74.856 },
  davanagere: { lat: 14.4644, lng: 75.9218 },
  dharwad: { lat: 15.4589, lng: 75.0078 },
  gadag: { lat: 15.4315, lng: 75.6355 },
  hassan: { lat: 13.0033, lng: 76.1004 },
  haveri: { lat: 14.7951, lng: 75.3991 },
  kalaburagi: { lat: 17.3297, lng: 76.8343 },
  kodagu: { lat: 12.4244, lng: 75.7382 },
  kolar: { lat: 13.1362, lng: 78.1291 },
  koppal: { lat: 15.3505, lng: 76.1548 },
  mandya: { lat: 12.5218, lng: 76.8951 },
  mysuru: { lat: 12.2958, lng: 76.6394 },
  raichur: { lat: 16.212, lng: 77.3439 },
  ramanagara: { lat: 12.715, lng: 77.2814 },
  shivamogga: { lat: 13.9299, lng: 75.5681 },
  tumakuru: { lat: 13.3379, lng: 77.1173 },
  udupi: { lat: 13.3409, lng: 74.7421 },
  'uttara-kannada': { lat: 14.8185, lng: 74.1416 },
  vijayapura: { lat: 16.8302, lng: 75.71 },
  yadgir: { lat: 16.7702, lng: 77.1376 },
  vijayanagara: { lat: 15.335, lng: 76.46 },
}

export type StartingCity = { name: string; label: string; coords: Coords }

export const STARTING_CITIES: StartingCity[] = [
  { name: 'Bengaluru', label: 'Bengaluru (Kempegowda / City)', coords: { lat: 12.9716, lng: 77.5946 } },
  { name: 'Mysuru', label: 'Mysuru', coords: { lat: 12.2958, lng: 76.6394 } },
  { name: 'Hubballi', label: 'Hubballi-Dharwad', coords: { lat: 15.3647, lng: 75.124 } },
  { name: 'Mangaluru', label: 'Mangaluru', coords: { lat: 12.9141, lng: 74.856 } },
  { name: 'Belagavi', label: 'Belagavi', coords: { lat: 15.8497, lng: 74.4977 } },
  { name: 'Shivamogga', label: 'Shivamogga', coords: { lat: 13.9299, lng: 75.5681 } },
  { name: 'Udupi', label: 'Udupi', coords: { lat: 13.3409, lng: 74.7421 } },
  { name: 'Kalaburagi', label: 'Kalaburagi', coords: { lat: 17.3297, lng: 76.8343 } },
  { name: 'Ballari', label: 'Ballari', coords: { lat: 15.1394, lng: 76.9214 } },
  { name: 'Hosapete', label: 'Hosapete (Hampi)', coords: { lat: 15.2689, lng: 76.3909 } },
  { name: 'Davanagere', label: 'Davanagere', coords: { lat: 14.4644, lng: 75.9218 } },
  { name: 'Tumakuru', label: 'Tumakuru', coords: { lat: 13.3379, lng: 77.1173 } },
  { name: 'Hassan', label: 'Hassan', coords: { lat: 13.0033, lng: 76.1004 } },
  { name: 'Madikeri', label: 'Madikeri (Kodagu)', coords: { lat: 12.4244, lng: 75.7382 } },
  { name: 'Chikkamagaluru', label: 'Chikkamagaluru', coords: { lat: 13.3161, lng: 75.772 } },
  { name: 'Vijayapura', label: 'Vijayapura', coords: { lat: 16.8302, lng: 75.71 } },
  { name: 'Bidar', label: 'Bidar', coords: { lat: 17.9104, lng: 77.5199 } },
  { name: 'Karwar', label: 'Karwar', coords: { lat: 14.8185, lng: 74.1416 } },
  { name: 'Kolar', label: 'Kolar', coords: { lat: 13.1362, lng: 78.1291 } },
  { name: 'Raichur', label: 'Raichur', coords: { lat: 16.212, lng: 77.3439 } },
]

export type DistrictTravelMeta = {
  stayArea: string
  stayReason: string
  railStation: string
  busHub: string
  localSpecialties: {
    breakfast: string
    lunch: string
    snack: string
    dinner: string
    vegFriendly: string
  }
}

export const DISTRICT_TRAVEL_META: Record<string, DistrictTravelMeta> = {
  bagalkote: {
    stayArea: 'Badami Town',
    stayReason: 'Central base within 20–35 km of Badami Caves, Pattadakal, and Aihole, minimizing daily backtracking.',
    railStation: 'Badami Railway Station (BDM) / Bagalkot (BGK)',
    busHub: 'Badami KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Mandakki Mirchi & Avalakki near Badami market',
      lunch: 'North Karnataka Jolada Rotti, Yennegai (stuffed brinjal) & Shenga chutney',
      snack: 'Hot Girmit & Mirchi Bhajji',
      dinner: 'Bhakri, Jhunka & Curd rice at a local Khanavali',
      vegFriendly: 'Traditional North Karnataka Khanavalis (100% vegetarian thalis)',
    },
  },
  ballari: {
    stayArea: 'Ballari City / Sandur',
    stayReason: 'Convenient road access to Ballari Fort, Sandur hills, and Narihalla Dam.',
    railStation: 'Ballari Junction (BAY)',
    busHub: 'Ballari Central KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Idli-Vada & Filter Coffee or Paddu',
      lunch: 'Jolada Rotti meal with Pundi Palya & Dal',
      snack: 'Uggani & Mirchi Bhajji',
      dinner: 'Ragi Mudde or North Karnataka Rotti thali',
      vegFriendly: 'Ballari Udupi & Khanavali eateries',
    },
  },
  belagavi: {
    stayArea: 'Belagavi Camp / Tilakwadi',
    stayReason: 'Well-connected hub for Belagavi Fort, Gokak Falls, and Kittur day loops.',
    railStation: 'Belagavi Railway Station (BGM)',
    busHub: 'Belagavi Central KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Misal Pav, Kanda Poha & Belagavi chai',
      lunch: 'Thali with Jolada Rotti, Bhakri & local curries',
      snack: 'Belagavi Kunda (slow-cooked milk sweet) & Mandakki',
      dinner: 'Malvani-Deccan fusion or local Khanavali dinner',
      vegFriendly: 'Tilakwadi vegetarian thali & Kunda sweet houses',
    },
  },
  'bengaluru-rural': {
    stayArea: 'Devanahalli / Doddaballapura Road',
    stayReason: 'Places you right at the foot of Nandi Hills & Devanahalli Fort for early sunrise drives.',
    railStation: 'Yelahanka Junction (YNK) / Devanahalli (DHL)',
    busHub: 'Devanahalli KSRTC / BMTC Terminal',
    localSpecialties: {
      breakfast: 'Thatte Idli, Masala Dosa & Filter Coffee along NH-44',
      lunch: 'Ragi Mudde with Bassaru or Karnataka style veg meals',
      snack: 'Hot Maddur Vada & Nandi foothill corn',
      dinner: 'Classic South Indian tiffin or highway dhaba meal',
      vegFriendly: 'Highway Darshinis & Devanahalli vegetarian tiffin rooms',
    },
  },
  'bengaluru-urban': {
    stayArea: 'Indiranagar / Jayanagar / MG Road',
    stayReason: 'Metro-connected central neighbourhoods close to Cubbon Park, Lalbagh, museums, and dining.',
    railStation: 'KSR Bengaluru City Junction (SBC) / Yesvantpur (YPR)',
    busHub: 'Kempegowda Bus Station (Majestic)',
    localSpecialties: {
      breakfast: 'Benne Masala Dosa, Khara Bath & Kesari Bath at a heritage Darshini',
      lunch: 'Bisi Bele Bath, Puliyogare & Banana-leaf South Indian meals',
      snack: 'Congress Kadlekai, Mangalore Buns & Filter Kaapi',
      dinner: 'Traditional Karnataka thali or VV Puram Food Street walk',
      vegFriendly: 'Iconic Jayanagar, Basavanagudi & Malleswaram vegetarian eateries',
    },
  },
  bidar: {
    stayArea: 'Bidar Fort Area / Civil Lines',
    stayReason: 'Walking or short auto distance to Bidar Fort, Bahmani Tombs, and Gurudwara Nanak Jhira.',
    railStation: 'Bidar Railway Station (BIDR)',
    busHub: 'Bidar Central KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Irani Chai, Osmania Biscuits & Poha',
      lunch: 'Deccan Tahari, Bidar-style Biryani or Khanavali Rotti thali',
      snack: 'Khoya Jalebi & Samosa',
      dinner: 'Deccan platters or vegetarian Jowar Rotti meal',
      vegFriendly: 'Gurudwara Langar & Bidar vegetarian Khanavalis',
    },
  },
  chamarajanagar: {
    stayArea: 'Bandipur / Gundlupet / BR Hills',
    stayReason: 'Minimizes dawn drive time for morning wildlife safaris and hill temple visits.',
    railStation: 'Chamarajanagar (CMNR) / Mysuru Junction (MYS)',
    busHub: 'Gundlupet / Chamarajanagar KSRTC Stand',
    localSpecialties: {
      breakfast: 'Hot Ragi Dosa, Idli & Estate Coffee',
      lunch: 'Ragi Mudde, Soppu Saaru & Country-style meals',
      snack: 'Freshly roasted peanuts & filter coffee',
      dinner: 'Simple homestay/eco-lodge Karnataka dinner',
      vegFriendly: 'Eco-lodge vegetarian meals & Gundlupet tiffin spots',
    },
  },
  chikkaballapura: {
    stayArea: 'Nandi Foothills / Chikkaballapura Town',
    stayReason: 'Ideal for sunrise treks at Nandi Hills / Skandagiri and Bhoga Nandeeshwara Temple.',
    railStation: 'Chikkaballapura Railway Station (CBP)',
    busHub: 'Chikkaballapura KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Steaming Thatte Idli & Chitranna post-sunrise trek',
      lunch: 'Ragi Mudde, Avarekalu Saaru (seasonal) & Rice',
      snack: 'Local groundnuts & fresh sugarcane juice',
      dinner: 'South Indian homestyle dinner',
      vegFriendly: 'Nandi foothill & town vegetarian Darshinis',
    },
  },
  chikkamagaluru: {
    stayArea: 'Chikkamagaluru Town / Mallandur Coffee Estates',
    stayReason: 'Direct morning ascent to Mullayanagiri, Baba Budangiri, and Hebbe Falls.',
    railStation: 'Chikkamagaluru (CMGR) / Kadur Junction (DRU)',
    busHub: 'Chikkamagaluru KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Akki Rotti, Neer Dosa & freshly brewed Malnad Arabica coffee',
      lunch: 'Malnad Veg Thali with Bamboo Shoot Curry or Kadubu',
      snack: 'Pathrode, Kottige & estate coffee',
      dinner: 'Warm Malnad homestay supper with Rasam & Rice',
      vegFriendly: 'Malnad vegetarian homestays & town Udupi hotels',
    },
  },
  chitradurga: {
    stayArea: 'Chitradurga Fort Road',
    stayReason: 'Minutes from the seven-tiered Chitradurga Fort gates and Chandravalli caves.',
    railStation: 'Chitradurga Railway Station (CTA)',
    busHub: 'Chitradurga KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Mandakki, Paddu & Chutney',
      lunch: 'Ragi Mudde, Jolada Rotti & Bellulli Chutney',
      snack: 'Chitradurga-style Girmit & Bhajji',
      dinner: 'Traditional Karnataka thali',
      vegFriendly: 'Local vegetarian mess & highway Kamat/Udupi stops',
    },
  },
  'dakshina-kannada': {
    stayArea: 'Hampankatta / Kadri (Mangaluru)',
    stayReason: 'Central base for Mangaluru beaches, Kadri & Mangaladevi temples, and Pilikula.',
    railStation: 'Mangaluru Central (MAQ) / Mangaluru Junction (MAJN)',
    busHub: 'Mangaluru KSRTC Bejai Bus Stand',
    localSpecialties: {
      breakfast: 'Neer Dosa, Mangalore Buns & Goli Baje',
      lunch: 'Coastal Thali, Kori Rotti (non-veg) or Pathrode & Boiled Rice meals',
      snack: 'Gadbad Ice Cream & Charmuri',
      dinner: 'Coastal Ghee Roast (veg paneer/mushroom or seafood) & Appam',
      vegFriendly: 'Famous Mangaluru vegetarian tiffin & Gadbad parlours',
    },
  },
  davanagere: {
    stayArea: 'PJ Extension / Davanagere City',
    stayReason: 'Close to Kunduvada Lake, Glass House, and easy highway access to Harihara.',
    railStation: 'Davanagere Railway Station (DVG)',
    busHub: 'Davanagere KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'World-famous Davanagere Benne Dose (butter dosa) with potato palya',
      lunch: 'Jolada Rotti & Ragi Mudde combo meals',
      snack: 'Nargis Mandakki & Mirchi',
      dinner: 'Light Benne Khali Dose or South Indian meals',
      vegFriendly: 'Iconic Davanagere Benne Dose joints (pure veg)',
    },
  },
  dharwad: {
    stayArea: 'Saptapur (Dharwad) / Vidyanagar (Hubballi)',
    stayReason: 'Calm cultural hub near Unkal Lake, Nrupatunga Betta, and heritage music spots.',
    railStation: 'Hubballi Junction (UBL) / Dharwad (DWR)',
    busHub: 'Dharwad / Hubballi NWKRTC Central Stand',
    localSpecialties: {
      breakfast: 'Girmit, Mirchi Bhajji & Dharwad Peda chai break',
      lunch: 'Jolada Rotti, Yennegai, Kadak Rotti & Curd',
      snack: 'Authentic Dharwad Peda & Avalakki',
      dinner: 'North Karnataka Khanavali supper',
      vegFriendly: 'Heritage Dharwad vegetarian Khanavalis',
    },
  },
  gadag: {
    stayArea: 'Gadag Town (near Trikuteshwara Temple)',
    stayReason: 'Easy 15–30 min drives to Lakkundi stepped wells, Gadag temples, and Kappatagudda.',
    railStation: 'Gadag Junction (GDG)',
    busHub: 'Gadag NWKRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Uppittu, Susla & Tea',
      lunch: 'Jolada Rotti, Shenga Chutney & Lentil Saaru',
      snack: 'Mandakki & roasted groundnuts',
      dinner: 'Simple North Karnataka veg thali',
      vegFriendly: 'Local Gadag vegetarian Khanavalis',
    },
  },
  hassan: {
    stayArea: 'Hassan City / Belur Town',
    stayReason: 'Forms a tight triangle with Belur, Halebidu, and Shravanabelagola (~35–50 km radius).',
    railStation: 'Hassan Junction (HAS)',
    busHub: 'Hassan KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Akki Rotti, Khali Dosa & Hassan filter coffee',
      lunch: 'Malnad-plains fusion veg thali with Kosambari & Payasa',
      snack: 'Maddur Vada & Maddur-style Bhajji',
      dinner: 'Traditional Hassan vegetarian meal',
      vegFriendly: 'Belur & Hassan pure vegetarian dining halls',
    },
  },
  haveri: {
    stayArea: 'Haveri Town / Ranebennur',
    stayReason: 'Central highway stop for Siddhesvara Temple, Bankapura Peacock Sanctuary, and Galaganatha.',
    railStation: 'Haveri Railway Station (HVR)',
    busHub: 'Haveri NWKRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Avalakki & Paddu',
      lunch: 'Jolada Rotti, Byadagi Chilli chutney & Curd',
      snack: 'Byadagi-spiced Girmit & Mirchi',
      dinner: 'North Karnataka Rotti & Rice meal',
      vegFriendly: 'Haveri town vegetarian Khanavalis',
    },
  },
  kalaburagi: {
    stayArea: 'Super Market / Sedam Road (Kalaburagi)',
    stayReason: 'Close to Gulbarga Fort, Haft Gumbaz, and Buddha Vihara.',
    railStation: 'Kalaburagi Junction (KLBG)',
    busHub: 'Kalaburagi KKRTC Central Bus Stand',
    localSpecialties: {
      breakfast: 'Poha, Puri Bhaji & Irani Tea',
      lunch: 'Jowar Rotti, Dalcha / Tur Dal thali (famous Tur bowl of Karnataka)',
      snack: 'Mirchi Bhajji & Khara Mandakki',
      dinner: 'Deccan Tahari or vegetarian Rotti meal',
      vegFriendly: 'Kalaburagi vegetarian thali & tiffin centres',
    },
  },
  kodagu: {
    stayArea: 'Madikeri Town / Kushalnagar',
    stayReason: 'Madikeri puts Abbey Falls, Raja’s Seat, and Mandalpatti nearby; Kushalnagar sits near Dubare & Bylakuppe.',
    railStation: 'Mysuru Junction (MYS) — approx. 115 km road transfer',
    busHub: 'Madikeri KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Noolputtu (string hoppers), Akki Otti & fresh Coorg coffee',
      lunch: 'Kadambuttu (rice dumplings), Bamboo Shoot Curry or Pandi Curry (non-veg)',
      snack: 'Coorg Honey cakes & estate Arabica filter coffee',
      dinner: 'Homestay Kodava platter with Paputtu & local pickles',
      vegFriendly: 'Vegetarian Kodava dishes (Akki Otti, Kadambuttu, Baimbale curry)',
    },
  },
  kolar: {
    stayArea: 'Kolar Town / KGF Road',
    stayReason: 'Easy loop between Kotilingeshwara, Anthargange caves, and Someshwara Temple.',
    railStation: 'Bangarapet Junction (BWT) / Kolar (KQZ)',
    busHub: 'Kolar KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Ragi Dosa, Idli-Vada & Peanut Chutney',
      lunch: 'Ragi Mudde, Avarekalu Saaru & South Indian meals',
      snack: 'Freshly boiled peanuts & filter coffee',
      dinner: 'Traditional Karnataka vegetarian tiffin',
      vegFriendly: 'Kolar town vegetarian Darshinis',
    },
  },
  koppal: {
    stayArea: 'Gangavati / Anegundi',
    stayReason: 'Peaceful Tungabhadra riverside stay right across from Hampi & Anjanadri Hill.',
    railStation: 'Koppal (KBL) / Hosapete Junction (HPT)',
    busHub: 'Gangavati / Koppal KKRTC Stand',
    localSpecialties: {
      breakfast: 'Poha, Upma & Banana-leaf tiffin in Anegundi',
      lunch: 'Jolada Rotti, Palya & Tungabhadra-belt Rice meals',
      snack: 'Fresh coconut water & roasted corn',
      dinner: 'Riverside homestay / village-style Karnataka supper',
      vegFriendly: 'Anegundi village vegetarian kitchens',
    },
  },
  mandya: {
    stayArea: 'Srirangapatna / Mandya Town',
    stayReason: 'Right beside Ranganathittu Bird Sanctuary, KRS Brindavan Gardens, and Srirangapatna.',
    railStation: 'Mandya (MYA) / Srirangapatna (S)',
    busHub: 'Mandya KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Maddur Vada, Thatte Idli & Mysore Masala Dosa',
      lunch: 'Ragi Mudde, Soppu Saaru & Rice',
      snack: 'Hot Maddur Vada (at Maddur) & fresh jaggery sweets',
      dinner: 'Traditional Old Mysuru vegetarian meal',
      vegFriendly: 'Maddur & Srirangapatna pure veg stops',
    },
  },
  mysuru: {
    stayArea: 'Lakshmipuram / Nazarbad / Gokulam',
    stayReason: 'Within 2–5 km of Mysuru Palace, Chamundi Hill road, Zoo, and Devaraja Market.',
    railStation: 'Mysuru Junction (MYS)',
    busHub: 'Mysuru KSRTC Suburban Bus Stand',
    localSpecialties: {
      breakfast: 'Mysore Mylari Dosa (soft butter dosa) & Filter Coffee',
      lunch: 'Royal Mysuru Banana-leaf Veg Thali with Bisibelebath & Mysore Pak',
      snack: 'Hot Mysore Pak, Churmuri & Nanjangud Rasabale',
      dinner: 'Set Dosa, Vangi Bath & local sweet shops',
      vegFriendly: 'Historic Mysuru vegetarian restaurants & Mylari tiffin rooms',
    },
  },
  raichur: {
    stayArea: 'Raichur City (Station Road)',
    stayReason: 'Convenient access to Raichur Fort, Ek Minar Masjid, and Maski heritage site.',
    railStation: 'Raichur Junction (RC)',
    busHub: 'Raichur KKRTC Central Bus Stand',
    localSpecialties: {
      breakfast: 'Mirchi, Poha & Chai',
      lunch: 'Jolada Rotti, Rice & spicy Krishna-Tungabhadra curries',
      snack: 'Girmit & Crispy Bhajji',
      dinner: 'North Karnataka Rotti & Curd meal',
      vegFriendly: 'Raichur Station Road vegetarian hotels',
    },
  },
  ramanagara: {
    stayArea: 'Ramanagara / Channapatna Highway',
    stayReason: 'Close to Ramadevara Betta, Janapada Loka, and Channapatna toy craft clusters.',
    railStation: 'Ramanagaram (RMGM) / Channapatna (CPT)',
    busHub: 'Ramanagara KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Bidadi Thatte Idli with butter & spicy chutney',
      lunch: 'Ragi Mudde, Bassaru & Rice',
      snack: 'Hot Maddur Vada & fresh coconut',
      dinner: 'Highway South Indian tiffin',
      vegFriendly: 'Bidadi Thatte Idli outlets (100% vegetarian)',
    },
  },
  shivamogga: {
    stayArea: 'Shivamogga City / Sagara',
    stayReason: 'Sagara puts Jog Falls and Ikkeri within 30 km; Shivamogga anchors Sakrebailu & Kodachadri.',
    railStation: 'Shivamogga Town (SMET) / Sagar Jambagaru (SRF)',
    busHub: 'Shivamogga KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Akki Rotti, Shavige Bath & Malnad Coffee',
      lunch: 'Malnad Todadevu / Kadubu & Huli-Saaru meal',
      snack: 'Avalakki Mosaru & Banana chips',
      dinner: 'Warm Malnad vegetarian supper',
      vegFriendly: 'Shivamogga & Sagara pure vegetarian Udupi hotels',
    },
  },
  tumakuru: {
    stayArea: 'Tumakuru City / Kyathsandra',
    stayReason: 'Quick morning access to Devarayanadurga, Siddaganga, and Madhugiri Fort.',
    railStation: 'Tumakuru Railway Station (TK)',
    busHub: 'Tumakuru KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Kyathsandra Thatte Idli & Khara Bath',
      lunch: 'Ragi Mudde, Avarekalu Saaru & Coconut Payasa',
      snack: 'Tumakuru-style Paddu & Groundnuts',
      dinner: 'South Indian vegetarian meal',
      vegFriendly: 'Kyathsandra & Tumakuru vegetarian tiffin rooms',
    },
  },
  udupi: {
    stayArea: 'Car Street (Udupi) / Malpe Coast',
    stayReason: 'Steps from Sri Krishna Matha and a short 6 km ride to Malpe Beach & St. Mary’s Island ferry.',
    railStation: 'Udupi Railway Station (UD)',
    busHub: 'Udupi KSRTC / City Bus Stand',
    localSpecialties: {
      breakfast: 'Udupi Masala Dosa, Goli Baje & Buns',
      lunch: 'Authentic Udupi Satvik Temple-style Banana-leaf Meal',
      snack: 'Kashi Halwa, Patrode & Coastal Ice Cream',
      dinner: 'Neer Dosa, Pelakai Gatti (jackfruit) & Rasam',
      vegFriendly: 'World-renowned Udupi Satvik pure vegetarian cuisine',
    },
  },
  'uttara-kannada': {
    stayArea: 'Gokarna / Dandeli / Karwar',
    stayReason: 'Pick Gokarna for beaches & Yana, Dandeli for river/wildlife, or Karwar for coastal forts.',
    railStation: 'Gokarna Road (GOK) / Karwar (KAWR) / Kumta (KT)',
    busHub: 'Gokarna / Karwar / Sirsi KSRTC Stand',
    localSpecialties: {
      breakfast: 'Konkani Poha, Sheera & Beachside Fruit Bowls',
      lunch: 'Malnad-Konkan Thali with Kokum Solkadhi & Todadevu',
      snack: 'Banana Buns & Kokum Sharbat',
      dinner: 'Coastal Konkani dinner (veg or fresh coastal curry)',
      vegFriendly: 'Sirsi & Gokarna temple-town vegetarian eateries',
    },
  },
  vijayapura: {
    stayArea: 'Station Road / Gol Gumbaz Road (Vijayapura)',
    stayReason: 'Walking or 10-minute auto reach to Gol Gumbaz, Ibrahim Rauza, and Bara Kaman.',
    railStation: 'Vijayapura Railway Station (BJP)',
    busHub: 'Vijayapura NWKRTC Central Bus Stand',
    localSpecialties: {
      breakfast: 'Hot Poha, Uppittu & Chai',
      lunch: 'Jolada Rotti, Sajje Rotti, Brinjal Yennegai & Curd',
      snack: 'Vijayapura-style Girmit & Mirchi Bhajji',
      dinner: 'Deccan Biryani or North Karnataka Khanavali thali',
      vegFriendly: 'Traditional Bijapur vegetarian Khanavalis',
    },
  },
  yadgir: {
    stayArea: 'Yadgir Town / Shorapur',
    stayReason: 'Convenient base for Yadgir Fort, Sleeping Buddha hills, and Narayanpur Dam.',
    railStation: 'Yadgir Railway Station (YG)',
    busHub: 'Yadgir KKRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Uppittu, Mandakki & Tea',
      lunch: 'Jowar Rotti, Tur Dal & Spicy Shenga Chutney',
      snack: 'Mirchi Bhajji & Groundnuts',
      dinner: 'Simple North Karnataka vegetarian thali',
      vegFriendly: 'Local Yadgir vegetarian messes',
    },
  },
  vijayanagara: {
    stayArea: 'Kamalapura / Hospet (or Hampi Bazaar)',
    stayReason: 'Kamalapura & Hospet sit right outside the Hampi UNESCO core, avoiding daily long transfers.',
    railStation: 'Hosapete Junction (HPT)',
    busHub: 'Hosapete KSRTC Bus Stand',
    localSpecialties: {
      breakfast: 'Banana Pancakes, South Indian Dosa & Filter Coffee at Hampi Bazaar',
      lunch: 'Jolada Rotti & South Indian Banana-leaf Thali in Kamalapura',
      snack: 'Fresh Pomegranate / Mango juice & Hampi-style Lassi',
      dinner: 'Rooftop café meal or Hospet vegetarian thali',
      vegFriendly: 'Hampi Bazaar & Hospet pure vegetarian cafes',
    },
  },
}

// ─── Types ──────────────────────────────────────────────────────────────────

export type BudgetTier = 'Budget' | 'Moderate' | 'Comfortable' | 'Luxury'
export type BudgetMode = 'total' | 'perPerson'
export type TransportMode =
  | 'Personal car'
  | 'Rental car'
  | 'Bike'
  | 'Bus'
  | 'Train'
  | 'Taxi'
  | 'Mixed transportation'
  | 'No preference'
export type AccommodationPref =
  | 'Hotel'
  | 'Homestay'
  | 'Resort'
  | 'Hostel'
  | 'Budget accommodation'
  | 'Luxury accommodation'
  | 'No preference'
export type TravelPace = 'Relaxed' | 'Balanced' | 'Fast-paced'
export type TravellerGroup = 'Solo' | 'Couple' | 'Family' | 'Friends' | 'Group'
export type DietaryPref = 'No preference' | 'Vegetarian' | 'Vegan' | 'Non-Vegetarian' | 'Jain'
export type DestinationMode = 'custom' | 'recommend' | 'hidden-gems'

export type SmartPlannerPrefs = {
  from: string
  fromCoords?: Coords
  startDate: string
  endDate: string
  flexibleDates: boolean
  days: number
  adults: number
  children: number
  seniors: number
  budgetTier: BudgetTier
  budgetMode: BudgetMode
  customBudget: string
  includeAccommodation: boolean
  includeTransport: boolean
  destinationMode: DestinationMode
  selectedDistricts: string[]
  selectedAttractionIds: string[]
  pace: TravelPace
  transport: TransportMode
  accommodation: AccommodationPref
  interests: string[]
  travellerType: TravellerGroup
  dietary: DietaryPref
  accessibility: string
  avoidLongJourneys: boolean
  preferScenicRoutes: boolean
  preferFewerDestinations: boolean
  sunriseExperiences: boolean
  sunsetExperiences: boolean
  localFoodExperiences: boolean
  avoidCrowded: boolean
}

export type ItinerarySlot = {
  id: string
  period: 'Morning' | 'Afternoon' | 'Evening'
  timeLabel: string
  attraction: KAAttraction
  district: KADistrict
  whyVisit: string
  durationLabel: string
  distanceFromPrevKm: number
  travelMinutesFromPrev: number
  travelDirection: string
  isSunriseSpot?: boolean
  isSunsetSpot?: boolean
}

export type ItineraryDay = {
  day: number
  dateLabel?: string
  title: string
  district: KADistrict
  isRestDay?: boolean
  slots: ItinerarySlot[]
  meals: {
    breakfast: string
    lunch: string
    snack: string
    dinner: string
    searchUrl: string
  }
  stay: {
    areaName: string
    reason: string
    stayType: string
    approxNightlyRange: string
    distanceToNextDay: string
    bookingSearchUrl: string
  }
  dayDistanceKm: number
  dayTravelMinutes: number
  notes: string[]
}

export type BudgetBreakdown = {
  transport: number
  fuelOrFares: number
  accommodation: number
  food: number
  ticketsAndActivities: number
  shoppingAndMisc: number
  total: number
  perPerson: number
  perDay: number
  targetBudget: number | null
  difference: number | null
}

export type TransportSummary = {
  mode: TransportMode
  headline: string
  totalRoadKm: number
  firstLegKm: number
  firstLegMinutes: number
  fuelEstimateInr: number | null
  fuelNote: string
  tollNote: string
  stopsNote: string
  safetyNote: string
  stationsOrHubs: { label: string; detail: string; linkLabel: string; url: string }[]
  mixedPlanSteps?: string[]
  disclaimer: string
}

export type GeneratedItinerary = {
  id: string
  title: string
  createdAt: string
  prefs: SmartPlannerPrefs
  targetDistricts: KADistrict[]
  days: ItineraryDay[]
  budget: BudgetBreakdown
  transportSummary: TransportSummary
  durationWarning: { suggestedDays: number; message: string } | null
}

// ─── Geo & Distance Helpers ─────────────────────────────────────────────────

export function resolveStartingCoords(from: string, explicit?: Coords): Coords {
  if (explicit) return explicit
  const q = from.trim().toLowerCase()
  const city = STARTING_CITIES.find(
    (c) => c.name.toLowerCase() === q || q.includes(c.name.toLowerCase())
  )
  if (city) return city.coords
  const dist = KA_DISTRICTS.find((d) => q.includes(d.name.toLowerCase()))
  if (dist && DISTRICT_COORDS[dist.slug]) return DISTRICT_COORDS[dist.slug]
  return { lat: 12.9716, lng: 77.5946 } // Bengaluru default
}

export function findNearestStartingCity(lat: number, lng: number): StartingCity {
  let best = STARTING_CITIES[0]
  let bestDist = Infinity
  for (const city of STARTING_CITIES) {
    const d = haversineKm({ lat, lng }, city.coords)
    if (d < bestDist) {
      bestDist = d
      best = city
    }
  }
  return best
}

export function haversineKm(a: Coords, b: Coords): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180
  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

export function estimateRoadKm(a: Coords, b: Coords): number {
  const straight = haversineKm(a, b)
  if (straight < 1) return 6
  return Math.max(4, Math.round(straight * 1.32))
}

export function estimateTravelMinutes(km: number, mode: TransportMode): number {
  const speedKmh =
    mode === 'Bike'
      ? 42
      : mode === 'Bus'
      ? 38
      : mode === 'Train'
      ? 55
      : mode === 'Personal car' || mode === 'Rental car' || mode === 'Taxi'
      ? 46
      : 44
  return Math.max(12, Math.round((km / speedKmh) * 60))
}

export function formatDuration(mins: number): string {
  if (mins < 60) return `${mins} mins`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m > 0 ? `${h} hr ${m} min` : `${h} hr`
}

export function getAttractionCoords(a: KAAttraction, indexInDistrict = 0): Coords {
  const base = DISTRICT_COORDS[a.districtSlug] || { lat: 12.9716, lng: 77.5946 }
  // Deterministic slight offset within ~8–15 km so markers within a district don't overlap on the map
  let hash = 0
  for (let i = 0; i < a.id.length; i++) hash = (hash * 31 + a.id.charCodeAt(i)) % 997
  const angle = ((hash + indexInDistrict * 73) % 360) * (Math.PI / 180)
  const radius = 0.05 + (hash % 8) * 0.015
  return {
    lat: Number((base.lat + Math.sin(angle) * radius).toFixed(4)),
    lng: Number((base.lng + Math.cos(angle) * radius).toFixed(4)),
  }
}

export function estimateAttractionVisitLabel(category: KACategory): string {
  switch (category) {
    case 'Trek':
      return '2.5 – 4 hours'
    case 'Nature & Wildlife':
      return '2 – 3.5 hours'
    case 'Historical':
    case 'Heritage':
    case 'Fort':
      return '1.5 – 2.5 hours'
    case 'Waterfall':
    case 'Beach':
      return '1.5 – 2.5 hours'
    case 'Museum':
    case 'Park & Garden':
      return '1 – 2 hours'
    case 'Temple':
    case 'Cave':
      return '1 – 1.5 hours'
    case 'Viewpoint':
    case 'Lake':
      return '45 mins – 1.5 hours'
    default:
      return '1.5 – 2 hours'
  }
}

// ─── Interest Mapping ───────────────────────────────────────────────────────

const INTEREST_TO_CATEGORIES: Record<string, KACategory[]> = {
  Nature: ['Nature & Wildlife', 'Waterfall', 'Lake', 'Hill Station', 'Viewpoint', 'Park & Garden'],
  History: ['Historical', 'Fort', 'Heritage', 'Museum'],
  'Culture and heritage': ['Cultural', 'Heritage', 'Temple', 'Museum'],
  Adventure: ['Trek', 'Adventure', 'Waterfall', 'Cave'],
  Wildlife: ['Nature & Wildlife'],
  Beaches: ['Beach'],
  Food: ['Cultural', 'Park & Garden'],
  Spirituality: ['Temple', 'Heritage'],
  Shopping: ['Cultural', 'Historical'],
  Photography: ['Viewpoint', 'Waterfall', 'Heritage', 'Beach', 'Hill Station'],
  'Hidden gems': ['Cave', 'Waterfall', 'Viewpoint', 'Fort'],
  Relaxation: ['Hill Station', 'Beach', 'Lake', 'Park & Garden'],
}

function scoreAttraction(a: KAAttraction, prefs: SmartPlannerPrefs): number {
  let score = 0
  if (prefs.selectedAttractionIds.includes(a.id)) score += 100
  if (prefs.selectedDistricts.includes(a.districtSlug)) score += 25

  for (const interest of prefs.interests) {
    const cats = INTEREST_TO_CATEGORIES[interest] || []
    if (cats.includes(a.category)) score += 12
    if (interest === 'Hidden gems' && a.isHiddenGem) score += 20
  }

  if (prefs.destinationMode === 'hidden-gems' && a.isHiddenGem) score += 40
  if (prefs.avoidCrowded && a.isHiddenGem) score += 22
  if (prefs.avoidCrowded && a.popularity === 'iconic') score -= 8
  if (!prefs.avoidCrowded && a.popularity === 'iconic') score += 6
  if (prefs.sunriseExperiences && ['Viewpoint', 'Hill Station', 'Trek', 'Temple'].includes(a.category)) score += 8
  if (prefs.sunsetExperiences && ['Beach', 'Viewpoint', 'Lake', 'Fort'].includes(a.category)) score += 8
  if (prefs.accessibility.trim() && ['Trek', 'Cave'].includes(a.category)) score -= 12

  return score
}

// ─── Main Smart Itinerary Builder ───────────────────────────────────────────

export function buildSmartItinerary(prefs: SmartPlannerPrefs): GeneratedItinerary {
  const startCoords = resolveStartingCoords(prefs.from, prefs.fromCoords)
  const totalDays = Math.max(1, Math.min(14, prefs.days || 3))
  const totalTravellers = Math.max(1, prefs.adults + prefs.children + prefs.seniors)

  // 1. Determine candidate districts
  let targetDistrictSlugs = [...prefs.selectedDistricts]

  // Include districts of explicitly picked attractions
  for (const id of prefs.selectedAttractionIds) {
    const attr = KA_ATTRACTIONS.find((a) => a.id === id)
    if (attr && !targetDistrictSlugs.includes(attr.districtSlug)) {
      targetDistrictSlugs.push(attr.districtSlug)
    }
  }

  // If no district selected (or recommend / hidden-gems mode with none picked), pick best districts
  if (targetDistrictSlugs.length === 0) {
    const maxDistricts = prefs.preferFewerDestinations
      ? 1
      : totalDays <= 2
      ? 1
      : totalDays <= 5
      ? 2
      : 3

    const scoredDistricts = KA_DISTRICTS.map((d) => {
      const distAttrs = KA_ATTRACTIONS.filter((a) => a.districtSlug === d.slug)
      const attrScore = distAttrs.reduce((acc, a) => acc + Math.max(0, scoreAttraction(a, prefs)), 0)
      const kmFromStart = estimateRoadKm(startCoords, DISTRICT_COORDS[d.slug])
      const distancePenalty = prefs.avoidLongJourneys ? kmFromStart * 0.18 : kmFromStart * 0.05
      const hiddenBonus =
        prefs.destinationMode === 'hidden-gems'
          ? distAttrs.filter((a) => a.isHiddenGem).length * 14
          : 0
      return { slug: d.slug, score: attrScore + hiddenBonus - distancePenalty }
    }).sort((a, b) => b.score - a.score)

    targetDistrictSlugs = scoredDistricts.slice(0, maxDistricts).map((d) => d.slug)
  }

  // Order districts geographically from starting city (nearest-neighbor)
  const orderedSlugs: string[] = []
  let cursorCoords = startCoords
  const remainingSlugs = [...targetDistrictSlugs]
  while (remainingSlugs.length > 0) {
    remainingSlugs.sort(
      (a, b) =>
        estimateRoadKm(cursorCoords, DISTRICT_COORDS[a]) -
        estimateRoadKm(cursorCoords, DISTRICT_COORDS[b])
    )
    const nextSlug = remainingSlugs.shift()!
    orderedSlugs.push(nextSlug)
    cursorCoords = DISTRICT_COORDS[nextSlug]
  }

  const targetDistricts = orderedSlugs
    .map((s) => KA_DISTRICTS.find((d) => d.slug === s))
    .filter((d): d is KADistrict => Boolean(d))

  // 2. Pace & Stops per Day
  const stopsPerDay =
    prefs.pace === 'Relaxed' || prefs.preferFewerDestinations
      ? 2
      : prefs.pace === 'Fast-paced'
      ? 3
      : 2
  const maxTotalStops = totalDays * stopsPerDay

  // Duration sufficiency warning
  let durationWarning: GeneratedItinerary['durationWarning'] = null
  const minRecommendedDays = Math.max(
    orderedSlugs.length,
    Math.ceil(prefs.selectedAttractionIds.length / stopsPerDay)
  )
  if (orderedSlugs.length > totalDays) {
    durationWarning = {
      suggestedDays: orderedSlugs.length + 1,
      message: `You selected ${orderedSlugs.length} districts for a ${totalDays}-day trip. To avoid rushed travel, we recommend at least ${orderedSlugs.length + 1} days or fewer districts.`,
    }
  } else if (prefs.selectedAttractionIds.length > maxTotalStops) {
    durationWarning = {
      suggestedDays: minRecommendedDays,
      message: `You picked ${prefs.selectedAttractionIds.length} attractions, which exceeds a comfortable ${prefs.pace.toLowerCase()} pace for ${totalDays} days. Consider ${minRecommendedDays} days or removing a few stops.`,
    }
  }

  // 3. Allocate days per district
  const dayDistrictAssignments: KADistrict[] = []
  for (let i = 0; i < totalDays; i++) {
    const idx = Math.min(
      targetDistricts.length - 1,
      Math.floor((i * targetDistricts.length) / totalDays)
    )
    dayDistrictAssignments.push(targetDistricts[idx])
  }

  // 4. Pick attractions per district (prioritizing user-selected, then highest scored)
  const usedIds = new Set<string>()
  const poolByDistrict = new Map<string, KAAttraction[]>()
  for (const d of targetDistricts) {
    const list = KA_ATTRACTIONS.filter((a) => a.districtSlug === d.slug)
      .sort((a, b) => scoreAttraction(b, prefs) - scoreAttraction(a, prefs))
    poolByDistrict.set(d.slug, list)
  }

  const days: ItineraryDay[] = []
  let prevCoords = startCoords
  let prevLocationName = prefs.from || 'Starting location'
  let totalRoadKm = 0
  let firstLegKm = 0
  let firstLegMinutes = 0

  const startDateObj = prefs.startDate ? new Date(prefs.startDate + 'T00:00:00') : null

  for (let dayIdx = 0; dayIdx < totalDays; dayIdx++) {
    const d = dayDistrictAssignments[dayIdx]
    const meta = DISTRICT_TRAVEL_META[d.slug]
    const pool = (poolByDistrict.get(d.slug) || []).filter((a) => !usedIds.has(a.id))
    const picks = pool.slice(0, stopsPerDay)
    picks.forEach((p) => usedIds.add(p.id))

    // Order picks so sunrise spots come first and sunset spots come last
    picks.sort((a, b) => {
      const aSun = prefs.sunriseExperiences && ['Viewpoint', 'Hill Station', 'Trek'].includes(a.category) ? -1 : 0
      const bSun = prefs.sunriseExperiences && ['Viewpoint', 'Hill Station', 'Trek'].includes(b.category) ? -1 : 0
      if (aSun !== bSun) return aSun - bSun
      const aSet = prefs.sunsetExperiences && ['Beach', 'Viewpoint', 'Lake'].includes(a.category) ? 1 : 0
      const bSet = prefs.sunsetExperiences && ['Beach', 'Viewpoint', 'Lake'].includes(b.category) ? 1 : 0
      return aSet - bSet
    })

    const slots: ItinerarySlot[] = []
    let dayKm = 0
    let dayMins = 0

    const periods: { period: 'Morning' | 'Afternoon' | 'Evening'; time: string }[] =
      picks.length === 1
        ? [{ period: 'Morning', time: prefs.sunriseExperiences ? '6:30 AM' : '9:00 AM' }]
        : picks.length === 2
        ? [
            { period: 'Morning', time: prefs.sunriseExperiences ? '6:45 AM' : '9:00 AM' },
            { period: 'Afternoon', time: '2:15 PM' },
          ]
        : [
            { period: 'Morning', time: prefs.sunriseExperiences ? '6:45 AM' : '8:45 AM' },
            { period: 'Afternoon', time: '1:45 PM' },
            { period: 'Evening', time: prefs.sunsetExperiences ? '5:00 PM' : '4:30 PM' },
          ]

    picks.forEach((attr, sIdx) => {
      const coords = getAttractionCoords(attr, sIdx)
      const km = estimateRoadKm(prevCoords, coords)
      const mins = estimateTravelMinutes(km, prefs.transport)
      dayKm += km
      dayMins += mins
      totalRoadKm += km
      if (dayIdx === 0 && sIdx === 0) {
        firstLegKm = km
        firstLegMinutes = mins
      }

      const periodMeta = periods[sIdx] || { period: 'Evening' as const, time: '4:45 PM' }
      slots.push({
        id: `${dayIdx + 1}-${attr.id}`,
        period: periodMeta.period,
        timeLabel: periodMeta.time,
        attraction: attr,
        district: d,
        whyVisit: attr.isHiddenGem
          ? `A lesser-known ${attr.category.toLowerCase()} gem in ${d.name} for travellers seeking quieter local character.`
          : `One of ${d.name}’s defining ${attr.category.toLowerCase()} highlights, matched to your ${prefs.interests[0]?.toLowerCase() || 'travel'} preferences.`,
        durationLabel: estimateAttractionVisitLabel(attr.category),
        distanceFromPrevKm: km,
        travelMinutesFromPrev: mins,
        travelDirection: `Approx. ${km} km (${formatDuration(mins)}) from ${prevLocationName} by ${prefs.transport.toLowerCase()}.`,
        isSunriseSpot: periodMeta.period === 'Morning' && prefs.sunriseExperiences,
        isSunsetSpot: periodMeta.period === 'Evening' && prefs.sunsetExperiences,
      })

      prevCoords = coords
      prevLocationName = attr.name
    })

    // Add return leg distance on last day
    if (dayIdx === totalDays - 1) {
      totalRoadKm += estimateRoadKm(prevCoords, startCoords)
    }

    const nextDayDistrict = dayDistrictAssignments[dayIdx + 1]
    const distToNext = nextDayDistrict
      ? nextDayDistrict.slug === d.slug
        ? '0–25 km (staying in the same district tomorrow)'
        : `Approx. ${estimateRoadKm(DISTRICT_COORDS[d.slug], DISTRICT_COORDS[nextDayDistrict.slug])} km to ${nextDayDistrict.name}`
      : `Return leg approx. ${estimateRoadKm(DISTRICT_COORDS[d.slug], startCoords)} km to ${prefs.from}`

    const stayType =
      prefs.accommodation === 'No preference'
        ? prefs.budgetTier === 'Luxury'
          ? 'Resort / Boutique Heritage Stay'
          : prefs.budgetTier === 'Budget'
          ? 'Guesthouse / Hostel'
          : 'Homestay / Mid-range Hotel'
        : prefs.accommodation

    const approxNightlyRange =
      prefs.budgetTier === 'Budget'
        ? '₹900 – ₹1,800 / night (est.)'
        : prefs.budgetTier === 'Moderate'
        ? '₹2,000 – ₹4,200 / night (est.)'
        : prefs.budgetTier === 'Comfortable'
        ? '₹4,500 – ₹8,500 / night (est.)'
        : '₹9,000 – ₹18,000+ / night (est.)'

    const dietTag =
      prefs.dietary === 'Vegetarian' || prefs.dietary === 'Vegan' || prefs.dietary === 'Jain'
        ? ` (${prefs.dietary}-friendly options: ${meta.localSpecialties.vegFriendly})`
        : ''

    let dateLabel: string | undefined
    if (startDateObj && !prefs.flexibleDates) {
      const cur = new Date(startDateObj)
      cur.setDate(cur.getDate() + dayIdx)
      dateLabel = cur.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
    }

    const dayNotes: string[] = []
    if (prefs.preferScenicRoutes) dayNotes.push('Scenic local backroads preferred where safe and paved.')
    if (prefs.localFoodExperiences) dayNotes.push(`Local food focus: try ${meta.localSpecialties.snack}.`)
    if (prefs.accessibility.trim()) dayNotes.push(`Accessibility note kept in mind: ${prefs.accessibility.trim()}`)

    days.push({
      day: dayIdx + 1,
      dateLabel,
      title: picks.length ? `${d.name}: ${picks.map((p) => p.name).slice(0, 2).join(' & ')}` : `${d.name}: Unhurried Local Day`,
      district: d,
      slots,
      meals: {
        breakfast: `${meta.localSpecialties.breakfast}${dietTag}`,
        lunch: `${meta.localSpecialties.lunch}${dietTag}`,
        snack: meta.localSpecialties.snack,
        dinner: `${meta.localSpecialties.dinner}${dietTag}`,
        searchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((prefs.dietary !== 'No preference' ? prefs.dietary + ' ' : '') + 'restaurants in ' + meta.stayArea + ' ' + d.name)}`,
      },
      stay: {
        areaName: meta.stayArea,
        reason: meta.stayReason,
        stayType,
        approxNightlyRange,
        distanceToNextDay: distToNext,
        bookingSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stayType + ' in ' + meta.stayArea + ', ' + d.name + ', Karnataka')}`,
      },
      dayDistanceKm: dayKm,
      dayTravelMinutes: dayMins,
      notes: dayNotes,
    })
  }

  const budget = calculateBudget(prefs, days, totalRoadKm, totalTravellers)
  const transportSummary = buildTransportSummary(prefs, targetDistricts, totalRoadKm, firstLegKm, firstLegMinutes)

  return {
    id: `trip-${Date.now()}`,
    title: `${targetDistricts.map((d) => d.name).join(' · ')} (${totalDays}D)`,
    createdAt: new Date().toISOString(),
    prefs,
    targetDistricts,
    days,
    budget,
    transportSummary,
    durationWarning,
  }
}

export function calculateBudget(
  prefs: SmartPlannerPrefs,
  days: ItineraryDay[],
  totalRoadKm: number,
  totalTravellers: number
): BudgetBreakdown {
  const numDays = Math.max(1, days.length)
  const nights = Math.max(0, numDays - 1) || 1
  const rooms = Math.max(1, Math.ceil(totalTravellers / 2))

  const nightlyRate =
    prefs.budgetTier === 'Budget'
      ? 1350
      : prefs.budgetTier === 'Moderate'
      ? 3100
      : prefs.budgetTier === 'Comfortable'
      ? 6200
      : 12500

  const accommodation = prefs.includeAccommodation ? nights * rooms * nightlyRate : 0

  const dailyFoodPerPerson =
    prefs.budgetTier === 'Budget'
      ? 550
      : prefs.budgetTier === 'Moderate'
      ? 1000
      : prefs.budgetTier === 'Comfortable'
      ? 1700
      : 2900
  const food = Math.round(numDays * totalTravellers * dailyFoodPerPerson)

  let transport = 0
  let fuelOrFares = 0
  if (prefs.includeTransport) {
    if (prefs.transport === 'Personal car') {
      fuelOrFares = Math.round((totalRoadKm / 14) * 103) // ~14 km/l @ ₹103/L estimate
      transport = Math.round(totalRoadKm * 1.5) // tolls & parking estimate
    } else if (prefs.transport === 'Rental car') {
      fuelOrFares = Math.round((totalRoadKm / 14) * 103)
      transport = numDays * 2600
    } else if (prefs.transport === 'Bike') {
      fuelOrFares = Math.round((totalRoadKm / 36) * 103)
      transport = numDays * 400
    } else if (prefs.transport === 'Taxi') {
      fuelOrFares = Math.round(totalRoadKm * 16)
      transport = numDays * 450
    } else if (prefs.transport === 'Bus') {
      fuelOrFares = Math.round(totalTravellers * (totalRoadKm * 1.6))
      transport = numDays * 350 * totalTravellers
    } else if (prefs.transport === 'Train') {
      fuelOrFares = Math.round(totalTravellers * Math.max(400, totalRoadKm * 1.2))
      transport = numDays * 600 // local auto/cab
    } else {
      // Mixed / No preference
      fuelOrFares = Math.round(totalTravellers * Math.max(500, totalRoadKm * 1.8))
      transport = numDays * 800
    }
  }

  const totalStops = days.reduce((sum, d) => sum + d.slots.length, 0)
  const ticketsAndActivities = Math.round(totalStops * totalTravellers * (prefs.budgetTier === 'Luxury' ? 350 : 120))
  const shoppingAndMisc = Math.round(numDays * totalTravellers * (prefs.budgetTier === 'Budget' ? 200 : 450))

  const total = transport + fuelOrFares + accommodation + food + ticketsAndActivities + shoppingAndMisc
  const perPerson = Math.round(total / totalTravellers)
  const perDay = Math.round(total / numDays)

  const parsedCustom = prefs.customBudget ? Number(prefs.customBudget) : 0
  const targetBudget =
    parsedCustom > 0
      ? prefs.budgetMode === 'perPerson'
        ? parsedCustom * totalTravellers
        : parsedCustom
      : null

  return {
    transport,
    fuelOrFares,
    accommodation,
    food,
    ticketsAndActivities,
    shoppingAndMisc,
    total,
    perPerson,
    perDay,
    targetBudget,
    difference: targetBudget !== null ? targetBudget - total : null,
  }
}

export function buildTransportSummary(
  prefs: SmartPlannerPrefs,
  targetDistricts: KADistrict[],
  totalRoadKm: number,
  firstLegKm: number,
  firstLegMinutes: number
): TransportSummary {
  const firstDist = targetDistricts[0]
  const meta = DISTRICT_TRAVEL_META[firstDist?.slug || 'kodagu']
  const stationsOrHubs = targetDistricts.map((d) => {
    const m = DISTRICT_TRAVEL_META[d.slug]
    if (prefs.transport === 'Train') {
      return {
        label: `${d.name} Railway Access`,
        detail: m.railStation,
        linkLabel: 'Check IRCTC trains',
        url: 'https://www.irctc.co.in/nget/train-search',
      }
    }
    if (prefs.transport === 'Bus') {
      return {
        label: `${d.name} Bus Terminal`,
        detail: m.busHub,
        linkLabel: 'Check KSRTC buses',
        url: 'https://ksrtc.in/',
      }
    }
    return {
      label: `${d.name} Route`,
      detail: `Approx. ${estimateRoadKm(resolveStartingCoords(prefs.from, prefs.fromCoords), DISTRICT_COORDS[d.slug])} km from ${prefs.from}`,
      linkLabel: 'Open Google Maps',
      url: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(prefs.from)}&destination=${encodeURIComponent(d.name + ', Karnataka')}`,
    }
  })

  if (prefs.transport === 'Personal car' || prefs.transport === 'Rental car' || prefs.transport === 'Taxi') {
    const fuelEst = prefs.transport === 'Taxi' ? null : Math.round((totalRoadKm / 14) * 103)
    return {
      mode: prefs.transport,
      headline: `${prefs.transport} from ${prefs.from} to ${targetDistricts.map((d) => d.name).join(' → ')}`,
      totalRoadKm,
      firstLegKm,
      firstLegMinutes,
      fuelEstimateInr: fuelEst,
      fuelNote: fuelEst
        ? `Estimated fuel: ₹${fuelEst.toLocaleString('en-IN')} (assumed ~14 km/L at ₹103/L over ~${totalRoadKm} km).`
        : `Estimated taxi/cab fare ~₹${Math.round(totalRoadKm * 16).toLocaleString('en-IN')} (est. ₹15–18/km; confirm outstation driver allowance).`,
      tollNote: 'National/State Highway tolls vary by vehicle class; verify live FASTag tolls via NHAI/Google Maps.',
      stopsNote: `Recommended rest/tea breaks every 2.5 hours along ${prefs.from} → ${firstDist?.name}.`,
      safetyNote: 'Start early to beat highway traffic and avoid hill/ghat driving after dark where possible.',
      stationsOrHubs,
      disclaimer: 'Distances and fuel figures are planning estimates, not live quotes.',
    }
  }

  if (prefs.transport === 'Bike') {
    const fuelEst = Math.round((totalRoadKm / 36) * 103)
    return {
      mode: 'Bike',
      headline: `Motorcycle / Scooter route from ${prefs.from}`,
      totalRoadKm,
      firstLegKm,
      firstLegMinutes,
      fuelEstimateInr: fuelEst,
      fuelNote: `Estimated fuel: ₹${fuelEst.toLocaleString('en-IN')} (assumed ~36 km/L over ~${totalRoadKm} km).`,
      tollNote: 'Two-wheelers are exempt at most NHAI toll plazas; watch for state-specific expressway restrictions (two-wheelers are restricted on the Bengaluru–Mysuru Access-Controlled Expressway).',
      stopsNote: 'Plan hydration & fuel stops every 90–120 km.',
      safetyNote: 'Carry rain gear for Malnad/Coastal Ghats, wear certified helmets & riding jacket, and avoid night riding on ghat hairpins.',
      stationsOrHubs,
      disclaimer: 'Verify expressway two-wheeler rules and weather before riding.',
    }
  }

  if (prefs.transport === 'Bus') {
    return {
      mode: 'Bus',
      headline: `KSRTC & intercity bus travel via ${meta.busHub}`,
      totalRoadKm,
      firstLegKm,
      firstLegMinutes,
      fuelEstimateInr: null,
      fuelNote: 'Live bus operator timings and dynamic fares are not connected. Check KSRTC or RedBus for live departures.',
      tollNote: 'Included in bus ticket fares.',
      stopsNote: `Board from ${prefs.from} main KSRTC terminal to ${meta.busHub}, then use local autos/taxis for sightseeing.`,
      safetyNote: 'Book Airavat / Ambari / Rajahamsa services in advance for weekends and holidays.',
      stationsOrHubs,
      disclaimer: 'Live bus schedules, operators, and fares must be verified on KSRTC before travel.',
    }
  }

  if (prefs.transport === 'Train') {
    return {
      mode: 'Train',
      headline: `Rail travel to ${meta.railStation}`,
      totalRoadKm,
      firstLegKm,
      firstLegMinutes,
      fuelEstimateInr: null,
      fuelNote: 'Live train numbers, seat availability, and IRCTC fares are not connected. Check IRCTC for verified schedules.',
      tollNote: 'N/A for rail leg; use local cab/auto from the station to attractions.',
      stopsNote: `Arrive at ${meta.railStation} and transfer locally to ${meta.stayArea}.`,
      safetyNote: 'Keep buffer time between station arrival and morning sightseeing.',
      stationsOrHubs,
      disclaimer: 'Never rely on unverified train timings—confirm live schedules on IRCTC.',
    }
  }

  return {
    mode: prefs.transport,
    headline: `Mixed intercity & local transport from ${prefs.from}`,
    totalRoadKm,
    firstLegKm,
    firstLegMinutes,
    fuelEstimateInr: null,
    fuelNote: 'Combines intercity rail/bus with local cab or auto-rickshaw sightseeing to reduce fatigue and cost.',
    tollNote: 'Applies only to hired local cab legs.',
    stopsNote: `Recommended split: ${prefs.from} → ${meta.railStation} / ${meta.busHub} by train or KSRTC bus, then local taxi/rental for attraction loops.`,
    safetyNote: 'Pre-book local cab for multi-stop hill or heritage days.',
    stationsOrHubs,
    mixedPlanSteps: [
      `1. Intercity leg: Travel from ${prefs.from} to ${meta.railStation} or ${meta.busHub} via Train/KSRTC Express.`,
      `2. Local sightseeing: Hire a day taxi or scooter/auto from ${meta.stayArea} to cover each day’s attraction cluster.`,
      `3. Return leg: Board evening/night KSRTC bus or train back to ${prefs.from}.`,
    ],
    disclaimer: 'Verify intercity bus/train schedules on KSRTC and IRCTC before booking stays.',
  }
}

export function recalculateItineraryMetrics(itinerary: GeneratedItinerary): GeneratedItinerary {
  const { prefs } = itinerary
  const startCoords = resolveStartingCoords(prefs.from, prefs.fromCoords)
  let prevCoords = startCoords
  let prevName = prefs.from
  let totalKm = 0

  const updatedDays = itinerary.days.map((day, dIdx) => {
    let dayKm = 0
    let dayMins = 0
    const updatedSlots = day.slots.map((slot, sIdx) => {
      const coords = getAttractionCoords(slot.attraction, sIdx)
      const km = estimateRoadKm(prevCoords, coords)
      const mins = estimateTravelMinutes(km, prefs.transport)
      dayKm += km
      dayMins += mins
      totalKm += km
      const res: ItinerarySlot = {
        ...slot,
        distanceFromPrevKm: km,
        travelMinutesFromPrev: mins,
        travelDirection: `Approx. ${km} km (${formatDuration(mins)}) from ${prevName} by ${prefs.transport.toLowerCase()}.`,
      }
      prevCoords = coords
      prevName = slot.attraction.name
      return res
    })
    if (dIdx === itinerary.days.length - 1) {
      totalKm += estimateRoadKm(prevCoords, startCoords)
    }
    return {
      ...day,
      slots: updatedSlots,
      dayDistanceKm: dayKm,
      dayTravelMinutes: dayMins,
      title: day.isRestDay
        ? `${day.district.name}: Rest & Unhurried Exploration`
        : updatedSlots.length
        ? `${day.district.name}: ${updatedSlots.map((s) => s.attraction.name).slice(0, 2).join(' & ')}`
        : `${day.district.name}: Open Local Day`,
    }
  })

  const totalTravellers = Math.max(1, prefs.adults + prefs.children + prefs.seniors)
  const firstSlot = updatedDays[0]?.slots[0]
  return {
    ...itinerary,
    days: updatedDays,
    budget: calculateBudget(prefs, updatedDays, totalKm, totalTravellers),
    transportSummary: buildTransportSummary(
      prefs,
      itinerary.targetDistricts,
      totalKm,
      firstSlot?.distanceFromPrevKm || 0,
      firstSlot?.travelMinutesFromPrev || 0
    ),
  }
}
