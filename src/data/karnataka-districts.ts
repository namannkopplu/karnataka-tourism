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
import { NORTH_ATTRACTIONS } from './karnataka-attractions-north'
import { SOUTH_ATTRACTIONS } from './karnataka-attractions-south'

export const KA_ATTRACTIONS: KAAttraction[] = [...NORTH_ATTRACTIONS, ...SOUTH_ATTRACTIONS]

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

