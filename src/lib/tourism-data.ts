import 'server-only'
import type { Attraction, DestinationCategory, District, Media } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'

export type TourismMedia = {
  url: string
  alt: string
  width: number
  height: number
}

export type TourismDistrict = {
  id: string
  name: string
  slug: string
  description: string
  region: string
  image: TourismMedia
}

export type TourismCategory = {
  id: string
  name: string
  slug: string
}

export type TourismAttraction = {
  id: string
  name: string
  slug: string
  district: TourismDistrict
  category: TourismCategory
  locality: string
  shortDescription: string
  description: string
  significance: string
  whyVisit: string
  hidden: boolean
  popularity: string
  address: string
  visitDuration: string
  entryFee: string
  openingHours: string
  bestTime: string
  visitorTypes: string[]
  image: TourismMedia
  sources: { label: string; url: string }[]
}

export type TourismData = {
  districts: TourismDistrict[]
  categories: TourismCategory[]
  attractions: TourismAttraction[]
}

function mediaView(value: string | Media | null | undefined): TourismMedia {
  if (!value || typeof value === 'string' || !value.url) {
    return { url: '/images/hampi.jpg', alt: 'Karnataka landscape', width: 1200, height: 800 }
  }
  return {
    url: value.url,
    alt: value.alt,
    width: value.width || 1200,
    height: value.height || 800,
  }
}

function districtView(value: District): TourismDistrict {
  return {
    id: value.id,
    name: value.name,
    slug: value.slug,
    description: value.description,
    region: value.region || 'Karnataka',
    image: mediaView(value.featuredImage),
  }
}

function categoryView(value: DestinationCategory): TourismCategory {
  return { id: value.id, name: value.name, slug: value.slug }
}

function attractionView(value: Attraction): TourismAttraction | null {
  if (typeof value.district === 'string' || typeof value.category === 'string') return null
  return {
    id: value.id,
    name: value.name,
    slug: value.slug,
    district: districtView(value.district),
    category: categoryView(value.category),
    locality: value.locality || '',
    shortDescription: value.shortDescription,
    description: value.description,
    significance: value.significance || '',
    whyVisit: value.whyVisit,
    hidden: value.isHiddenGem === true,
    popularity: value.popularity,
    address: value.address,
    visitDuration: value.visitDuration,
    entryFee: value.entryFee || 'Not verified — confirm locally',
    openingHours: value.openingHours || 'Not verified — confirm locally',
    bestTime: value.bestTime,
    visitorTypes: value.visitorTypes || [],
    image: mediaView(value.image),
    sources: value.sources.map(({ label, url }) => ({ label, url })),
  }
}

export async function getTourismData(): Promise<TourismData> {
  if (process.env.VERCEL) {
    return { districts: [], categories: [], attractions: [] }
  }
  try {
    const payload = await getPayloadClient()
    const [districts, categories, attractions] = await Promise.all([
      payload.find({ collection: 'districts', limit: 100, sort: 'name', depth: 1, overrideAccess: false }),
      payload.find({ collection: 'destination-categories', limit: 100, sort: 'name', overrideAccess: false }),
      payload.find({ collection: 'attractions', limit: 500, sort: 'name', depth: 2, overrideAccess: false }),
    ])
    return {
      districts: districts.docs.map(districtView),
      categories: categories.docs.map(categoryView),
      attractions: attractions.docs.map(attractionView).filter((item): item is TourismAttraction => item !== null),
    }
  } catch {
    return { districts: [], categories: [], attractions: [] }
  }
}
