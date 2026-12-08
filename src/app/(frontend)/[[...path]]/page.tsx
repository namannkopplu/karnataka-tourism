import Portal from '@/components/Portal'
import { KA_DISTRICTS } from '@/data/karnataka-districts'
import { getTourismData } from '@/lib/tourism-data'
import { Suspense } from 'react'

export const dynamicParams = false

export async function generateStaticParams() {
  const data = await getTourismData()
  const fixed = ['', 'explore', 'hidden-gems', 'map', 'plan', 'routes', 'saved', 'culture', 'businesses', 'account', 'admin-portal', 'about', 'privacy', 'terms']
  return [
    ...fixed.map((item) => ({ path: item ? [item] : undefined })),
    ...KA_DISTRICTS.map((district) => ({ path: ['districts', district.slug] })),
    ...data.districts.map((district) => ({ path: ['districts', district.slug] })),
    ...data.attractions.map((attraction) => ({ path: ['destinations', attraction.slug] })),
  ]
}

export default async function Page({ params }: { params: Promise<{ path?: string[] }> }) {
  const [{ path }, data] = await Promise.all([params, getTourismData()])
  return (
    <Suspense fallback={<div className="container page-content"><p className="eyebrow">FINDING YOUR WAY</p><h1>Loading Karnataka…</h1></div>}>
      <Portal data={data} path={path || []} />
    </Suspense>
  )
}
