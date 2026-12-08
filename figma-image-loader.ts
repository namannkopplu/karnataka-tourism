'use client'

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string
  width: number
  quality?: number
}) {
  // For relative URLs (e.g. Payload media), add width/quality params
  if (src.startsWith('/')) {
    const params = new URLSearchParams()
    params.set('w', String(width))
    if (quality) params.set('q', String(quality))
    return `${src}?${params.toString()}`
  }
  // For external URLs, pass through as-is
  return src
}
