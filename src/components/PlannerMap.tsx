'use client'

import { useState } from 'react'
import { ArrowRight, Clock, Home, MapPin, Navigation } from 'lucide-react'
import shapes from '@/data/district-map.json'
import {
  DISTRICT_COORDS,
  getAttractionCoords,
  resolveStartingCoords,
  type Coords,
  type GeneratedItinerary,
  type ItinerarySlot,
} from '@/data/karnataka-planner-data'

function projectToSvg(coords: Coords): { x: number; y: number } {
  const x = ((coords.lng - 74.0) / (78.6 - 74.0)) * 370 + 70
  const y = ((18.5 - coords.lat) / (18.5 - 11.5)) * 580 + 25
  return {
    x: Math.max(24, Math.min(456, x)),
    y: Math.max(24, Math.min(626, y)),
  }
}

type MapMarker = {
  id: string
  kind: 'start' | 'stay' | 'attraction'
  label: string
  shortBadge: string
  coords: Coords
  svg: { x: number; y: number }
  slot?: ItinerarySlot
  districtName?: string
  stayReason?: string
}

export default function PlannerMap({ itinerary }: { itinerary: GeneratedItinerary }) {
  const [activeDay, setActiveDay] = useState<'all' | number>('all')
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null)

  const startCoords = resolveStartingCoords(itinerary.prefs.from, itinerary.prefs.fromCoords)
  const visibleDays =
    activeDay === 'all'
      ? itinerary.days
      : itinerary.days.filter((d) => d.day === activeDay)

  const visitedDistrictNames = new Set(
    visibleDays.map((d) =>
      d.district.name === 'Chamarajanagar' ? 'Chamarajanagara' : d.district.name
    )
  )

  const markers: MapMarker[] = []
  if (activeDay === 'all' || activeDay === 1) {
    markers.push({
      id: 'start',
      kind: 'start',
      label: `Start: ${itinerary.prefs.from}`,
      shortBadge: 'S',
      coords: startCoords,
      svg: projectToSvg(startCoords),
    })
  }

  let seq = 1
  const seenStays = new Set<string>()
  for (const day of visibleDays) {
    const stayCoords = DISTRICT_COORDS[day.district.slug] || startCoords
    if (!seenStays.has(day.stay.areaName)) {
      seenStays.add(day.stay.areaName)
      markers.push({
        id: `stay-${day.day}`,
        kind: 'stay',
        label: `Stay: ${day.stay.areaName}`,
        shortBadge: 'H',
        coords: { lat: stayCoords.lat - 0.04, lng: stayCoords.lng + 0.04 },
        svg: projectToSvg({ lat: stayCoords.lat - 0.04, lng: stayCoords.lng + 0.04 }),
        districtName: day.district.name,
        stayReason: day.stay.reason,
      })
    }

    day.slots.forEach((slot, idx) => {
      const c = getAttractionCoords(slot.attraction, idx)
      markers.push({
        id: slot.id,
        kind: 'attraction',
        label: slot.attraction.name,
        shortBadge: String(seq++),
        coords: c,
        svg: projectToSvg(c),
        slot,
        districtName: day.district.name,
      })
    })
  }

  const routePoints = markers.filter((m) => m.kind !== 'stay')
  const polylinePoints = routePoints.map((m) => `${m.svg.x},${m.svg.y}`).join(' ')

  const attractionNames = visibleDays
    .flatMap((d) => d.slots.map((s) => `${s.attraction.name}, ${s.attraction.locality}, Karnataka`))
  const mapsOrigin =
    activeDay === 'all' || activeDay === 1
      ? itinerary.prefs.from
      : `${visibleDays[0]?.stay.areaName || itinerary.prefs.from}, Karnataka`
  const mapsDest =
    attractionNames[attractionNames.length - 1] ||
    `${visibleDays[0]?.district.name || 'Kodagu'}, Karnataka`
  const mapsWaypoints = attractionNames.slice(0, -1).slice(0, 7).join('|')
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(mapsOrigin)}&destination=${encodeURIComponent(mapsDest)}${mapsWaypoints ? `&waypoints=${encodeURIComponent(mapsWaypoints)}` : ''}`

  return (
    <div className="kp-map-card">
      <div className="kp-map-header">
        <div>
          <span className="eyebrow">INTERACTIVE TRIP MAP</span>
          <h3>Route & Stop Sequence</h3>
        </div>
        <div className="kp-map-tabs" role="tablist" aria-label="Filter map by day">
          <button
            type="button"
            className={activeDay === 'all' ? 'active' : ''}
            onClick={() => { setActiveDay('all'); setSelectedMarker(null) }}
          >
            Entire Trip
          </button>
          {itinerary.days.map((d) => (
            <button
              type="button"
              key={d.day}
              className={activeDay === d.day ? 'active' : ''}
              onClick={() => { setActiveDay(d.day); setSelectedMarker(null) }}
            >
              Day {d.day}
            </button>
          ))}
        </div>
      </div>

      <div className="kp-map-body">
        <div className="kp-map-svg-wrap">
          <svg className="karnataka-map" viewBox="0 0 480 650" aria-label="Trip route map across Karnataka">
            {shapes.map((shape, index) => (
              <path
                key={shape.name}
                d={shape.path}
                className={`district-path shade-${index % 5} ${visitedDistrictNames.has(shape.name) ? 'selected' : ''}`}
              >
                <title>{shape.name}</title>
              </path>
            ))}

            {routePoints.length > 1 && (
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="#ad603b"
                strokeWidth="2.5"
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {markers.map((m) => {
              const isSelected = selectedMarker?.id === m.id
              const fill =
                m.kind === 'start'
                  ? '#1f3d2b'
                  : m.kind === 'stay'
                  ? '#ad603b'
                  : '#214b36'
              return (
                <g
                  key={m.id}
                  transform={`translate(${m.svg.x}, ${m.svg.y})`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedMarker(m)}
                  role="button"
                  tabIndex={0}
                  aria-label={m.label}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedMarker(m)
                  }}
                >
                  <circle
                    r={isSelected ? 13 : 10}
                    fill={fill}
                    stroke="#fffefa"
                    strokeWidth="2.2"
                  />
                  <text
                    textAnchor="middle"
                    dy="3.5"
                    fill="#ffffff"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {m.shortBadge}
                  </text>
                  <title>{m.label}</title>
                </g>
              )
            })}
          </svg>
          <p className="kp-map-note">
            Schematic visit order (S = Start, H = Stay Area, 1..N = Stops). Open Google Maps for live turn-by-turn driving/transit routes.
          </p>
        </div>

        <div className="kp-map-sidebar">
          {selectedMarker ? (
            <div className="kp-marker-detail">
              <span className="eyebrow">
                {selectedMarker.kind === 'start'
                  ? 'STARTING LOCATION'
                  : selectedMarker.kind === 'stay'
                  ? `STAY AREA · ${selectedMarker.districtName}`
                  : `STOP ${selectedMarker.shortBadge} · ${selectedMarker.districtName}`}
              </span>
              <h4>{selectedMarker.label}</h4>
              {selectedMarker.slot && (
                <>
                  <div className="kp-marker-photo">
                    <img
                      src={selectedMarker.slot.attraction.image}
                      alt={selectedMarker.slot.attraction.name}
                      onError={(e) => {
                        e.currentTarget.src = `/images/districts/${selectedMarker.slot!.attraction.districtSlug}.jpg`
                      }}
                    />
                  </div>
                  <p>{selectedMarker.slot.attraction.shortDescription}</p>
                  <div className="kp-marker-meta">
                    <span><Clock size={13} /> {selectedMarker.slot.durationLabel}</span>
                    <span><MapPin size={13} /> {selectedMarker.slot.attraction.locality}</span>
                  </div>
                  <a
                    className="ka-maps-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedMarker.slot.attraction.mapsQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open spot in Google Maps <ArrowRight size={12} />
                  </a>
                </>
              )}
              {selectedMarker.kind === 'stay' && selectedMarker.stayReason && (
                <p>{selectedMarker.stayReason}</p>
              )}
              {selectedMarker.kind === 'start' && (
                <p>Origin city for your Karnataka itinerary. Distances and travel times are estimated from here.</p>
              )}
            </div>
          ) : (
            <div className="kp-marker-list">
              <p className="eyebrow">CLICK ANY PIN FOR DETAILS</p>
              <ul>
                {markers.map((m) => (
                  <li key={m.id}>
                    <button type="button" onClick={() => setSelectedMarker(m)}>
                      <span className={`kp-pin-dot ${m.kind}`}>{m.shortBadge}</span>
                      <span>{m.label}</span>
                      {m.kind === 'stay' && <Home size={12} />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <a
            className="button button-green full-width"
            href={googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            style={{ marginTop: '14px' }}
          >
            <Navigation size={15} /> Open {activeDay === 'all' ? 'Full Trip' : `Day ${activeDay}`} in Google Maps
          </a>
        </div>
      </div>
    </div>
  )
}
