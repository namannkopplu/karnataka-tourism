// Karnataka Districts & Attractions – Static Data
// All 31 official Karnataka districts as per the current administrative structure.
// Images use Wikimedia Commons / Unsplash source URLs for reliability.
// Information is based on publicly available tourism records; items marked
// "verify locally" should be confirmed before travel.

export type KACategory =
  | 'Historical'
  | 'Temple'
  | 'Fort'
  | 'Waterfall'
  | 'Beach'
  | 'Hill Station'
  | 'Nature & Wildlife'
  | 'Museum'
  | 'Park & Garden'
  | 'Trek'
  | 'Lake'
  | 'Heritage'
  | 'Cultural'
  | 'Adventure'
  | 'Viewpoint'
  | 'Cave'

export type Popularity = 'iconic' | 'popular' | 'regional' | 'lesser-known'

export interface KAAttraction {
  id: string
  name: string
  districtSlug: string
  locality: string
  category: KACategory
  shortDescription: string
  popularity: Popularity
  isHiddenGem: boolean
  image: string // URL
  mapsQuery: string // used to build Google Maps link
}

export interface KADistrict {
  slug: string
  name: string
  region: 'North Karnataka' | 'South Karnataka' | 'Coastal Karnataka' | 'Central Karnataka' | 'Malnad'
  image: string
  description: string
  tagline: string
}

// ─────────────────────────────────────────────
// DISTRICTS
// ─────────────────────────────────────────────
export const KA_DISTRICTS: KADistrict[] = [
  {
    slug: 'bagalkote',
    name: 'Bagalkote',
    region: 'North Karnataka',
    image: '/images/districts/bagalkote.jpg',
    description: 'Home to the UNESCO World Heritage Sites of Pattadakal and Aihole, Bagalkote is a treasure trove of Chalukyan and early Deccan temple architecture.',
    tagline: 'Cradle of Chalukyan Architecture',
  },
  {
    slug: 'ballari',
    name: 'Ballari',
    region: 'North Karnataka',
    image: '/images/districts/ballari.jpg',
    description: 'Ballari district borders the UNESCO World Heritage Site of Hampi and boasts a dramatic boulder-strewn landscape shaped by the Vijayanagara Empire.',
    tagline: 'Gateway to the Vijayanagara Heartland',
  },
  {
    slug: 'belagavi',
    name: 'Belagavi',
    region: 'North Karnataka',
    image: '/images/districts/belagavi.jpg',
    description: 'A vibrant border district with a colonial past, lush green Ghats, sugarcane fields and a rich legacy of Kittur Rani Chennamma\'s resistance.',
    tagline: 'Where Deccan Meets the Western Ghats',
  },
  {
    slug: 'bengaluru-rural',
    name: 'Bengaluru Rural',
    region: 'South Karnataka',
    image: '/images/districts/bengaluru-rural.jpg',
    description: 'Surrounding the state capital, Bengaluru Rural offers weekend getaways, ancient forts, flower farms and the birthplace of Tipu Sultan at Devanahalli.',
    tagline: 'The Green Outskirts of the Silicon City',
  },
  {
    slug: 'bengaluru-urban',
    name: 'Bengaluru Urban',
    region: 'South Karnataka',
    image: '/images/districts/bengaluru-urban.jpg',
    description: 'India\'s technology capital blends a cosmopolitan lifestyle with royal palaces, botanical gardens, lively markets and a thriving arts and food scene.',
    tagline: 'The Garden City & Silicon Valley of India',
  },
  {
    slug: 'bidar',
    name: 'Bidar',
    region: 'North Karnataka',
    image: '/images/districts/bidar.jpg',
    description: 'The northernmost district of Karnataka, Bidar is known for its imposing medieval fort, Bidar Bidriware craft, Bahmani tombs and Sikh heritage sites.',
    tagline: 'City of the Bahmani Sultanate',
  },
  {
    slug: 'chamarajanagar',
    name: 'Chamarajanagar',
    region: 'South Karnataka',
    image: '/images/districts/chamarajanagar.jpg',
    description: 'Bordering Tamil Nadu and Kerala, this forested district is home to Nagarhole Tiger Reserve, ancient temples and the majestic MM Hills wildlife sanctuary.',
    tagline: 'Karnataka\'s Wild Southern Edge',
  },
  {
    slug: 'chikkaballapura',
    name: 'Chikkaballapura',
    region: 'South Karnataka',
    image: '/images/districts/chikkaballapura.jpg',
    description: 'Famous for Nandi Hills — a premier sunrise destination — and Lepakshi, Chikkaballapura is Bengaluru\'s favourite weekend escape with ancient fort ruins and serene valleys.',
    tagline: 'Land of Sunrise Hills and Silk Sarees',
  },
  {
    slug: 'chikkamagaluru',
    name: 'Chikkamagaluru',
    region: 'Malnad',
    image: '/images/districts/chikkamagaluru.jpg',
    description: 'Karnataka\'s coffee country, Chikkamagaluru is ringed by misty peaks, coffee estates, ancient Jain temples and the highest point in the state — Mullayanagiri.',
    tagline: 'Karnataka\'s Coffee & Mist Country',
  },
  {
    slug: 'chitradurga',
    name: 'Chitradurga',
    region: 'Central Karnataka',
    image: '/images/districts/chitradurga.jpg',
    description: 'Dominated by the multi-walled Chitradurga Fort perched on rocky hills, this district is a living legend of Nayaka kings and polygar chieftains.',
    tagline: 'The Stone Fort of Nayaka Warriors',
  },
  {
    slug: 'dakshina-kannada',
    name: 'Dakshina Kannada',
    region: 'Coastal Karnataka',
    image: '/images/districts/dakshina-kannada.jpg',
    description: 'A coastal district of golden beaches, medieval mosques, ancient temples and the bustling port city of Mangaluru — the heartland of Tulu culture.',
    tagline: 'Tulu Culture Meets the Arabian Sea',
  },
  {
    slug: 'davanagere',
    name: 'Davanagere',
    region: 'Central Karnataka',
    image: '/images/districts/davanagere.jpg',
    description: 'A central Karnataka district known for its iconic Benne Dose, Harihar temple, textile industry and the scenic Vani Vilas Sagar reservoir.',
    tagline: 'The Benne Dose Capital of Karnataka',
  },
  {
    slug: 'dharwad',
    name: 'Dharwad',
    region: 'North Karnataka',
    image: '/images/districts/dharwad.jpg',
    description: 'A twin-city district pairing Hubli and Dharwad, famous for Dharwad peda, Hindustani classical music, Kittur heritage and the busy commercial hub of North Karnataka.',
    tagline: 'Music, Sweets and North Karnataka\'s Heart',
  },
  {
    slug: 'gadag',
    name: 'Gadag',
    region: 'North Karnataka',
    image: '/images/districts/gadag.jpg',
    description: 'Gadag\'s twin towns preserve extraordinary Kalyani Chalukya temple complexes at Gadag-Betageri, along with the celebrated Lakkundi sculptural monuments.',
    tagline: 'The Land of Chalukya Temple Art',
  },
  {
    slug: 'hassan',
    name: 'Hassan',
    region: 'South Karnataka',
    image: '/images/districts/hassan.jpg',
    description: 'Hassan is the gateway to the Hoysala masterpieces of Belur and Halebidu — temples of exquisite star-shaped architecture adorned with thousands of sculptures.',
    tagline: 'Gateway to Hoysala Splendour',
  },
  {
    slug: 'haveri',
    name: 'Haveri',
    region: 'North Karnataka',
    image: '/images/districts/haveri.jpg',
    description: 'A quiet agrarian district in the Malaprabha basin, Haveri holds ancient temples, traditional crafts and the historic Savanur Nawab palace.',
    tagline: 'Quiet North Karnataka Heritage',
  },
  {
    slug: 'kalaburagi',
    name: 'Kalaburagi',
    region: 'North Karnataka',
    image: '/images/districts/kalaburagi.jpg',
    description: 'Formerly Gulbarga, Kalaburagi houses the seat of the Bahmani Sultanate, the magnificent Gulbarga Fort and the dargah of the Sufi saint Khwaja Banda Nawaz.',
    tagline: 'City of the Bahmani Kingdom',
  },
  {
    slug: 'kodagu',
    name: 'Kodagu',
    region: 'Malnad',
    image: '/images/districts/kodagu.jpg',
    description: 'Scotland of India — Kodagu captivates with its misty coffee estates, Cauvery river origins, lush forests, Coorg warrior culture and the scenic Abbey Falls.',
    tagline: 'The Scotland of India',
  },
  {
    slug: 'kolar',
    name: 'Kolar',
    region: 'South Karnataka',
    image: '/images/districts/kolar.jpg',
    description: 'Once the world\'s deepest gold mine, Kolar Gold Fields is a district of industrial heritage, ancient temples and the picturesque Antargange boulder hills.',
    tagline: 'Land of Gold and Ancient Temples',
  },
  {
    slug: 'koppal',
    name: 'Koppal',
    region: 'North Karnataka',
    image: '/images/districts/koppal.jpg',
    description: 'A rugged landscape district neighbouring Hampi, Koppal has the cave temple of Gavisiddeswara and the dramatic volcanic rocky terrain of the Tungabhadra region.',
    tagline: 'Boulders, Temples and Tungabhadra Skies',
  },
  {
    slug: 'mandya',
    name: 'Mandya',
    region: 'South Karnataka',
    image: '/images/districts/mandya.jpg',
    description: 'Mandya, the "Sugar City" of Karnataka, is home to Shravanabelagola — the colossal Jain monolith of Gommateshvara — and the Krishnaraja Sagar dam and gardens.',
    tagline: 'Sugar Cane Fields and Jain Monoliths',
  },
  {
    slug: 'mysuru',
    name: 'Mysuru',
    region: 'South Karnataka',
    image: '/images/districts/mysuru.jpg',
    description: 'Karnataka\'s cultural capital — Mysuru dazzles with its opulent palace, grand Dasara procession, silk weaving, sandalwood crafts and the hilltop Chamundi temple.',
    tagline: 'The City of Palaces and Dasara',
  },
  {
    slug: 'raichur',
    name: 'Raichur',
    region: 'North Karnataka',
    image: '/images/districts/raichur.jpg',
    description: 'Strategically placed on the Deccan, Raichur\'s massive medieval fort witnessed centuries of Bahmani-Vijayanagara conflict, and the district has rich agricultural plains.',
    tagline: 'The Contested Fort on the Deccan Plains',
  },
  {
    slug: 'ramanagara',
    name: 'Ramanagara',
    region: 'South Karnataka',
    image: '/images/districts/ramanagara.jpg',
    description: 'The "Silk City" Ramanagara is famous for its silk cocoon market, the Sholay filming locations at its rocky granite hills and adventure activities.',
    tagline: 'Silk City & the Land of Sholay',
  },
  {
    slug: 'shivamogga',
    name: 'Shivamogga',
    region: 'Malnad',
    image: '/images/districts/shivamogga.jpg',
    description: 'Shivamogga is the gateway to Jog Falls — one of India\'s highest waterfalls — and the dense Sahyadri forests of the Sharavathi valley and Kudremukh range.',
    tagline: 'Gateway to Jog Falls and Sahyadri Forests',
  },
  {
    slug: 'tumakuru',
    name: 'Tumakuru',
    region: 'South Karnataka',
    image: '/images/districts/tumakuru.jpg',
    description: 'A fast-growing district between Bengaluru and Chitradurga, Tumakuru is home to the Siddaganga Math, coconut plantations and the Devarayanadurga hill forest.',
    tagline: 'Coconut Country and Sacred Hills',
  },
  {
    slug: 'udupi',
    name: 'Udupi',
    region: 'Coastal Karnataka',
    image: '/images/districts/udupi.jpg',
    description: 'Udupi — the birthplace of the Udupi cuisine tradition — combines pristine Malpe beach, the globally renowned Sri Krishna Temple and idyllic coastal backwaters.',
    tagline: 'Cuisine, Coastline and Krishna',
  },
  {
    slug: 'uttara-kannada',
    name: 'Uttara Kannada',
    region: 'Coastal Karnataka',
    image: '/images/districts/uttara-kannada.jpg',
    description: 'Karnataka\'s largest district stretches from the Western Ghats to the Arabian Sea, encompassing Om Beach at Gokarna, Dandeli wildlife, Jog falls and lush hill forests.',
    tagline: 'From the Western Ghats to the Arabian Sea',
  },
  {
    slug: 'vijayapura',
    name: 'Vijayapura',
    region: 'North Karnataka',
    image: '/images/districts/vijayapura.jpg',
    description: 'Formerly Bijapur, Vijayapura is defined by the Gol Gumbaz — one of the world\'s largest domes — and an array of Adil Shahi architectural masterpieces.',
    tagline: 'The Domes of the Adil Shahi Sultanate',
  },
  {
    slug: 'yadgir',
    name: 'Yadgir',
    region: 'North Karnataka',
    image: '/images/districts/yadgir.jpg',
    description: 'The newest district of Karnataka, Yadgir has an ancient fort, the Sharana Basaveshwara temple and the confluence of the Krishna and Bhima rivers.',
    tagline: 'Karnataka\'s Youngest District',
  },
  {
    slug: 'vijayanagara',
    name: 'Vijayanagara',
    region: 'North Karnataka',
    image: '/images/districts/vijayanagara.jpg',
    description: 'Created in 2021 from Ballari, Vijayanagara district encompasses the entire UNESCO World Heritage Site of Hampi — the ruins of the magnificent Vijayanagara Empire.',
    tagline: 'Heart of the Vijayanagara Empire',
  },
]

// ─────────────────────────────────────────────
// ATTRACTIONS
// ─────────────────────────────────────────────
export const KA_ATTRACTIONS: KAAttraction[] = [
  // ── BAGALKOTE ──────────────────────────────
  { id: 'pattadakal', name: 'Pattadakal', districtSlug: 'bagalkote', locality: 'Pattadakal', category: 'Heritage', shortDescription: 'UNESCO World Heritage ensemble of 10th-century Chalukya temples where Dravidian and Nagara styles meet.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Pattadakal_temple_complex.jpg/800px-Pattadakal_temple_complex.jpg', mapsQuery: 'Pattadakal Temple Complex, Bagalkote' },
  { id: 'aihole', name: 'Aihole', districtSlug: 'bagalkote', locality: 'Aihole', category: 'Historical', shortDescription: 'The "cradle of Indian temple architecture" with over 125 rock-cut and structural temples dating to the 4th–12th century.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Durga_Temple_Aihole.jpg/800px-Durga_Temple_Aihole.jpg', mapsQuery: 'Aihole, Bagalkote, Karnataka' },
  { id: 'badami', name: 'Badami Cave Temples', districtSlug: 'bagalkote', locality: 'Badami', category: 'Cave', shortDescription: 'Four magnificent rock-cut cave temples carved into red sandstone cliffs, with Agastya Lake below — a timeless Chalukyan seat.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Badami_cave_temples.jpg/800px-Badami_cave_temples.jpg', mapsQuery: 'Badami Cave Temples, Bagalkote' },
  { id: 'mahakoota', name: 'Mahakuta Temple Complex', districtSlug: 'bagalkote', locality: 'Mahakuta', category: 'Temple', shortDescription: 'A cluster of 7th-century Chalukya temples around a sacred tank, lesser visited than Badami but equally enchanting.', popularity: 'regional', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Mahakuta_temple.jpg/800px-Mahakuta_temple.jpg', mapsQuery: 'Mahakuta Temple, Bagalkote' },
  { id: 'almatti-dam', name: 'Almatti Dam', districtSlug: 'bagalkote', locality: 'Almatti', category: 'Nature & Wildlife', shortDescription: 'One of Karnataka\'s largest dams on the Krishna river, with a reservoir stretching over 300 sq km, popular for boating and birdwatching.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Almatti_Dam.jpg/800px-Almatti_Dam.jpg', mapsQuery: 'Almatti Dam, Bagalkote' },

  // ── BALLARI ────────────────────────────────
  { id: 'daroji-bear', name: 'Daroji Sloth Bear Sanctuary', districtSlug: 'ballari', locality: 'Daroji', category: 'Nature & Wildlife', shortDescription: 'India\'s first sloth bear sanctuary, home to over 120 bears and an easy half-day drive from Hampi.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Sloth_Bear_Daroji.jpg/800px-Sloth_Bear_Daroji.jpg', mapsQuery: 'Daroji Sloth Bear Sanctuary, Ballari' },
  { id: 'ballari-fort', name: 'Ballari Fort', districtSlug: 'ballari', locality: 'Ballari', category: 'Fort', shortDescription: 'An imposing 17th-century granite fort with two hills and a network of ramparts offering panoramic views of the Deccan plains.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Bellary_Fort.jpg/800px-Bellary_Fort.jpg', mapsQuery: 'Ballari Fort, Ballari, Karnataka' },
  { id: 'kudligi', name: 'Sandur Mineral Springs', districtSlug: 'ballari', locality: 'Sandur', category: 'Nature & Wildlife', shortDescription: 'A hidden valley of mineral-rich springs and iron-ore hills near Sandur, popular with geology enthusiasts and trekkers.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Sandur_valley.jpg/800px-Sandur_valley.jpg', mapsQuery: 'Sandur, Ballari, Karnataka' },

  // ── BELAGAVI ───────────────────────────────
  { id: 'gokak-falls', name: 'Gokak Falls', districtSlug: 'belagavi', locality: 'Gokak', category: 'Waterfall', shortDescription: 'The "Niagara of Karnataka" — the Ghataprabha river plunges 52 metres into a horseshoe gorge, best seen in monsoon.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Gokak_Falls.jpg/800px-Gokak_Falls.jpg', mapsQuery: 'Gokak Falls, Belagavi' },
  { id: 'kittur-fort', name: 'Kittur Fort', districtSlug: 'belagavi', locality: 'Kittur', category: 'Fort', shortDescription: 'Historical fort of Kittur Rani Chennamma, the warrior queen who led one of India\'s first armed uprisings against the British in 1824.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Kittur_Fort.jpg/800px-Kittur_Fort.jpg', mapsQuery: 'Kittur Fort, Belagavi' },
  { id: 'belagavi-fort', name: 'Belagavi Fort', districtSlug: 'belagavi', locality: 'Belagavi', category: 'Fort', shortDescription: 'A grand 13th-century fort housing the Jama Masjid and Kamal Basti — a rare blend of Jain, Mamluk and later Maratha influences.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Belgaum_Fort.jpg/800px-Belgaum_Fort.jpg', mapsQuery: 'Belagavi Fort, Belagavi, Karnataka' },
  { id: 'saundatti', name: 'Yellamma Devi Temple, Saundatti', districtSlug: 'belagavi', locality: 'Saundatti', category: 'Temple', shortDescription: 'An ancient temple atop a hill, famous for the Yellamma fair that draws millions of pilgrims and a unique folk tradition.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Yellamma_Temple_Saundatti.jpg/800px-Yellamma_Temple_Saundatti.jpg', mapsQuery: 'Yellamma Temple Saundatti, Belagavi' },
  { id: 'chorla-ghats', name: 'Chorla Ghats', districtSlug: 'belagavi', locality: 'Chorla', category: 'Nature & Wildlife', shortDescription: 'A stunning road through lush Western Ghat forests at the tri-junction of Karnataka, Goa and Maharashtra — rich in butterflies and birds.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Chorla_Ghats.jpg/800px-Chorla_Ghats.jpg', mapsQuery: 'Chorla Ghats, Belagavi, Karnataka' },

  // ── BENGALURU RURAL ────────────────────────
  { id: 'devanahalli-fort', name: 'Devanahalli Fort', districtSlug: 'bengaluru-rural', locality: 'Devanahalli', category: 'Fort', shortDescription: 'Birthplace of Tipu Sultan, this 18th-century fort was once a major Vijayanagara stronghold near Bengaluru International Airport.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Devanahalli_Fort.jpg/800px-Devanahalli_Fort.jpg', mapsQuery: 'Devanahalli Fort, Bengaluru Rural' },
  { id: 'manchanabele', name: 'Manchanabele Dam', districtSlug: 'bengaluru-rural', locality: 'Manchanabele', category: 'Adventure', shortDescription: 'A scenic reservoir ringed by hills, popular with Bengaluru residents for kayaking, coracle rides and weekend picnics.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Manchanabele_Dam.jpg/800px-Manchanabele_Dam.jpg', mapsQuery: 'Manchanabele Dam, Bengaluru Rural' },
  { id: 'savandurga', name: 'Savandurga Hills', districtSlug: 'bengaluru-rural', locality: 'Savandurga', category: 'Trek', shortDescription: 'One of the largest monolithic rocks in Asia, rising 1226 m — a popular trekking destination 60 km from Bengaluru.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Savandurga_hill.jpg/800px-Savandurga_hill.jpg', mapsQuery: 'Savandurga Hills, Bengaluru Rural' },

  // ── BENGALURU URBAN ────────────────────────
  { id: 'mysore-palace-blr', name: 'Bangalore Palace', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Heritage', shortDescription: 'A Tudor-style royal palace with fortified towers, stained glass windows and a sprawling estate of royal artefacts and exhibitions.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bangalore_Palace.jpg/800px-Bangalore_Palace.jpg', mapsQuery: 'Bangalore Palace, Bengaluru' },
  { id: 'lalbagh', name: 'Lalbagh Botanical Garden', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Park & Garden', shortDescription: 'A 240-acre botanical wonder with 1,800 plant species, a 3,000-million-year-old rock outcrop and twice-yearly flower shows since 1856.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Lalbagh_Botanical_Garden_Bangalore.jpg/800px-Lalbagh_Botanical_Garden_Bangalore.jpg', mapsQuery: 'Lalbagh Botanical Garden, Bengaluru' },
  { id: 'cubbon-park', name: 'Cubbon Park', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Park & Garden', shortDescription: 'A 300-acre lung of the city, home to heritage buildings, the State Library and thousands of trees — a beloved urban retreat.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Cubbon_Park_Bangalore.jpg/800px-Cubbon_Park_Bangalore.jpg', mapsQuery: 'Cubbon Park, Bengaluru' },
  { id: 'vidhana-soudha', name: 'Vidhana Soudha', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Heritage', shortDescription: 'The imposing Neo-Dravidian legislative assembly of Karnataka, spectacularly illuminated on Sunday evenings and national holidays.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Vidhana_Soudha_2010.jpg/800px-Vidhana_Soudha_2010.jpg', mapsQuery: 'Vidhana Soudha, Bengaluru' },
  { id: 'iscon-blr', name: 'ISKCON Temple Bengaluru', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Temple', shortDescription: 'One of the world\'s largest ISKCON temples, spread over 7 acres with stunning golden domes and a multimedia museum.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/ISKCON_Bangalore.jpg/800px-ISKCON_Bangalore.jpg', mapsQuery: 'ISKCON Temple, Bengaluru' },
  { id: 'bannerghatta', name: 'Bannerghatta National Park', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Nature & Wildlife', shortDescription: 'A bio-reserve on the outskirts of Bengaluru with a safari park, butterfly enclosure and rescued big cats — perfect for a day trip.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bannerghatta_National_Park.jpg/800px-Bannerghatta_National_Park.jpg', mapsQuery: 'Bannerghatta National Park, Bengaluru' },
  { id: 'innovative-film-city', name: 'Commercial Street & Russel Market', districtSlug: 'bengaluru-urban', locality: 'Bengaluru', category: 'Cultural', shortDescription: 'A maze of colonial-era arcades and heritage market buildings selling everything from silks to spices — a cultural microcosm.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Commercial_Street_Bangalore.jpg/800px-Commercial_Street_Bangalore.jpg', mapsQuery: 'Commercial Street, Bengaluru' },

  // ── BIDAR ──────────────────────────────────
  { id: 'bidar-fort', name: 'Bidar Fort', districtSlug: 'bidar', locality: 'Bidar', category: 'Fort', shortDescription: 'A magnificent 15th-century fort with 37 bastions, royal palaces, ancient mosques and the stunning Rangeen Mahal with tile work.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Bidar_Fort_Entrance.jpg/800px-Bidar_Fort_Entrance.jpg', mapsQuery: 'Bidar Fort, Bidar, Karnataka' },
  { id: 'bahmani-tombs', name: 'Bahmani Tombs, Ashtur', districtSlug: 'bidar', locality: 'Ashtur', category: 'Historical', shortDescription: 'An atmospheric necropolis of towering Bahmani sultan tombs with brilliant tile-work domes, 3 km from Bidar city.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bahmani_Tombs_Bidar.jpg/800px-Bahmani_Tombs_Bidar.jpg', mapsQuery: 'Bahmani Tombs Ashtur, Bidar' },
  { id: 'bidriware', name: 'Bidriware Craft Village, Bidar', districtSlug: 'bidar', locality: 'Bidar', category: 'Cultural', shortDescription: 'The only place on earth where the 14th-century zinc-alloy Bidriware craft is made — visit artisan workshops in the old city.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Bidriware_craft.jpg/800px-Bidriware_craft.jpg', mapsQuery: 'Bidriware Craft, Bidar, Karnataka' },
  { id: 'gurudwara-bidar', name: 'Gurudwara Nanak Jhira Sahib', districtSlug: 'bidar', locality: 'Bidar', category: 'Temple', shortDescription: 'A major Sikh pilgrimage site where a water spring miraculously appeared for Guru Nanak — adorned with white marble and serene ponds.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Nanak_Jhira_Sahib_Bidar.jpg/800px-Nanak_Jhira_Sahib_Bidar.jpg', mapsQuery: 'Gurudwara Nanak Jhira Sahib, Bidar' },

  // ── CHAMARAJANAGAR ─────────────────────────
  { id: 'nagarhole', name: 'Nagarhole National Park', districtSlug: 'chamarajanagar', locality: 'Nagarhole', category: 'Nature & Wildlife', shortDescription: 'Part of the Nilgiri Biosphere Reserve, Nagarhole is rich in elephants, tigers, leopards and gaur amid teak and rosewood forests.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Nagarhole_River_View.jpg/800px-Nagarhole_River_View.jpg', mapsQuery: 'Nagarhole National Park, Chamarajanagar' },
  { id: 'mm-hills', name: 'Male Mahadeshwara Hills', districtSlug: 'chamarajanagar', locality: 'MM Hills', category: 'Temple', shortDescription: 'Dense forest hills sheltering an ancient Shiva temple, home to leopards, elephants and unique bio-diversity of Eastern Ghats.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/MM_Hills_Temple.jpg/800px-MM_Hills_Temple.jpg', mapsQuery: 'Male Mahadeshwara Hills, Chamarajanagar' },
  { id: 'biligiri-rangana', name: 'Biligiri Rangana Hills', districtSlug: 'chamarajanagar', locality: 'BR Hills', category: 'Nature & Wildlife', shortDescription: 'A unique ecological bridge between the Western and Eastern Ghats, with an elephant corridor and spectacular forest treks.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/BR_Hills_Karnataka.jpg/800px-BR_Hills_Karnataka.jpg', mapsQuery: 'Biligiri Rangana Hills, Chamarajanagar' },
  { id: 'cauvery-nisargadhama', name: 'Cauvery Nisargadhama, Kushalnagar', districtSlug: 'chamarajanagar', locality: 'Kushalnagar', category: 'Nature & Wildlife', shortDescription: 'An island nature camp on the Cauvery with bamboo cottages, elephant camps and forest walks — a refreshing eco-retreat.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Cauvery_Nisargadhama.jpg/800px-Cauvery_Nisargadhama.jpg', mapsQuery: 'Cauvery Nisargadhama, Kushalnagar' },

  // ── CHIKKABALLAPURA ────────────────────────
  { id: 'nandi-hills', name: 'Nandi Hills', districtSlug: 'chikkaballapura', locality: 'Nandi Hills', category: 'Hill Station', shortDescription: 'A granite fortress-hill at 1,478 m with sunrise views that draw hundreds of cyclists and travellers from Bengaluru every weekend.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Nandi_Hills_sunrise.jpg/800px-Nandi_Hills_sunrise.jpg', mapsQuery: 'Nandi Hills, Chikkaballapura' },
  { id: 'lepakshi', name: 'Lepakshi (Veerabhadra Temple)', districtSlug: 'chikkaballapura', locality: 'Lepakshi (AP border)', category: 'Temple', shortDescription: 'A 16th-century Vijayanagara temple with awe-inspiring murals, the hanging pillar and the world\'s largest monolithic Nandi bull.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Veerabhadra_Temple_Lepakshi.jpg/800px-Veerabhadra_Temple_Lepakshi.jpg', mapsQuery: 'Lepakshi Veerabhadra Temple' },
  { id: 'antargange', name: 'Antargange Cave Trek', districtSlug: 'chikkaballapura', locality: 'Kolar', category: 'Trek', shortDescription: 'A unique night trek through volcanic boulder caves with an underground spring inside the rock — an adventure close to Bengaluru.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Antargange_boulders.jpg/800px-Antargange_boulders.jpg', mapsQuery: 'Antargange, Kolar, Karnataka' },

  // ── CHIKKAMAGALURU ─────────────────────────
  { id: 'mullayanagiri', name: 'Mullayanagiri Peak', districtSlug: 'chikkamagaluru', locality: 'Chikkamagaluru', category: 'Trek', shortDescription: 'The highest point in Karnataka at 1,930 m, offering panoramic views of coffee estates, Baba Budangiri range and the Deccan horizon.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Mullayanagiri_peak.jpg/800px-Mullayanagiri_peak.jpg', mapsQuery: 'Mullayanagiri Peak, Chikkamagaluru' },
  { id: 'bhadra-reservoir', name: 'Bhadra Wildlife Sanctuary', districtSlug: 'chikkamagaluru', locality: 'Muthodi', category: 'Nature & Wildlife', shortDescription: 'A tiger reserve and wildlife sanctuary with elephant safaris, bird-rich reservoir shores and dense shola forests.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bhadra_Wildlife_Sanctuary.jpg/800px-Bhadra_Wildlife_Sanctuary.jpg', mapsQuery: 'Bhadra Wildlife Sanctuary, Chikkamagaluru' },
  { id: 'hebbe-falls', name: 'Hebbe Falls', districtSlug: 'chikkamagaluru', locality: 'Mudigere', category: 'Waterfall', shortDescription: 'A remote twin-tiered waterfall hidden inside a coffee estate, reachable only by jeep or a trail through jungle and spice farms.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hebbe_Falls.jpg/800px-Hebbe_Falls.jpg', mapsQuery: 'Hebbe Falls, Chikkamagaluru' },
  { id: 'baba-budangiri', name: 'Baba Budangiri Range', districtSlug: 'chikkamagaluru', locality: 'Baba Budangiri', category: 'Trek', shortDescription: 'Sacred hills where the Sufi saint Baba Budan is said to have introduced coffee to India — revered by both Hindus and Muslims.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Baba_Budangiri.jpg/800px-Baba_Budangiri.jpg', mapsQuery: 'Baba Budangiri, Chikkamagaluru' },
  { id: 'kemmangundi', name: 'Kemmangundi Hill Station', districtSlug: 'chikkamagaluru', locality: 'Kemmangundi', category: 'Hill Station', shortDescription: 'A quiet hill station at 1,434 m with lush gardens, Hebbe and Kalhatti waterfalls, misty trails and Raj Bhavan.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kemmangundi_Hills.jpg/800px-Kemmangundi_Hills.jpg', mapsQuery: 'Kemmangundi, Chikkamagaluru' },
  { id: 'horsley-hills', name: 'Kudremukh National Park', districtSlug: 'chikkamagaluru', locality: 'Kudremukh', category: 'Nature & Wildlife', shortDescription: 'A biodiversity hotspot and UNESCO-proposed site with shola forests, the horse-face peak and the source of the Bhadra river.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kudremukh_peak.jpg/800px-Kudremukh_peak.jpg', mapsQuery: 'Kudremukh National Park, Chikkamagaluru' },

  // ── CHITRADURGA ────────────────────────────
  { id: 'chitradurga-fort', name: 'Chitradurga Fort', districtSlug: 'chitradurga', locality: 'Chitradurga', category: 'Fort', shortDescription: 'A seven-walled polygonal fort built over rocky hills — one of south India\'s most architecturally complex and visually dramatic forts.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Chitradurga_Fort.jpg/800px-Chitradurga_Fort.jpg', mapsQuery: 'Chitradurga Fort, Chitradurga' },
  { id: 'vanivilas', name: 'Vani Vilas Sagar Dam', districtSlug: 'chitradurga', locality: 'Hiriyur', category: 'Nature & Wildlife', shortDescription: 'One of Karnataka\'s oldest dams on the Vedavathi river, a scenic reservoir with rare teal, pelicans and migratory birds.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Vani_Vilas_Sagar_Dam.jpg/800px-Vani_Vilas_Sagar_Dam.jpg', mapsQuery: 'Vani Vilas Sagar Dam, Hiriyur, Chitradurga' },
  { id: 'chandravalli-caves', name: 'Chandravalli Archaeological Site', districtSlug: 'chitradurga', locality: 'Chandravalli', category: 'Historical', shortDescription: 'An ancient site with cave paintings and excavated artefacts dating to the Satavahana and Kadamba periods, rarely visited.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Chandravalli_site.jpg/800px-Chandravalli_site.jpg', mapsQuery: 'Chandravalli, Chitradurga, Karnataka' },

  // ── DAKSHINA KANNADA ───────────────────────
  { id: 'mangaluru-beach', name: 'Tannirbhavi Beach', districtSlug: 'dakshina-kannada', locality: 'Mangaluru', category: 'Beach', shortDescription: 'A quiet black-sand beach at the mouth of the Netravathi river, accessible only by coracle — a local secret of Mangaluru.', popularity: 'regional', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Mangalore_beach.jpg/800px-Mangalore_beach.jpg', mapsQuery: 'Tannirbhavi Beach, Mangaluru' },
  { id: 'kadri-temple', name: 'Kadri Manjunatha Temple', districtSlug: 'dakshina-kannada', locality: 'Mangaluru', category: 'Temple', shortDescription: 'A 10th-century pond-side temple with rare Lokeshwara bronze statues — one of the oldest active temples on the Konkan coast.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kadri_Temple_Mangaluru.jpg/800px-Kadri_Temple_Mangaluru.jpg', mapsQuery: 'Kadri Manjunatha Temple, Mangaluru' },
  { id: 'sultan-battery', name: 'Sultan\'s Battery', districtSlug: 'dakshina-kannada', locality: 'Bekal road', category: 'Historical', shortDescription: 'An 18th-century Tipu Sultan watchtower overlooking the sea, one of his coastal defence installations.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sultans_Battery.jpg/800px-Sultans_Battery.jpg', mapsQuery: 'Sultan Battery, Mangaluru, Karnataka' },
  { id: 'ullal', name: 'Ullal Beach', districtSlug: 'dakshina-kannada', locality: 'Ullal', category: 'Beach', shortDescription: 'A pristine 6 km beach near Mangaluru, historically associated with Queen Abbakka who resisted the Portuguese — serene and scenic.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Ullal_Beach.jpg/800px-Ullal_Beach.jpg', mapsQuery: 'Ullal Beach, Mangaluru' },
  { id: 'pilikula-nisargadhama', name: 'Pilikula Nisargadhama', districtSlug: 'dakshina-kannada', locality: 'Mangaluru', category: 'Park & Garden', shortDescription: 'An eco-park with a heritage village, water sports, herbal garden, boating lake and cultural centre showcasing Tulu traditions.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Pilikula_Nisargadhama.jpg/800px-Pilikula_Nisargadhama.jpg', mapsQuery: 'Pilikula Nisargadhama, Mangaluru' },

  // ── DAVANAGERE ─────────────────────────────
  { id: 'harihar-temple', name: 'Harihareshwara Temple, Harihar', districtSlug: 'davanagere', locality: 'Harihar', category: 'Temple', shortDescription: 'A magnificent 13th-century Hoysala-Chalukya temple dedicated to a combined form of Vishnu and Shiva, with intricate star-shaped base.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Harihareshwara_temple_Harihar.jpg/800px-Harihareshwara_temple_Harihar.jpg', mapsQuery: 'Harihareshwara Temple, Harihar, Davanagere' },
  { id: 'kondajji-basavanna', name: 'Kondajji Basavanna', districtSlug: 'davanagere', locality: 'Kondajji', category: 'Temple', shortDescription: 'A hilltop temple with a large Nandi bull statue and scenic views over the plains of central Karnataka — a quiet pilgrimage.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kondajji_Basavanna.jpg/800px-Kondajji_Basavanna.jpg', mapsQuery: 'Kondajji Basavanna, Davanagere' },
  { id: 'vanivilas-davangere', name: 'Davanagere Benne Dosa Lane', districtSlug: 'davanagere', locality: 'Davanagere', category: 'Cultural', shortDescription: 'The hometown of the iconic ghee-soaked Benne Dosa — a culinary pilgrimage for south Indians that is unique to this city.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Benne_Dosa.jpg/800px-Benne_Dosa.jpg', mapsQuery: 'Benne Dosa, Davanagere, Karnataka' },

  // ── DHARWAD ────────────────────────────────
  { id: 'unkal-lake', name: 'Unkal Lake', districtSlug: 'dharwad', locality: 'Hubli', category: 'Lake', shortDescription: 'A large urban lake popular for boating and morning walks, surrounded by gardens and home to migratory birds in winter.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Unkal_Lake_Hubli.jpg/800px-Unkal_Lake_Hubli.jpg', mapsQuery: 'Unkal Lake, Hubli, Karnataka' },
  { id: 'karnatak-university', name: 'Karnatak University Botanical Garden', districtSlug: 'dharwad', locality: 'Dharwad', category: 'Park & Garden', shortDescription: 'An extensive campus garden with rare plant species and a serene lake walk — one of south India\'s finest campus green spaces.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Karnatak_University.jpg/800px-Karnatak_University.jpg', mapsQuery: 'Karnatak University, Dharwad' },
  { id: 'banashankari-temple-dharwad', name: 'Chandramouleshwara Temple, Unkal', districtSlug: 'dharwad', locality: 'Hubli', category: 'Temple', shortDescription: 'An ancient riverside Shiva temple near Unkal Lake dating to the 7th century with a beautiful riverside setting.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Chandramouleshwara_Hubli.jpg/800px-Chandramouleshwara_Hubli.jpg', mapsQuery: 'Chandramouleshwara Temple, Hubli' },

  // ── GADAG ──────────────────────────────────
  { id: 'trikuteshwara-temple', name: 'Trikuteshwara Temple, Gadag', districtSlug: 'gadag', locality: 'Gadag', category: 'Temple', shortDescription: 'A stunning 11th-century Western Chalukya temple complex with intricate carved pillars, the best of the Gadag style.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Trikuteshwara_temple_Gadag.jpg/800px-Trikuteshwara_temple_Gadag.jpg', mapsQuery: 'Trikuteshwara Temple, Gadag, Karnataka' },
  { id: 'lakkundi', name: 'Lakkundi Temple Cluster', districtSlug: 'gadag', locality: 'Lakkundi', category: 'Heritage', shortDescription: 'A 12th-century village with 50+ Jain and Brahmanical temples, finely carved step-wells and decorative soapstone shrines.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Lakkundi_temples.jpg/800px-Lakkundi_temples.jpg', mapsQuery: 'Lakkundi Temples, Gadag, Karnataka' },
  { id: 'kappatgudda', name: 'Kappatgudda Wildlife Sanctuary', districtSlug: 'gadag', locality: 'Gadag', category: 'Nature & Wildlife', shortDescription: 'A dry deciduous forest sanctuary with sloth bears, leopards and medicinal plants, surrounding a historic stepped hill.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kappatgudda_forest.jpg/800px-Kappatgudda_forest.jpg', mapsQuery: 'Kappatgudda Wildlife Sanctuary, Gadag' },

  // ── HASSAN ─────────────────────────────────
  { id: 'belur', name: 'Belur Chennakeshava Temple', districtSlug: 'hassan', locality: 'Belur', category: 'Temple', shortDescription: 'A 12th-century Hoysala masterpiece with 100+ years in construction, its exterior covered in thousands of sculptures — a living poem in stone.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Belur_Chennakeshava_temple.jpg/800px-Belur_Chennakeshava_temple.jpg', mapsQuery: 'Belur Chennakeshava Temple, Hassan' },
  { id: 'halebidu', name: 'Halebidu Hoysaleshwara Temple', districtSlug: 'hassan', locality: 'Halebidu', category: 'Temple', shortDescription: 'The capital of the Hoysala Empire, Halebidu\'s twin-shrined temple has the most elaborate sculptural programme of any Indian temple.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hoysaleswara_Temple_Halebidu.jpg/800px-Hoysaleswara_Temple_Halebidu.jpg', mapsQuery: 'Halebidu Hoysaleshwara Temple, Hassan' },
  { id: 'shravanabelagola-hassan', name: 'Hemavathi Backwaters', districtSlug: 'hassan', locality: 'Hemavathi', category: 'Nature & Wildlife', shortDescription: 'A large reservoir surrounded by hills and rural coffee-belt landscape, great for birding, kayaking and quiet riverside camping.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hemavathi_Reservoir.jpg/800px-Hemavathi_Reservoir.jpg', mapsQuery: 'Hemavathi Reservoir, Hassan, Karnataka' },

  // ── HAVERI ─────────────────────────────────
  { id: 'savanur-fort', name: 'Savanur Fort & Palace', districtSlug: 'haveri', locality: 'Savanur', category: 'Historical', shortDescription: 'The palace and fort of the Nawabs of Savanur, with colonial-era architecture and an interesting local history museum.', popularity: 'lesser-known', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Savanur_Fort_Haveri.jpg/800px-Savanur_Fort_Haveri.jpg', mapsQuery: 'Savanur Fort, Haveri, Karnataka' },
  { id: 'bankapur-deer', name: 'Bankapur Deer Park', districtSlug: 'haveri', locality: 'Bankapur', category: 'Nature & Wildlife', shortDescription: 'A compact deer park and peacock sanctuary near historic Bankapur fort, a little-visited local gem.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bankapur_Deer_Park.jpg/800px-Bankapur_Deer_Park.jpg', mapsQuery: 'Bankapur Deer Park, Haveri, Karnataka' },

  // ── KALABURAGI ─────────────────────────────
  { id: 'gulbarga-fort', name: 'Gulbarga Fort', districtSlug: 'kalaburagi', locality: 'Kalaburagi', category: 'Fort', shortDescription: 'The mighty seat of the Bahmani Sultanate with India\'s only domed Jama Masjid modelled on the mosque in Cordoba, Spain.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Gulbarga_Fort.jpg/800px-Gulbarga_Fort.jpg', mapsQuery: 'Gulbarga Fort, Kalaburagi, Karnataka' },
  { id: 'khwaja-dargah', name: 'Dargah of Khwaja Banda Nawaz', districtSlug: 'kalaburagi', locality: 'Kalaburagi', category: 'Cultural', shortDescription: 'The dargah of a revered Sufi saint drawing lakhs of devotees from all faiths, with remarkable 15th-century Bahmani calligraphy and tilework.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Banda_Nawaz_Dargah.jpg/800px-Banda_Nawaz_Dargah.jpg', mapsQuery: 'Banda Nawaz Dargah, Kalaburagi' },
  { id: 'sharana-basaveshwara-kalaburagi', name: 'Sharana Basaveshwara Temple', districtSlug: 'kalaburagi', locality: 'Kalaburagi', category: 'Temple', shortDescription: 'A large 12th-century Lingayat shrine dedicated to the saint-philosopher Basavanna who founded the Veerashaiva movement.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sharana_Basaveshwara.jpg/800px-Sharana_Basaveshwara.jpg', mapsQuery: 'Sharana Basaveshwara Temple, Kalaburagi' },

  // ── KODAGU ─────────────────────────────────
  { id: 'abbey-falls', name: 'Abbey Falls', districtSlug: 'kodagu', locality: 'Madikeri', category: 'Waterfall', shortDescription: 'A beautiful 70-foot waterfall amid coffee and spice plantations on the outskirts of Madikeri, accessible by a hanging footbridge.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Abbey_Falls_Coorg.jpg/800px-Abbey_Falls_Coorg.jpg', mapsQuery: 'Abbey Falls, Madikeri, Kodagu' },
  { id: 'talacauvery', name: 'Talacauvery', districtSlug: 'kodagu', locality: 'Bhagamandala', category: 'Temple', shortDescription: 'The sacred source of the Cauvery river at Brahmagiri hill — a pilgrimage site where the spring magically appears on Tula Sankramana day.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Talacauvery_Temple.jpg/800px-Talacauvery_Temple.jpg', mapsQuery: 'Talacauvery, Kodagu, Karnataka' },
  { id: 'nagarhole-kodagu', name: 'Nagarhole Safari (Kodagu side)', districtSlug: 'kodagu', locality: 'Virarajpet', category: 'Nature & Wildlife', shortDescription: 'Enter Nagarhole National Park through the Kodagu entry points for less crowded safaris — high chances of elephant and big cat sightings.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Nagarhole_elephants.jpg/800px-Nagarhole_elephants.jpg', mapsQuery: 'Nagarhole Safari, Virarajpet, Kodagu' },
  { id: 'coorg-coffee', name: 'Coorg Coffee Plantation Trail', districtSlug: 'kodagu', locality: 'Chettalli area', category: 'Cultural', shortDescription: 'Stay-and-tour of an authentic working coffee estate — learn the full bean-to-cup journey while walking through aromatic shade trees.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Coorg_coffee_estate.jpg/800px-Coorg_coffee_estate.jpg', mapsQuery: 'Coffee Plantation, Kodagu, Karnataka' },
  { id: 'brahmagiri-trek', name: 'Brahmagiri Peak Trek', districtSlug: 'kodagu', locality: 'Iruppu', category: 'Trek', shortDescription: 'A challenging 6 km forest trek to a 1,608 m peak on the Karnataka-Kerala border, through shola grasslands rich in Nilgiri tahr.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Brahmagiri_peak.jpg/800px-Brahmagiri_peak.jpg', mapsQuery: 'Brahmagiri Trek, Iruppu, Kodagu' },

  // ── KOLAR ──────────────────────────────────
  { id: 'kgf', name: 'Kolar Gold Fields', districtSlug: 'kolar', locality: 'Kolar', category: 'Historical', shortDescription: 'The historic deep-gold mining town — the deepest mines in the world at their peak — now an industrial heritage site drawing film fans and historians.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Kolar_Gold_Fields.jpg/800px-Kolar_Gold_Fields.jpg', mapsQuery: 'Kolar Gold Fields, KGF, Kolar, Karnataka' },
  { id: 'antargange-kolar', name: 'Antargange Rock & Cave Temple', districtSlug: 'kolar', locality: 'Kolar', category: 'Trek', shortDescription: 'Volcanic boulder hill with cave passages leading to a natural spring inside the rock — a popular night-trek destination.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Antargange_boulders.jpg/800px-Antargange_boulders.jpg', mapsQuery: 'Antargange Rock Temple, Kolar, Karnataka' },
  { id: 'kolaramma-temple', name: 'Kolaramma Temple', districtSlug: 'kolar', locality: 'Kolar', category: 'Temple', shortDescription: 'A powerful 10th-century Chola-era temple dedicated to the district deity Kolaramma, with an annual car festival.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kolaramma_Temple.jpg/800px-Kolaramma_Temple.jpg', mapsQuery: 'Kolaramma Temple, Kolar, Karnataka' },

  // ── KOPPAL ─────────────────────────────────
  { id: 'gavisiddeswara', name: 'Gavisiddeswara Cave Temple', districtSlug: 'koppal', locality: 'Gavimutt', category: 'Cave', shortDescription: 'An atmospheric cave monastery where sunrise shines through a natural cave window to light the Shivalinga — a must-visit at dawn.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Gavisiddeswara_temple_Koppal.jpg/800px-Gavisiddeswara_temple_Koppal.jpg', mapsQuery: 'Gavisiddeswara Cave Temple, Koppal' },
  { id: 'tungabhadra-dam', name: 'Tungabhadra Dam', districtSlug: 'koppal', locality: 'Hospete', category: 'Nature & Wildlife', shortDescription: 'A major dam on the Tungabhadra with a boat club, rose garden and an evening light-and-sound show, gateway to Hampi.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Tungabhadra_Dam.jpg/800px-Tungabhadra_Dam.jpg', mapsQuery: 'Tungabhadra Dam, Hospete, Koppal' },

  // ── MANDYA ─────────────────────────────────
  { id: 'shravanabelagola', name: 'Shravanabelagola — Gommateshvara', districtSlug: 'mandya', locality: 'Shravanabelagola', category: 'Heritage', shortDescription: 'The world\'s largest free-standing monolithic statue — the 58-foot Gommateshvara atop Vindhyagiri hill, a supreme Jain pilgrimage site.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Shravanabelagola_gommateshvara.jpg/800px-Shravanabelagola_gommateshvara.jpg', mapsQuery: 'Shravanabelagola, Gommateshvara, Mandya' },
  { id: 'krs-dam', name: 'Krishnaraja Sagara Dam & Brindavan Gardens', districtSlug: 'mandya', locality: 'Mysuru–Mandya border', category: 'Park & Garden', shortDescription: 'The iconic Visvesvaraya dam with the illuminated Brindavan Gardens and musical fountains — a classic Karnataka evening spectacle.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Brindavan_Gardens_KRS.jpg/800px-Brindavan_Gardens_KRS.jpg', mapsQuery: 'KRS Dam, Brindavan Gardens, Mandya' },
  { id: 'melukote', name: 'Melukote Cheluvanarayana Temple', districtSlug: 'mandya', locality: 'Melukote', category: 'Temple', shortDescription: 'A hilltop Vaishnava shrine of profound antiquity that Ramanuja himself revived in the 12th century — quiet, mystical and scenic.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Melkote_Temple.jpg/800px-Melkote_Temple.jpg', mapsQuery: 'Melukote Temple, Mandya' },

  // ── MYSURU ─────────────────────────────────
  { id: 'mysuru-palace', name: 'Mysore Palace', districtSlug: 'mysuru', locality: 'Mysuru', category: 'Heritage', shortDescription: 'The opulent Indo-Saracenic palace of the Wadiyar dynasty — one of India\'s most visited monuments, stunning when lit by 100,000 bulbs.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Mysore_palace_illuminated.jpg/800px-Mysore_palace_illuminated.jpg', mapsQuery: 'Mysore Palace, Mysuru' },
  { id: 'chamundi-hills', name: 'Chamundi Hills & Temple', districtSlug: 'mysuru', locality: 'Mysuru', category: 'Temple', shortDescription: 'A 1,065-metre hill overlooking Mysuru with the ancient Chamundeshwari temple and the monolithic Nandi bull on the stone-stepped path.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Chamundeshwari_Temple_Mysore.jpg/800px-Chamundeshwari_Temple_Mysore.jpg', mapsQuery: 'Chamundi Hills, Mysuru' },
  { id: 'bandipur', name: 'Bandipur National Park', districtSlug: 'mysuru', locality: 'Bandipur', category: 'Nature & Wildlife', shortDescription: 'Part of India\'s largest protected area, Bandipur is rich in tigers, elephants, leopards and diverse birdlife in teak and sandalwood forests.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bandipur_National_Park.jpg/800px-Bandipur_National_Park.jpg', mapsQuery: 'Bandipur National Park, Mysuru' },
  { id: 'somnathpura', name: 'Somnathpura Keshava Temple', districtSlug: 'mysuru', locality: 'Somanathapura', category: 'Temple', shortDescription: 'The best-preserved Hoysala trikuta shrine from 1268 AD — perfectly proportioned with star-shaped base and exquisitely carved friezes.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kesava_Temple_Somanathapura.jpg/800px-Kesava_Temple_Somanathapura.jpg', mapsQuery: 'Somanathapura Keshava Temple, Mysuru' },
  { id: 'talakad', name: 'Talakad Sand Dunes & Temples', districtSlug: 'mysuru', locality: 'Talakad', category: 'Historical', shortDescription: 'An ancient city buried under desert-like sand dunes on the Cauvery bank, with five buried lingam temples including Vaidyeshwara.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Talakad_Sand_Dunes.jpg/800px-Talakad_Sand_Dunes.jpg', mapsQuery: 'Talakad, Mysuru, Karnataka' },
  { id: 'karanji-lake', name: 'Karanji Lake Nature Park', districtSlug: 'mysuru', locality: 'Mysuru', category: 'Nature & Wildlife', shortDescription: 'Mysuru\'s birding haven with 150+ species, a butterfly park and Asia\'s largest walk-in bird aviary inside the city limits.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Karanji_Lake_Mysore.jpg/800px-Karanji_Lake_Mysore.jpg', mapsQuery: 'Karanji Lake, Mysuru' },

  // ── RAICHUR ────────────────────────────────
  { id: 'raichur-fort', name: 'Raichur Fort', districtSlug: 'raichur', locality: 'Raichur', category: 'Fort', shortDescription: 'A medieval basalt fort that changed hands many times between the Vijayanagara and Bahmani kingdoms — with remarkable inscriptions and gates.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Raichur_Fort.jpg/800px-Raichur_Fort.jpg', mapsQuery: 'Raichur Fort, Raichur, Karnataka' },
  { id: 'mud-fort-jaladurga', name: 'Jaladurga Fort, Sindhanur', districtSlug: 'raichur', locality: 'Sindhanur', category: 'Fort', shortDescription: 'A remote water-moated fort surrounded by the Krishna river backwaters — rarely visited, offering a raw historical experience.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Jaladurga_Fort.jpg/800px-Jaladurga_Fort.jpg', mapsQuery: 'Jaladurga Fort, Sindhanur, Raichur' },

  // ── RAMANAGARA ─────────────────────────────
  { id: 'ramanagara-hills', name: 'Ramanagara Rocky Hills', districtSlug: 'ramanagara', locality: 'Ramanagara', category: 'Adventure', shortDescription: 'The dramatic rocky granite outcrops where Sholay was filmed — today a premier rock-climbing destination with certified guides.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Ramanagara_rocky_hills.jpg/800px-Ramanagara_rocky_hills.jpg', mapsQuery: 'Ramanagara Rocky Hills, Karnataka' },
  { id: 'silk-farm', name: 'Central Silk Board & Rearing Centres', districtSlug: 'ramanagara', locality: 'Ramanagara', category: 'Cultural', shortDescription: 'The world\'s largest cocoon market and silk-rearing demonstration centre — a unique experience to see how Mysore silk is born.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Silk_cocoon_market_Ramanagara.jpg/800px-Silk_cocoon_market_Ramanagara.jpg', mapsQuery: 'Cocoon Market, Ramanagara, Karnataka' },
  { id: 'bilikal-rangaswamy', name: 'Bilikal Rangaswamy Betta', districtSlug: 'ramanagara', locality: 'Bilikal', category: 'Trek', shortDescription: 'A hidden flat-top hill with a small temple, offering panoramic views of the Mysuru–Bengaluru highway corridor — a quiet trekker\'s gem.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bilikal_Rangaswamy.jpg/800px-Bilikal_Rangaswamy.jpg', mapsQuery: 'Bilikal Rangaswamy Betta, Ramanagara' },

  // ── SHIVAMOGGA ─────────────────────────────
  { id: 'jog-falls', name: 'Jog Falls', districtSlug: 'shivamogga', locality: 'Sagara', category: 'Waterfall', shortDescription: 'India\'s highest untiered waterfall (253 m) — the Sharavathi river crashes in four distinct streams, best seen after July rains.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Jog_Falls_during_Monsoon.jpg/800px-Jog_Falls_during_Monsoon.jpg', mapsQuery: 'Jog Falls, Shivamogga, Karnataka' },
  { id: 'sharavathi-valley', name: 'Sharavathi Valley Wildlife Sanctuary', districtSlug: 'shivamogga', locality: 'Honnavar region', category: 'Nature & Wildlife', shortDescription: 'A remote forest sanctuary along the backwaters of Linganamakki reservoir with lions-tailed macaques and endemic Malabar fauna.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sharavathi_Valley.jpg/800px-Sharavathi_Valley.jpg', mapsQuery: 'Sharavathi Valley Wildlife Sanctuary, Shivamogga' },
  { id: 'keladi-temple', name: 'Keladi Rameshwara Temple & Museum', districtSlug: 'shivamogga', locality: 'Keladi', category: 'Museum', shortDescription: 'The small but historically significant former capital of the Keladi Nayakas, with a 16th-century temple and palace artefacts.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Keladi_Temple.jpg/800px-Keladi_Temple.jpg', mapsQuery: 'Keladi Temple, Shivamogga' },
  { id: 'kodachadri', name: 'Kodachadri Peak Trek', districtSlug: 'shivamogga', locality: 'Nagar', category: 'Trek', shortDescription: 'A spectacular 1,343 m peak at the edge of the Western Ghats with a small Mookambika temple — a full-day trek through dense forest.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kodachadri_peak.jpg/800px-Kodachadri_peak.jpg', mapsQuery: 'Kodachadri Peak, Shivamogga' },

  // ── TUMAKURU ───────────────────────────────
  { id: 'devarayanadurga', name: 'Devarayanadurga Hill', districtSlug: 'tumakuru', locality: 'Tumakuru', category: 'Trek', shortDescription: 'A forested hill with two ancient temples, a natural pool and peaceful trails — a quick yet rewarding getaway from the highway.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Devarayanadurga.jpg/800px-Devarayanadurga.jpg', mapsQuery: 'Devarayanadurga, Tumakuru' },
  { id: 'siddaganga-math', name: 'Siddaganga Math', districtSlug: 'tumakuru', locality: 'Tumakuru', category: 'Cultural', shortDescription: 'The headquarters of an influential Lingayat monastery that runs free food and education for thousands of students — remarkable social institution.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Siddaganga_Math_Tumkur.jpg/800px-Siddaganga_Math_Tumkur.jpg', mapsQuery: 'Siddaganga Math, Tumakuru' },
  { id: 'madhugiri', name: 'Madhugiri Fort', districtSlug: 'tumakuru', locality: 'Madhugiri', category: 'Fort', shortDescription: 'The second-largest monolithic rock in Asia with a medieval fort on top — a challenging climb rewarded by extraordinary views.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Madhugiri_Fort.jpg/800px-Madhugiri_Fort.jpg', mapsQuery: 'Madhugiri Fort, Tumakuru' },

  // ── UDUPI ──────────────────────────────────
  { id: 'udupi-krishna', name: 'Sri Krishna Temple, Udupi', districtSlug: 'udupi', locality: 'Udupi', category: 'Temple', shortDescription: 'The globally renowned 13th-century temple established by Madhvacharya, believed to serve meals to 10,000+ pilgrims daily.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Udupi_Krishna_Temple.jpg/800px-Udupi_Krishna_Temple.jpg', mapsQuery: 'Sri Krishna Temple, Udupi, Karnataka' },
  { id: 'malpe-beach', name: 'Malpe Beach & St Mary\'s Islands', districtSlug: 'udupi', locality: 'Malpe', category: 'Beach', shortDescription: 'A beautiful beach town with ferry access to St Mary\'s Islands — the hexagonal basalt columns are a rare geological wonder.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Malpe_Beach_Udupi.jpg/800px-Malpe_Beach_Udupi.jpg', mapsQuery: 'Malpe Beach, Udupi, Karnataka' },
  { id: 'kaup-lighthouse', name: 'Kaup Beach & Lighthouse', districtSlug: 'udupi', locality: 'Kaup', category: 'Beach', shortDescription: 'A quiet beach with a 19th-century British lighthouse offering panoramic views of the coastline — a local favourite.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Kaup_Lighthouse.jpg/800px-Kaup_Lighthouse.jpg', mapsQuery: 'Kaup Lighthouse, Udupi, Karnataka' },
  { id: 'kollur-mookambika', name: 'Mookambika Temple, Kollur', districtSlug: 'udupi', locality: 'Kollur', category: 'Temple', shortDescription: 'One of the most sacred Shakti temples of South India, nestled in the Western Ghats with a backdrop of forest and hills.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Mookambika_Temple_Kollur.jpg/800px-Mookambika_Temple_Kollur.jpg', mapsQuery: 'Mookambika Temple, Kollur, Udupi' },

  // ── UTTARA KANNADA ─────────────────────────
  { id: 'gokarna', name: 'Gokarna Om Beach & Town', districtSlug: 'uttara-kannada', locality: 'Gokarna', category: 'Beach', shortDescription: 'A sacred Shaiva town with half-moon Om Beach, a 1,500-year-old Mahabaleshwara temple and a laid-back traveller vibe.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Gokarna_Om_Beach.jpg/800px-Gokarna_Om_Beach.jpg', mapsQuery: 'Gokarna Om Beach, Uttara Kannada' },
  { id: 'dandeli', name: 'Dandeli Wildlife Sanctuary', districtSlug: 'uttara-kannada', locality: 'Dandeli', category: 'Adventure', shortDescription: 'Karnataka\'s adventure capital — white-water rafting on the Kali river, kayaking, forest safaris and tigres in one green package.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Dandeli_Rafting.jpg/800px-Dandeli_Rafting.jpg', mapsQuery: 'Dandeli Wildlife Sanctuary, Uttara Kannada' },
  { id: 'karwar', name: 'Karwar Beach & Rabindranath Tagore Beach', districtSlug: 'uttara-kannada', locality: 'Karwar', category: 'Beach', shortDescription: 'A naval base town with pristine beaches and the Tagore beach named after the poet who was inspired by its scenery in 1882.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Karwar_Beach.jpg/800px-Karwar_Beach.jpg', mapsQuery: 'Karwar Beach, Uttara Kannada' },
  { id: 'yana-caves', name: 'Yana Rock Formations', districtSlug: 'uttara-kannada', locality: 'Yana', category: 'Nature & Wildlife', shortDescription: 'Surreal jet-black crystalline limestone rock peaks rising from dense forest — Bhairaveshwara Shikhara is 90 m tall, an ethereal sight.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Yana_rock_formations.jpg/800px-Yana_rock_formations.jpg', mapsQuery: 'Yana Rock Formations, Uttara Kannada' },
  { id: 'vibhuti-falls', name: 'Vibhuti Falls, Sirsi', districtSlug: 'uttara-kannada', locality: 'Sirsi', category: 'Waterfall', shortDescription: 'A hidden forest waterfall near Sirsi, 50 m tall, accessible via a short trek through the bio-diverse Sahyadri forests.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Vibhuti_Falls.jpg/800px-Vibhuti_Falls.jpg', mapsQuery: 'Vibhuti Falls, Sirsi, Uttara Kannada' },

  // ── VIJAYAPURA ─────────────────────────────
  { id: 'gol-gumbaz', name: 'Gol Gumbaz', districtSlug: 'vijayapura', locality: 'Vijayapura', category: 'Historical', shortDescription: 'The mausoleum of Mohammed Adil Shah has one of the world\'s largest domes (44 m diameter) with the famous whispering gallery.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Gol_Gumbaz_Bijapur.jpg/800px-Gol_Gumbaz_Bijapur.jpg', mapsQuery: 'Gol Gumbaz, Vijayapura, Karnataka' },
  { id: 'ibrahim-rauza', name: 'Ibrahim Rauza', districtSlug: 'vijayapura', locality: 'Vijayapura', category: 'Historical', shortDescription: 'An exquisite twin-tomb complex often called the "Taj Mahal of the Deccan" — the mausoleum of Ibrahim Adil Shah II and his queen.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Ibrahim_Rauza_Bijapur.jpg/800px-Ibrahim_Rauza_Bijapur.jpg', mapsQuery: 'Ibrahim Rauza, Vijayapura' },
  { id: 'malik-e-maidan', name: 'Malik-e-Maidan Cannon', districtSlug: 'vijayapura', locality: 'Vijayapura', category: 'Historical', shortDescription: 'The largest mediaeval cannon in the world — a 55-tonne bronze giant cast in 1549 and placed on a fortified bastion.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Malik_e_Maidan.jpg/800px-Malik_e_Maidan.jpg', mapsQuery: 'Malik-e-Maidan Cannon, Vijayapura' },
  { id: 'almatti-bijapur', name: 'Basavana Bagewadi & Sangameshwar', districtSlug: 'vijayapura', locality: 'Basavana Bagewadi', category: 'Temple', shortDescription: 'Birthplace of saint-philosopher Basavanna, with a historic temple at the confluence of the Bhima and Ghattaprabha rivers.', popularity: 'lesser-known', isHiddenGem: true, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Basavana_Bagewadi.jpg/800px-Basavana_Bagewadi.jpg', mapsQuery: 'Basavana Bagewadi, Vijayapura' },

  // ── YADGIR ─────────────────────────────────
  { id: 'yadgir-fort', name: 'Yadgir Fort', districtSlug: 'yadgir', locality: 'Yadgir', category: 'Fort', shortDescription: 'An ancient fort with circular bastions overlooking the town, with inscriptions from the Bahmani and Bidar Shahi periods.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Yadgir_Fort.jpg/800px-Yadgir_Fort.jpg', mapsQuery: 'Yadgir Fort, Yadgir, Karnataka' },
  { id: 'sharana-basaveshwara-yadgir', name: 'Sharana Basaveshwara, Gulbarga', districtSlug: 'yadgir', locality: 'Wadi', category: 'Temple', shortDescription: 'A large Lingayat shrine near the Krishna-Bhima confluence drawing pilgrims from across north Karnataka.', popularity: 'lesser-known', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sharana_Basaveshwara.jpg/800px-Sharana_Basaveshwara.jpg', mapsQuery: 'Sharana Basaveshwara Yadgir, Karnataka' },

  // ── VIJAYANAGARA ───────────────────────────
  { id: 'hampi-virupaksha', name: 'Virupaksha Temple, Hampi', districtSlug: 'vijayanagara', locality: 'Hampi', category: 'Temple', shortDescription: 'The living heart of Hampi — a 7th-century temple still in worship, dominated by a 50-metre gopura visible from every corner of the ruins.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Hampi_Virupaksha_temple.jpg/800px-Hampi_Virupaksha_temple.jpg', mapsQuery: 'Virupaksha Temple, Hampi' },
  { id: 'hampi-stone-chariot', name: 'Stone Chariot, Vittala Temple Complex', districtSlug: 'vijayanagara', locality: 'Hampi', category: 'Heritage', shortDescription: 'The iconic stone chariot and the Vittala Temple\'s musical pillars are the crown jewels of the UNESCO Hampi World Heritage Site.', popularity: 'iconic', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hampi_stone_chariot.jpg/800px-Hampi_stone_chariot.jpg', mapsQuery: 'Vittala Temple Stone Chariot, Hampi' },
  { id: 'hampi-matanga', name: 'Matanga Hill Sunrise Viewpoint', districtSlug: 'vijayanagara', locality: 'Hampi', category: 'Viewpoint', shortDescription: 'The highest point in Hampi — a short climb rewarded by a 360° panorama of boulder-strewn ruins, banana plantations and the Tungabhadra.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Matanga_Hill_Hampi.jpg/800px-Matanga_Hill_Hampi.jpg', mapsQuery: 'Matanga Hill, Hampi, Vijayanagara' },
  { id: 'hampi-elephant-stables', name: 'Royal Enclosure & Elephant Stables', districtSlug: 'vijayanagara', locality: 'Hampi', category: 'Historical', shortDescription: 'The palatial zone of the Vijayanagara kings with the eleven-domed elephant stables, the queens\' bath and the Lotus Mahal.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hampi_Elephant_Stables.jpg/800px-Hampi_Elephant_Stables.jpg', mapsQuery: 'Royal Enclosure Hampi, Vijayanagara' },
  { id: 'hampi-anegundi', name: 'Anegundi Village (Kishkindha)', districtSlug: 'vijayanagara', locality: 'Anegundi', category: 'Cultural', shortDescription: 'The mythological Kishkindha from the Ramayana — a living heritage village across the Tungabhadra with ancient temples, Coracle rides and local crafts.', popularity: 'popular', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Anegundi_village.jpg/800px-Anegundi_village.jpg', mapsQuery: 'Anegundi, Hampi, Vijayanagara' },
  { id: 'hampi-hippie-island', name: 'Virupapur Gaddi (Hippie Island)', districtSlug: 'vijayanagara', locality: 'Hampi', category: 'Adventure', shortDescription: 'The mellow island across the Tungabhadra from Hampi — quieter guesthouses, cycle paths through paddy fields and boulder-scramble at sunset.', popularity: 'regional', isHiddenGem: false, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Hippie_Island_Hampi.jpg/800px-Hippie_Island_Hampi.jpg', mapsQuery: 'Virupapur Gaddi, Hampi, Vijayanagara' },
]

// Utility helpers
export const KA_CATEGORIES: KACategory[] = [
  'Historical', 'Temple', 'Fort', 'Waterfall', 'Beach', 'Hill Station',
  'Nature & Wildlife', 'Museum', 'Park & Garden', 'Trek', 'Lake',
  'Heritage', 'Cultural', 'Adventure', 'Viewpoint', 'Cave',
]

export function getDistrictAttractions(districtSlug: string): KAAttraction[] {
  return KA_ATTRACTIONS.filter((a) => a.districtSlug === districtSlug)
}

export function getAttractionCount(districtSlug: string): number {
  return getDistrictAttractions(districtSlug).length
}
