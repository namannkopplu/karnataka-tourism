'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSupabaseAuth } from '@/components/SupabaseAuthProvider'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  Download,
  ExternalLink,
  FolderOpen,
  Home,
  LocateFixed,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  Trash2,
  Users,
  Utensils,
  Wallet,
  X,
} from 'lucide-react'
import { KA_ATTRACTIONS, KA_DISTRICTS, type KAAttraction, type KACategory } from '@/data/karnataka-districts'
import {
  buildSmartItinerary,
  DISTRICT_TRAVEL_META,
  estimateAttractionVisitLabel,
  findNearestStartingCity,
  formatDuration,
  recalculateItineraryMetrics,
  STARTING_CITIES,
  type AccommodationPref,
  type BudgetMode,
  type BudgetTier,
  type DestinationMode,
  type DietaryPref,
  type GeneratedItinerary,
  type SmartPlannerPrefs,
  type TransportMode,
  type TravellerGroup,
  type TravelPace,
} from '@/data/karnataka-planner-data'
import PlannerMap from '@/components/PlannerMap'

const STORAGE_KEY = 'karnataka-smart-itineraries'

const STEP2_CATEGORIES: { label: string; match: KACategory[] | 'hidden' | 'all' }[] = [
  { label: 'All', match: 'all' },
  { label: 'Nature', match: ['Nature & Wildlife', 'Hill Station', 'Lake', 'Park & Garden', 'Viewpoint'] },
  { label: 'Waterfalls', match: ['Waterfall'] },
  { label: 'Beaches', match: ['Beach'] },
  { label: 'Historical places', match: ['Historical', 'Heritage'] },
  { label: 'Forts', match: ['Fort'] },
  { label: 'Temples', match: ['Temple'] },
  { label: 'Wildlife', match: ['Nature & Wildlife'] },
  { label: 'Adventure', match: ['Trek', 'Adventure', 'Cave'] },
  { label: 'Hill stations', match: ['Hill Station'] },
  { label: 'Culture & heritage', match: ['Cultural', 'Heritage'] },
  { label: 'Museums', match: ['Museum'] },
  { label: 'Hidden gems', match: 'hidden' },
]

const INTEREST_OPTIONS = [
  'Nature',
  'History',
  'Culture and heritage',
  'Adventure',
  'Wildlife',
  'Beaches',
  'Food',
  'Spirituality',
  'Shopping',
  'Photography',
  'Hidden gems',
  'Relaxation',
]

const TRANSPORT_OPTIONS: TransportMode[] = [
  'Personal car',
  'Rental car',
  'Bike',
  'Bus',
  'Train',
  'Taxi',
  'Mixed transportation',
  'No preference',
]

const ACCOMMODATION_OPTIONS: AccommodationPref[] = [
  'Hotel',
  'Homestay',
  'Resort',
  'Hostel',
  'Budget accommodation',
  'Luxury accommodation',
  'No preference',
]

const DEFAULT_PREFS: SmartPlannerPrefs = {
  from: 'Bengaluru',
  startDate: '',
  endDate: '',
  flexibleDates: false,
  days: 3,
  adults: 2,
  children: 0,
  seniors: 0,
  budgetTier: 'Moderate',
  budgetMode: 'total',
  customBudget: '',
  includeAccommodation: true,
  includeTransport: true,
  destinationMode: 'custom',
  selectedDistricts: [],
  selectedAttractionIds: [],
  pace: 'Balanced',
  transport: 'Personal car',
  accommodation: 'No preference',
  interests: ['Nature', 'Culture and heritage'],
  travellerType: 'Couple',
  dietary: 'No preference',
  accessibility: '',
  avoidLongJourneys: false,
  preferScenicRoutes: true,
  preferFewerDestinations: false,
  sunriseExperiences: false,
  sunsetExperiences: true,
  localFoodExperiences: true,
  avoidCrowded: false,
}

export default function SmartPlanner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, savedTrips: cloudTrips, saveTripToCloud, deleteTripFromCloud } = useSupabaseAuth()
  const [step, setStep] = useState(0)
  const [prefs, setPrefs] = useState<SmartPlannerPrefs>(DEFAULT_PREFS)
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null)
  const [showSavedDrawer, setShowSavedDrawer] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [dateError, setDateError] = useState('')

  // Step 2 browser state
  const [placeSearch, setPlaceSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [filterDistrictSlug, setFilterDistrictSlug] = useState('')

  // Itinerary editing state
  const [addingToDay, setAddingToDay] = useState<number | null>(null)
  const [addSearch, setAddSearch] = useState('')

  const savedTrips: GeneratedItinerary[] = useMemo(
    () =>
      cloudTrips.map((row) => ({
        ...row.itinerary_data,
        id: row.id,
        title: row.title,
      })),
    [cloudTrips]
  )

  useEffect(() => {
    const tripId = searchParams.get('trip')
    if (!tripId || savedTrips.length === 0) return
    const match = savedTrips.find((t) => t.id === tripId)
    if (match) {
      setPrefs(match.prefs)
      setItinerary(match)
    }
  }, [searchParams, savedTrips])

  const notify = (msg: string) => {
    setStatusMessage(msg)
    window.setTimeout(() => setStatusMessage(''), 4000)
  }

  const set = <K extends keyof SmartPlannerPrefs>(key: K, value: SmartPlannerPrefs[K]) =>
    setPrefs((curr) => ({ ...curr, [key]: value }))

  // Auto-calculate days from dates & validate
  const handleDateChange = (field: 'startDate' | 'endDate', val: string) => {
    const next = { ...prefs, [field]: val }
    if (next.startDate && next.endDate) {
      const s = new Date(next.startDate + 'T00:00:00')
      const e = new Date(next.endDate + 'T00:00:00')
      const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1
      if (diff < 1) {
        setDateError('Return date cannot be earlier than the start date.')
      } else if (diff > 14) {
        setDateError('Trips up to 14 days are supported in one itinerary.')
        next.days = 14
      } else {
        setDateError('')
        next.days = diff
      }
    } else {
      setDateError('')
    }
    setPrefs(next)
  }

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      notify('Geolocation is not supported in this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestStartingCity(pos.coords.latitude, pos.coords.longitude)
        setPrefs((curr) => ({
          ...curr,
          from: nearest.name,
          fromCoords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        }))
        notify(`Starting location set near ${nearest.name}.`)
      },
      () => notify('Location permission was denied. You can type any starting city.')
    )
  }

  const filteredAttractions = useMemo(() => {
    const catRule = STEP2_CATEGORIES.find((c) => c.label === activeCategory)?.match || 'all'
    const q = placeSearch.trim().toLowerCase()
    return KA_ATTRACTIONS.filter((a) => {
      const dist = KA_DISTRICTS.find((d) => d.slug === a.districtSlug)
      if (filterDistrictSlug && a.districtSlug !== filterDistrictSlug) return false
      if (catRule === 'hidden' && !a.isHiddenGem) return false
      if (Array.isArray(catRule) && !catRule.includes(a.category)) return false
      if (q) {
        const hay = `${a.name} ${a.locality} ${a.category} ${a.shortDescription} ${dist?.name || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [activeCategory, filterDistrictSlug, placeSearch])

  const toggleDistrict = (slug: string) => {
    set(
      'selectedDistricts',
      prefs.selectedDistricts.includes(slug)
        ? prefs.selectedDistricts.filter((s) => s !== slug)
        : [...prefs.selectedDistricts, slug]
    )
  }

  const toggleAttraction = (id: string) => {
    set(
      'selectedAttractionIds',
      prefs.selectedAttractionIds.includes(id)
        ? prefs.selectedAttractionIds.filter((x) => x !== id)
        : [...prefs.selectedAttractionIds, id]
    )
  }

  const selectAllInDistrict = (slug: string) => {
    const ids = KA_ATTRACTIONS.filter((a) => a.districtSlug === slug).map((a) => a.id)
    const merged = [...new Set([...prefs.selectedAttractionIds, ...ids])]
    setPrefs((curr) => ({
      ...curr,
      selectedDistricts: curr.selectedDistricts.includes(slug)
        ? curr.selectedDistricts
        : [...curr.selectedDistricts, slug],
      selectedAttractionIds: merged,
    }))
    notify(`Added all ${ids.length} attractions from ${KA_DISTRICTS.find((d) => d.slug === slug)?.name}.`)
  }

  const buildPlan = (customPrefs?: SmartPlannerPrefs) => {
    const activePrefs = customPrefs || prefs
    if (dateError && !activePrefs.flexibleDates) {
      notify('Please fix the return date before building your itinerary.')
      setStep(0)
      return
    }
    const generated = buildSmartItinerary(activePrefs)
    setItinerary(generated)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ─── Itinerary Editing Helpers ────────────────────────────────────────────

  const updateItinerary = (mutator: (curr: GeneratedItinerary) => GeneratedItinerary) => {
    setItinerary((curr) => (curr ? recalculateItineraryMetrics(mutator(curr)) : curr))
  }

  const removeSlot = (dayNum: number, slotId: string) => {
    updateItinerary((curr) => ({
      ...curr,
      days: curr.days.map((d) =>
        d.day === dayNum ? { ...d, slots: d.slots.filter((s) => s.id !== slotId) } : d
      ),
    }))
  }

  const moveSlot = (dayNum: number, idx: number, dir: -1 | 1) => {
    updateItinerary((curr) => ({
      ...curr,
      days: curr.days.map((d) => {
        if (d.day !== dayNum) return d
        const nextIdx = idx + dir
        if (nextIdx < 0 || nextIdx >= d.slots.length) return d
        const copy = [...d.slots]
        const [item] = copy.splice(idx, 1)
        copy.splice(nextIdx, 0, item)
        return { ...d, slots: copy }
      }),
    }))
  }

  const replaceSlot = (dayNum: number, slotId: string, districtSlug: string) => {
    updateItinerary((curr) => {
      const used = new Set(curr.days.flatMap((d) => d.slots.map((s) => s.attraction.id)))
      const alt = KA_ATTRACTIONS.find((a) => a.districtSlug === districtSlug && !used.has(a.id))
      if (!alt) {
        notify('No unused attractions left in this district—try adding from another nearby district.')
        return curr
      }
      return {
        ...curr,
        days: curr.days.map((d) =>
          d.day === dayNum
            ? {
                ...d,
                slots: d.slots.map((s) =>
                  s.id === slotId
                    ? {
                        ...s,
                        id: `${dayNum}-${alt.id}`,
                        attraction: alt,
                        durationLabel: estimateAttractionVisitLabel(alt.category),
                        whyVisit: `Alternative ${alt.category.toLowerCase()} stop in ${d.district.name}.`,
                      }
                    : s
                ),
              }
            : d
        ),
      }
    })
  }

  const addAttractionToDay = (dayNum: number, attr: KAAttraction) => {
    updateItinerary((curr) => ({
      ...curr,
      days: curr.days.map((d) => {
        if (d.day !== dayNum) return d
        const period = d.slots.length === 0 ? 'Morning' : d.slots.length === 1 ? 'Afternoon' : 'Evening'
        const timeLabel = period === 'Morning' ? '9:00 AM' : period === 'Afternoon' ? '2:00 PM' : '4:45 PM'
        return {
          ...d,
          isRestDay: false,
          slots: [
            ...d.slots,
            {
              id: `${dayNum}-${attr.id}-${Date.now()}`,
              period,
              timeLabel,
              attraction: attr,
              district: KA_DISTRICTS.find((x) => x.slug === attr.districtSlug) || d.district,
              whyVisit: `Added by you (${attr.category}).`,
              durationLabel: estimateAttractionVisitLabel(attr.category),
              distanceFromPrevKm: 15,
              travelMinutesFromPrev: 25,
              travelDirection: '',
            },
          ],
        }
      }),
    }))
    setAddingToDay(null)
    setAddSearch('')
  }

  const makeDayRelaxed = (dayNum: number) => {
    updateItinerary((curr) => ({
      ...curr,
      days: curr.days.map((d) =>
        d.day === dayNum ? { ...d, slots: d.slots.slice(0, 1), isRestDay: d.slots.length <= 1 } : d
      ),
    }))
    notify(`Day ${dayNum} adjusted for a slower pace.`)
  }

  const addRestDay = () => {
    if (!itinerary) return
    const last = itinerary.days[itinerary.days.length - 1]
    const nextDayNum = itinerary.days.length + 1
    const restDay = {
      ...last,
      day: nextDayNum,
      dateLabel: undefined,
      isRestDay: true,
      title: `${last.district.name}: Rest & Unhurried Exploration`,
      slots: [],
      notes: ['Buffer / rest day added for slow local walks, café time, or flexible recovery.'],
    }
    updateItinerary((curr) => ({
      ...curr,
      prefs: { ...curr.prefs, days: curr.prefs.days + 1 },
      days: [...curr.days, restDay],
    }))
    notify(`Added Day ${nextDayNum} as a rest day.`)
  }

  const regenerateDay = (dayNum: number) => {
    updateItinerary((curr) => {
      const targetDay = curr.days.find((d) => d.day === dayNum)
      if (!targetDay) return curr
      const usedElsewhere = new Set(
        curr.days.filter((d) => d.day !== dayNum).flatMap((d) => d.slots.map((s) => s.attraction.id))
      )
      const fresh = KA_ATTRACTIONS.filter(
        (a) => a.districtSlug === targetDay.district.slug && !usedElsewhere.has(a.id)
      ).slice(0, 2)
      if (fresh.length === 0) {
        notify('All attractions in this district are already scheduled.')
        return curr
      }
      return {
        ...curr,
        days: curr.days.map((d) =>
          d.day === dayNum
            ? {
                ...d,
                isRestDay: false,
                slots: fresh.map((attr, idx) => ({
                  id: `${dayNum}-${attr.id}-${Date.now()}`,
                  period: idx === 0 ? 'Morning' : 'Afternoon',
                  timeLabel: idx === 0 ? '9:00 AM' : '2:15 PM',
                  attraction: attr,
                  district: d.district,
                  whyVisit: `Refreshed ${attr.category.toLowerCase()} pick in ${d.district.name}.`,
                  durationLabel: estimateAttractionVisitLabel(attr.category),
                  distanceFromPrevKm: 15,
                  travelMinutesFromPrev: 25,
                  travelDirection: '',
                })),
              }
            : d
        ),
      }
    })
    notify(`Day ${dayNum} regenerated.`)
  }

  const applyQuickOptimization = (kind: 'cheaper' | 'upgradeStay' | 'hiddenGems' | 'localFood' | 'fewerDest') => {
    if (!itinerary) return
    const nextPrefs = { ...itinerary.prefs }
    if (kind === 'cheaper') {
      nextPrefs.budgetTier = 'Budget'
      nextPrefs.accommodation = 'Budget accommodation'
      if (nextPrefs.transport === 'Taxi' || nextPrefs.transport === 'Rental car') nextPrefs.transport = 'Bus'
    } else if (kind === 'upgradeStay') {
      nextPrefs.budgetTier = nextPrefs.budgetTier === 'Comfortable' ? 'Luxury' : 'Comfortable'
      nextPrefs.accommodation = 'Resort'
    } else if (kind === 'hiddenGems') {
      nextPrefs.destinationMode = 'hidden-gems'
      nextPrefs.avoidCrowded = true
      if (!nextPrefs.interests.includes('Hidden gems')) nextPrefs.interests = [...nextPrefs.interests, 'Hidden gems']
    } else if (kind === 'localFood') {
      nextPrefs.localFoodExperiences = true
      if (!nextPrefs.interests.includes('Food')) nextPrefs.interests = [...nextPrefs.interests, 'Food']
    } else if (kind === 'fewerDest') {
      nextPrefs.preferFewerDestinations = true
      nextPrefs.selectedDistricts = nextPrefs.selectedDistricts.slice(0, 1)
    }
    setPrefs(nextPrefs)
    buildPlan(nextPrefs)
    notify('Itinerary updated with your adjustment.')
  }

  // ─── Save / Load / Delete / Share ─────────────────────────────────────────

  const handleSaveTrip = async () => {
    if (!itinerary) return
    if (!user) {
      notify('Please sign in on the Account page to save trips to your Supabase account.')
      router.push('/account')
      return
    }
    const customTitle = window.prompt('Name your trip:', itinerary.title)
    if (customTitle === null) return
    const res = await saveTripToCloud(itinerary, customTitle)
    if (res.ok && customTitle.trim()) {
      setItinerary((curr) => (curr ? { ...curr, title: customTitle.trim() } : curr))
    }
    notify(res.message)
  }

  const handleDeleteSaved = async (id: string) => {
    const res = await deleteTripFromCloud(id)
    notify(res.message)
  }

  const handleShare = async () => {
    if (!itinerary) return
    const text = `${itinerary.title}\nFrom ${itinerary.prefs.from} · ${itinerary.days.length} days · Est. ₹${itinerary.budget.total.toLocaleString('en-IN')}\n` +
      itinerary.days.map((d) => `Day ${d.day}: ${d.title}`).join('\n')
    if (navigator.share) {
      try {
        await navigator.share({ title: itinerary.title, text })
        return
      } catch {
        // Fallback to clipboard
      }
    }
    await navigator.clipboard?.writeText(text)
    notify('Itinerary summary copied to clipboard!')
  }

  const totalTravellers = Math.max(1, prefs.adults + prefs.children + prefs.seniors)

  return (
    <div className="container page-content">
      <div className="kp-page-head">
        <PageIntroInline
          eyebrow="LESS GUESSWORK. MORE GETTING THERE."
          title={itinerary ? 'Your personalized Karnataka trip.' : 'A journey that feels like you.'}
          description={
            itinerary
              ? 'Day-wise schedule, route estimates, stay areas, local food, and interactive editing.'
              : 'Enter your starting city, dates, travellers, destinations or interests, and travel style.'
          }
        />
        <button
          type="button"
          className="button button-outline kp-saved-btn"
          onClick={() => setShowSavedDrawer((v) => !v)}
        >
          <FolderOpen size={16} /> My Saved Trips ({savedTrips.length})
        </button>
      </div>

      {statusMessage && (
        <div className="notice" style={{ marginBottom: '20px' }}>
          <Check size={18} />
          <p>{statusMessage}</p>
        </div>
      )}

      {showSavedDrawer && (
        <div className="kp-saved-drawer">
          <div className="kp-saved-drawer-head">
            <h3>My Saved Trips</h3>
            <button type="button" onClick={() => setShowSavedDrawer(false)} aria-label="Close saved trips">
              <X size={18} />
            </button>
          </div>
          {savedTrips.length === 0 ? (
            <p className="kp-muted">No saved trips yet. Build an itinerary and click Save Trip.</p>
          ) : (
            <div className="kp-saved-list">
              {savedTrips.map((trip) => (
                <div className="kp-saved-item" key={trip.id}>
                  <div>
                    <strong>{trip.title}</strong>
                    <small>
                      From {trip.prefs.from} · {trip.days.length} days · Est. ₹{trip.budget.total.toLocaleString('en-IN')}
                    </small>
                  </div>
                  <div className="kp-saved-actions">
                    <button
                      type="button"
                      className="button button-green"
                      onClick={() => {
                        setPrefs(trip.prefs)
                        setItinerary(trip)
                        setShowSavedDrawer(false)
                      }}
                    >
                      Open / Edit
                    </button>
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => handleDeleteSaved(trip.id)}
                      aria-label="Delete saved trip"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!itinerary ? (
        <div className="planner-layout">
          <aside>
            <div className="planner-steps">
              {['Start, dates & budget', 'Destinations & places', 'Pace & preferences'].map((label, index) => (
                <div
                  className={step === index ? 'current' : step > index ? 'complete' : ''}
                  key={label}
                  onClick={() => setStep(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <span>{step > index ? <Check size={15} /> : <span className="step-dot" />}</span>
                  <p>
                    {label}
                    <small>
                      {index === 0
                        ? `${prefs.from} · ${prefs.days}d · ${totalTravellers} ppl`
                        : index === 1
                        ? prefs.destinationMode === 'custom'
                          ? `${prefs.selectedDistricts.length} districts, ${prefs.selectedAttractionIds.length} places`
                          : prefs.destinationMode === 'hidden-gems'
                          ? 'Hidden gems focus'
                          : 'Planner recommended'
                        : `${prefs.pace} · ${prefs.transport}`}
                    </small>
                  </p>
                </div>
              ))}
            </div>
            <div className="planner-note">
              <Compass size={28} />
              <p>Built around real geography.</p>
              <span>
                Stops are clustered by district and ordered to avoid backtracking, with realistic travel time and stay suggestions.
              </span>
            </div>
          </aside>

          <form
            className="planner-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (step === 0 && dateError && !prefs.flexibleDates) {
                notify(dateError)
                return
              }
              step < 2 ? setStep(step + 1) : buildPlan()
            }}
          >
            <p className="eyebrow">STEP {step + 1} OF 3</p>
            <h2>{['The starting point', 'Where would you like to go?', 'Make it yours'][step]}</h2>

            {/* ── STEP 1 ── */}
            {step === 0 && (
              <>
                <div className="form-field">
                  <div className="kp-label-row">
                    <span>Starting location</span>
                    <button type="button" className="kp-inline-btn" onClick={handleUseCurrentLocation}>
                      <LocateFixed size={13} /> Use current location
                    </button>
                  </div>
                  <input
                    required
                    list="ka-starting-cities"
                    placeholder="e.g. Bengaluru, Mysuru, Hubballi, Mangaluru…"
                    value={prefs.from}
                    onChange={(e) => setPrefs((curr) => ({ ...curr, from: e.target.value, fromCoords: undefined }))}
                  />
                  <datalist id="ka-starting-cities">
                    {STARTING_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.label}</option>
                    ))}
                  </datalist>
                </div>

                <label className="kp-checkbox">
                  <input
                    type="checkbox"
                    checked={prefs.flexibleDates}
                    onChange={(e) => {
                      set('flexibleDates', e.target.checked)
                      if (e.target.checked) setDateError('')
                    }}
                  />
                  <span>Flexible dates (choose trip duration manually)</span>
                </label>

                {!prefs.flexibleDates && (
                  <div className="form-row">
                    <label className="form-field">
                      Start date
                      <input
                        type="date"
                        value={prefs.startDate}
                        onChange={(e) => handleDateChange('startDate', e.target.value)}
                      />
                    </label>
                    <label className="form-field">
                      Return date
                      <input
                        type="date"
                        min={prefs.startDate || undefined}
                        value={prefs.endDate}
                        onChange={(e) => handleDateChange('endDate', e.target.value)}
                      />
                    </label>
                  </div>
                )}
                {dateError && <p className="kp-error-text">{dateError}</p>}

                <div className="form-row">
                  <label className="form-field">
                    Total days
                    <input
                      type="number"
                      min={1}
                      max={14}
                      value={prefs.days}
                      onChange={(e) => set('days', Math.max(1, Math.min(14, Number(e.target.value) || 1)))}
                    />
                  </label>
                  <label className="form-field">
                    Adults
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={prefs.adults}
                      onChange={(e) => set('adults', Math.max(1, Number(e.target.value) || 1))}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    Children
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={prefs.children}
                      onChange={(e) => set('children', Math.max(0, Number(e.target.value) || 0))}
                    />
                  </label>
                  <label className="form-field">
                    Senior citizens
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={prefs.seniors}
                      onChange={(e) => set('seniors', Math.max(0, Number(e.target.value) || 0))}
                    />
                  </label>
                </div>

                <fieldset style={{ marginTop: '14px' }}>
                  <legend>Budget level</legend>
                  <div className="choice-options">
                    {(['Budget', 'Moderate', 'Comfortable', 'Luxury'] as BudgetTier[]).map((tier) => (
                      <button
                        type="button"
                        key={tier}
                        className={prefs.budgetTier === tier ? 'selected' : ''}
                        onClick={() => set('budgetTier', tier)}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="form-row" style={{ marginTop: '14px' }}>
                  <label className="form-field">
                    Budget calculation
                    <select
                      value={prefs.budgetMode}
                      onChange={(e) => set('budgetMode', e.target.value as BudgetMode)}
                    >
                      <option value="total">Total budget for entire group</option>
                      <option value="perPerson">Budget per person</option>
                    </select>
                  </label>
                  <label className="form-field">
                    Target amount (INR, optional)
                    <input
                      type="number"
                      min={500}
                      placeholder="e.g. 15000"
                      value={prefs.customBudget}
                      onChange={(e) => set('customBudget', e.target.value)}
                    />
                  </label>
                </div>

                <div className="kp-toggle-row">
                  <label className="kp-checkbox">
                    <input
                      type="checkbox"
                      checked={prefs.includeAccommodation}
                      onChange={(e) => set('includeAccommodation', e.target.checked)}
                    />
                    <span>Include accommodation in budget</span>
                  </label>
                  <label className="kp-checkbox">
                    <input
                      type="checkbox"
                      checked={prefs.includeTransport}
                      onChange={(e) => set('includeTransport', e.target.checked)}
                    />
                    <span>Include transportation in budget</span>
                  </label>
                </div>
              </>
            )}

            {/* ── STEP 2 ── */}
            {step === 1 && (
              <>
                <div className="kp-mode-tabs">
                  {(
                    [
                      { id: 'custom', label: 'Choose districts & places' },
                      { id: 'recommend', label: 'Let planner recommend' },
                      { id: 'hidden-gems', label: 'Surprise me with hidden gems' },
                    ] as { id: DestinationMode; label: string }[]
                  ).map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      className={prefs.destinationMode === m.id ? 'active' : ''}
                      onClick={() => set('destinationMode', m.id)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {prefs.destinationMode !== 'custom' ? (
                  <div className="notice" style={{ margin: '16px 0' }}>
                    <Sparkles size={18} />
                    <p>
                      {prefs.destinationMode === 'hidden-gems'
                        ? 'We will prioritize lesser-known Karnataka hidden gems close to your travel style and duration.'
                        : 'Leave destinations open—we will recommend the best Karnataka districts and attractions based on your interests in Step 3.'}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="kp-district-picker">
                      <div className="kp-label-row">
                        <span>Select districts ({prefs.selectedDistricts.length} selected)</span>
                        {prefs.selectedDistricts.length > 0 && (
                          <button
                            type="button"
                            className="kp-inline-btn"
                            onClick={() => set('selectedDistricts', [])}
                          >
                            Clear districts
                          </button>
                        )}
                      </div>
                      <div className="kp-district-chips">
                        {KA_DISTRICTS.map((d) => {
                          const active = prefs.selectedDistricts.includes(d.slug)
                          return (
                            <button
                              type="button"
                              key={d.slug}
                              className={`kp-chip ${active ? 'selected' : ''}`}
                              onClick={() => toggleDistrict(d.slug)}
                            >
                              {d.name} {active && <Check size={12} />}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {prefs.selectedDistricts.length > 0 && (
                      <div className="kp-select-all-row">
                        {prefs.selectedDistricts.map((slug) => {
                          const dist = KA_DISTRICTS.find((d) => d.slug === slug)
                          return (
                            <button
                              type="button"
                              key={slug}
                              className="kp-inline-btn"
                              onClick={() => selectAllInDistrict(slug)}
                            >
                              <Plus size={12} /> Select all in {dist?.name}
                            </button>
                          )
                        })}
                      </div>
                    )}

                    <div className="kp-place-browser">
                      <div className="kp-place-filters">
                        <div className="search-input" style={{ flex: 1 }}>
                          <Search size={16} />
                          <input
                            aria-label="Search attractions"
                            placeholder="Search attractions or districts…"
                            value={placeSearch}
                            onChange={(e) => setPlaceSearch(e.target.value)}
                          />
                        </div>
                        <select
                          aria-label="Filter by district"
                          value={filterDistrictSlug}
                          onChange={(e) => setFilterDistrictSlug(e.target.value)}
                        >
                          <option value="">All 31 districts</option>
                          {KA_DISTRICTS.map((d) => (
                            <option value={d.slug} key={d.slug}>{d.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="kp-cat-pills">
                        {STEP2_CATEGORIES.map((c) => (
                          <button
                            type="button"
                            key={c.label}
                            className={activeCategory === c.label ? 'active' : ''}
                            onClick={() => setActiveCategory(c.label)}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>

                      {prefs.selectedAttractionIds.length > 0 && (
                        <div className="kp-selected-bar">
                          <span>Selected places ({prefs.selectedAttractionIds.length}):</span>
                          <div className="kp-selected-pills">
                            {prefs.selectedAttractionIds.map((id) => {
                              const item = KA_ATTRACTIONS.find((a) => a.id === id)
                              if (!item) return null
                              return (
                                <button
                                  type="button"
                                  key={id}
                                  onClick={() => toggleAttraction(id)}
                                >
                                  {item.name} <X size={11} />
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      <div className="kp-tile-grid">
                        {filteredAttractions.slice(0, 18).map((place) => {
                          const dist = KA_DISTRICTS.find((d) => d.slug === place.districtSlug)
                          const selected = prefs.selectedAttractionIds.includes(place.id)
                          return (
                            <div
                              key={place.id}
                              className={`kp-tile ${selected ? 'selected' : ''}`}
                              onClick={() => toggleAttraction(place.id)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => { if (e.key === 'Enter') toggleAttraction(place.id) }}
                            >
                              <div className="kp-tile-img">
                                <img
                                  src={place.image}
                                  alt={place.name}
                                  loading="lazy"
                                  onError={(e) => {
                                    e.currentTarget.src = `/images/districts/${place.districtSlug}.jpg`
                                  }}
                                />
                                <span className={`ka-attraction-badge ${place.isHiddenGem ? 'hidden-gem' : 'popular'}`}>
                                  {place.isHiddenGem ? '✦ Hidden Gem' : '★ Popular'}
                                </span>
                              </div>
                              <div className="kp-tile-body">
                                <small>{dist?.name} · {place.category}</small>
                                <strong>{place.name}</strong>
                                <p>{place.shortDescription}</p>
                                <div className="kp-tile-meta">
                                  <span><Clock size={11} /> {estimateAttractionVisitLabel(place.category)}</span>
                                  <span className="kp-tile-action">
                                    {selected ? <><Check size={12} /> Added</> : <><Plus size={12} /> Add</>}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      {filteredAttractions.length > 18 && (
                        <p className="kp-muted" style={{ marginTop: '8px' }}>
                          Showing 18 of {filteredAttractions.length} matching places—use search or district filter to narrow down.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {/* ── STEP 3 ── */}
            {step === 2 && (
              <>
                <fieldset>
                  <legend>Travel pace</legend>
                  <div className="choice-options">
                    {(['Relaxed', 'Balanced', 'Fast-paced'] as TravelPace[]).map((p) => (
                      <button
                        type="button"
                        key={p}
                        className={prefs.pace === p ? 'selected' : ''}
                        onClick={() => set('pace', p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="form-row" style={{ marginTop: '14px' }}>
                  <label className="form-field">
                    Transportation preference
                    <select
                      value={prefs.transport}
                      onChange={(e) => set('transport', e.target.value as TransportMode)}
                    >
                      {TRANSPORT_OPTIONS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    Accommodation preference
                    <select
                      value={prefs.accommodation}
                      onChange={(e) => set('accommodation', e.target.value as AccommodationPref)}
                    >
                      {ACCOMMODATION_OPTIONS.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <fieldset style={{ marginTop: '14px' }}>
                  <legend>Interests (select any)</legend>
                  <div className="interest-choices">
                    {INTEREST_OPTIONS.map((val) => {
                      const active = prefs.interests.includes(val)
                      return (
                        <button
                          type="button"
                          key={val}
                          className={active ? 'selected' : ''}
                          onClick={() =>
                            set(
                              'interests',
                              active
                                ? prefs.interests.filter((x) => x !== val)
                                : [...prefs.interests, val]
                            )
                          }
                        >
                          {val} {active && <Check size={13} />}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="form-row" style={{ marginTop: '14px' }}>
                  <label className="form-field">
                    Who is travelling?
                    <select
                      value={prefs.travellerType}
                      onChange={(e) => set('travellerType', e.target.value as TravellerGroup)}
                    >
                      {(['Solo', 'Couple', 'Family', 'Friends', 'Group'] as TravellerGroup[]).map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    Dietary preference
                    <select
                      value={prefs.dietary}
                      onChange={(e) => set('dietary', e.target.value as DietaryPref)}
                    >
                      {(['No preference', 'Vegetarian', 'Vegan', 'Non-Vegetarian', 'Jain'] as DietaryPref[]).map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="kp-pref-checks">
                  {(
                    [
                      ['avoidLongJourneys', 'Avoid long journeys'],
                      ['preferScenicRoutes', 'Prefer scenic routes'],
                      ['preferFewerDestinations', 'Fewer destinations, more time at each'],
                      ['sunriseExperiences', 'Sunrise experiences'],
                      ['sunsetExperiences', 'Sunset experiences'],
                      ['localFoodExperiences', 'Local food experiences'],
                      ['avoidCrowded', 'Avoid crowded places'],
                    ] as [keyof SmartPlannerPrefs, string][]
                  ).map(([key, label]) => (
                    <label className="kp-checkbox" key={key}>
                      <input
                        type="checkbox"
                        checked={Boolean(prefs[key])}
                        onChange={(e) => set(key, e.target.checked as never)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                <label className="form-field" style={{ marginTop: '12px' }}>
                  Accessibility or special requirements (optional)
                  <textarea
                    rows={2}
                    placeholder="Wheelchair access, limited stairs, senior rest breaks…"
                    value={prefs.accessibility}
                    onChange={(e) => set('accessibility', e.target.value)}
                  />
                </label>
              </>
            )}

            <div className="form-navigation">
              {step > 0 ? (
                <button type="button" className="text-link" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <span />
              )}
              <button className="button button-green" type="submit">
                {step === 2 ? 'Build my itinerary' : 'Continue'} <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* ══════════════════════════════════════════════════
           GENERATED ITINERARY VIEW
           ══════════════════════════════════════════════════ */
        <div className="kp-itinerary-root">
          <div className="itinerary-toolbar">
            <span><MapPin size={16} /> From {itinerary.prefs.from}</span>
            <span><Users size={16} /> {totalTravellers} travellers ({itinerary.prefs.travellerType})</span>
            <span><CalendarDays size={16} /> {itinerary.days.length} days</span>
            <span><Car size={16} /> {itinerary.prefs.transport}</span>
            <button type="button" onClick={() => setItinerary(null)}>
              <ArrowLeft size={15} /> Edit preferences
            </button>
            <button type="button" onClick={() => buildPlan(itinerary.prefs)}>
              <RefreshCw size={15} /> Regenerate all
            </button>
            <button type="button" onClick={() => window.print()}>
              <Download size={15} /> Print / PDF
            </button>
            <button type="button" onClick={handleShare}>
              <Share2 size={15} /> Share
            </button>
          </div>

          {/* Summary Header */}
          <div className="kp-trip-summary">
            <div>
              <span className="eyebrow">YOUR PERSONALIZED TRIP</span>
              <h2>{itinerary.title}</h2>
              <p>
                <strong>Dates:</strong>{' '}
                {itinerary.prefs.flexibleDates || !itinerary.prefs.startDate
                  ? `Flexible (${itinerary.days.length} days)`
                  : `${itinerary.prefs.startDate} to ${itinerary.prefs.endDate || '—'} (${itinerary.days.length} days)`}{' '}
                · <strong>Pace:</strong> {itinerary.prefs.pace} · <strong>Budget:</strong> {itinerary.prefs.budgetTier} ·{' '}
                <strong>Interests:</strong> {itinerary.prefs.interests.join(', ') || 'General'}
              </p>
            </div>
            <div className="kp-summary-actions">
              <button type="button" className="button button-green" onClick={handleSaveTrip}>
                <Bookmark size={15} /> Save Trip
              </button>
              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  setItinerary(null)
                  setStep(0)
                }}
              >
                Start New Trip
              </button>
            </div>
          </div>

          {itinerary.durationWarning && (
            <div className="kp-warning-banner">
              <Compass size={19} />
              <div>
                <strong>Duration Advisory:</strong> {itinerary.durationWarning.message}
              </div>
              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  const next = { ...itinerary.prefs, days: itinerary.durationWarning!.suggestedDays }
                  setPrefs(next)
                  buildPlan(next)
                }}
              >
                Extend to {itinerary.durationWarning.suggestedDays} days
              </button>
            </div>
          )}

          {/* Quick Editing & Optimization Bar */}
          <div className="kp-edit-bar">
            <span>Quick adjustments:</span>
            <button type="button" onClick={addRestDay}>+ Add rest day</button>
            <button type="button" onClick={() => applyQuickOptimization('cheaper')}>Make trip cheaper</button>
            <button type="button" onClick={() => applyQuickOptimization('upgradeStay')}>Upgrade stay</button>
            <button type="button" onClick={() => applyQuickOptimization('hiddenGems')}>Add hidden gems</button>
            <button type="button" onClick={() => applyQuickOptimization('localFood')}>Local food focus</button>
            <button type="button" onClick={() => applyQuickOptimization('fewerDest')}>Fewer destinations</button>
          </div>

          {/* Interactive Map */}
          <PlannerMap itinerary={itinerary} />

          {/* Main Day-Wise + Budget Layout */}
          <div className="itinerary-layout" style={{ marginTop: '32px' }}>
            <div>
              {itinerary.days.map((day) => (
                <article className="itinerary-day kp-day-card" key={day.day}>
                  <div className="kp-day-header">
                    <div>
                      <span className="eyebrow">
                        DAY {day.day} {day.dateLabel ? `· ${day.dateLabel.toUpperCase()}` : ''} · {day.district.name.toUpperCase()}
                      </span>
                      <h2>{day.title}</h2>
                      <small className="kp-muted">
                        Est. day travel: ~{day.dayDistanceKm} km ({formatDuration(day.dayTravelMinutes)})
                      </small>
                    </div>
                    <div className="kp-day-actions">
                      <button type="button" onClick={() => makeDayRelaxed(day.day)} title="Make day more relaxed">
                        Relax day
                      </button>
                      <button type="button" onClick={() => regenerateDay(day.day)} title="Regenerate this day">
                        <RefreshCw size={12} /> Regenerate
                      </button>
                      <button type="button" onClick={() => setAddingToDay(addingToDay === day.day ? null : day.day)}>
                        <Plus size={12} /> Add stop
                      </button>
                    </div>
                  </div>

                  {addingToDay === day.day && (
                    <div className="kp-add-box">
                      <input
                        placeholder="Search any Karnataka attraction to add to this day…"
                        value={addSearch}
                        onChange={(e) => setAddSearch(e.target.value)}
                      />
                      <div className="kp-add-results">
                        {KA_ATTRACTIONS.filter((a) => {
                          const q = addSearch.toLowerCase()
                          return !q
                            ? a.districtSlug === day.district.slug
                            : `${a.name} ${a.locality} ${a.districtSlug}`.toLowerCase().includes(q)
                        })
                          .slice(0, 6)
                          .map((attr) => (
                            <button
                              type="button"
                              key={attr.id}
                              onClick={() => addAttractionToDay(day.day, attr)}
                            >
                              <span>{attr.name} ({attr.category})</span>
                              <Plus size={13} />
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  {day.slots.length === 0 ? (
                    <div className="kp-rest-notice">
                      <p>Open / relaxed day in {day.district.name}. Enjoy unhurried café visits, local markets, or click “+ Add stop” to schedule an attraction.</p>
                    </div>
                  ) : (
                    <div className="kp-slots">
                      {day.slots.map((slot, sIdx) => (
                        <div className="kp-slot" key={slot.id}>
                          <div className="kp-slot-photo">
                            <img
                              src={slot.attraction.image}
                              alt={slot.attraction.name}
                              onError={(e) => {
                                e.currentTarget.src = `/images/districts/${slot.attraction.districtSlug}.jpg`
                              }}
                            />
                          </div>
                          <div className="kp-slot-content">
                            <div className="kp-slot-top">
                              <span className="kp-period-pill">
                                {slot.period} · {slot.timeLabel}
                                {slot.isSunriseSpot ? ' (Sunrise)' : slot.isSunsetSpot ? ' (Sunset)' : ''}
                              </span>
                              <span className={`ka-attraction-badge ${slot.attraction.isHiddenGem ? 'hidden-gem' : 'popular'}`}>
                                {slot.attraction.isHiddenGem ? '✦ Hidden Gem' : slot.attraction.category}
                              </span>
                            </div>
                            <h3>{slot.attraction.name}</h3>
                            <p>{slot.attraction.shortDescription}</p>
                            <p className="kp-why"><strong>Why visit:</strong> {slot.whyVisit}</p>
                            <div className="kp-slot-meta">
                              <span><Clock size={12} /> {slot.durationLabel}</span>
                              <span><Car size={12} /> {slot.travelDirection}</span>
                            </div>
                            <div className="kp-slot-controls">
                              <a
                                className="ka-maps-link"
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(slot.attraction.mapsQuery)}`}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <MapPin size={12} /> Directions <ExternalLink size={11} />
                              </a>
                              <button type="button" onClick={() => moveSlot(day.day, sIdx, -1)} disabled={sIdx === 0} aria-label="Move up">
                                <ArrowUp size={12} />
                              </button>
                              <button type="button" onClick={() => moveSlot(day.day, sIdx, 1)} disabled={sIdx === day.slots.length - 1} aria-label="Move down">
                                <ArrowDown size={12} />
                              </button>
                              <button type="button" onClick={() => replaceSlot(day.day, slot.id, day.district.slug)}>
                                Replace
                              </button>
                              <button type="button" onClick={() => removeSlot(day.day, slot.id)}>
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Meals & Local Food */}
                  <div className="kp-day-subbox">
                    <div className="kp-subbox-title">
                      <Utensils size={15} />
                      <strong>Food & Meal Suggestions ({itinerary.prefs.dietary})</strong>
                      <a href={day.meals.searchUrl} target="_blank" rel="noreferrer">
                        Find nearby restaurants <ExternalLink size={11} />
                      </a>
                    </div>
                    <ul className="kp-meal-list">
                      <li><strong>Breakfast:</strong> {day.meals.breakfast}</li>
                      <li><strong>Lunch:</strong> {day.meals.lunch}</li>
                      <li><strong>Evening Snack:</strong> {day.meals.snack}</li>
                      <li><strong>Dinner:</strong> {day.meals.dinner}</li>
                    </ul>
                  </div>

                  {/* Stay Recommendation */}
                  <div className="kp-day-subbox">
                    <div className="kp-subbox-title">
                      <Home size={15} />
                      <strong>Recommended Stay Area: {day.stay.areaName}</strong>
                      <a href={day.stay.bookingSearchUrl} target="_blank" rel="noreferrer">
                        Search stays <ExternalLink size={11} />
                      </a>
                    </div>
                    <p>
                      {day.stay.reason} <strong>Type:</strong> {day.stay.stayType} · <strong>Est. range:</strong> {day.stay.approxNightlyRange} ·{' '}
                      <strong>Next day:</strong> {day.stay.distanceToNextDay}
                    </p>
                  </div>

                  {day.notes.length > 0 && (
                    <p className="kp-muted" style={{ marginTop: '8px' }}>
                      {day.notes.join(' ')}
                    </p>
                  )}
                </article>
              ))}

              {/* Transport Mode Details */}
              <section className="kp-transport-card">
                <span className="eyebrow">TRANSPORTATION PLAN · {itinerary.transportSummary.mode.toUpperCase()}</span>
                <h3>{itinerary.transportSummary.headline}</h3>
                <p>{itinerary.transportSummary.fuelNote}</p>
                <p><strong>Stops & Transfers:</strong> {itinerary.transportSummary.stopsNote}</p>
                <p><strong>Tolls & Rules:</strong> {itinerary.transportSummary.tollNote}</p>
                <p><strong>Safety Note:</strong> {itinerary.transportSummary.safetyNote}</p>
                {itinerary.transportSummary.mixedPlanSteps && (
                  <ul className="kp-meal-list">
                    {itinerary.transportSummary.mixedPlanSteps.map((st) => <li key={st}>{st}</li>)}
                  </ul>
                )}
                <div className="kp-hub-links">
                  {itinerary.transportSummary.stationsOrHubs.map((hub) => (
                    <a key={hub.label} href={hub.url} target="_blank" rel="noreferrer" className="kp-hub-pill">
                      <span><strong>{hub.label}:</strong> {hub.detail}</span>
                      <span>{hub.linkLabel} <ExternalLink size={11} /></span>
                    </a>
                  ))}
                </div>
                <small className="kp-muted">{itinerary.transportSummary.disclaimer}</small>
              </section>
            </div>

            {/* Budget Calculator Sidebar */}
            <aside className="budget-panel">
              <p className="eyebrow">ESTIMATED, NOT A QUOTE</p>
              <h3><Wallet size={18} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Budget Breakdown</h3>
              <strong className="budget-total">₹{itinerary.budget.total.toLocaleString('en-IN')}</strong>
              <p>
                ₹{itinerary.budget.perPerson.toLocaleString('en-IN')} / person · ₹{itinerary.budget.perDay.toLocaleString('en-IN')} / day
              </p>

              {itinerary.budget.targetBudget !== null && (
                <div className={`kp-budget-compare ${itinerary.budget.difference! >= 0 ? 'ok' : 'over'}`}>
                  Target: ₹{itinerary.budget.targetBudget.toLocaleString('en-IN')} —{' '}
                  {itinerary.budget.difference! >= 0
                    ? `₹${itinerary.budget.difference!.toLocaleString('en-IN')} under budget`
                    : `₹${Math.abs(itinerary.budget.difference!).toLocaleString('en-IN')} over budget`}
                </div>
              )}

              <ul>
                <li><span>Accommodation ({itinerary.prefs.includeAccommodation ? itinerary.prefs.accommodation : 'Excluded'})</span><strong>₹{itinerary.budget.accommodation.toLocaleString('en-IN')}</strong></li>
                <li><span>Transport / Rentals</span><strong>₹{itinerary.budget.transport.toLocaleString('en-IN')}</strong></li>
                <li><span>Fuel / Intercity Fares</span><strong>₹{itinerary.budget.fuelOrFares.toLocaleString('en-IN')}</strong></li>
                <li><span>Food & Dining</span><strong>₹{itinerary.budget.food.toLocaleString('en-IN')}</strong></li>
                <li><span>Tickets & Activities</span><strong>₹{itinerary.budget.ticketsAndActivities.toLocaleString('en-IN')}</strong></li>
                <li><span>Shopping & Misc</span><strong>₹{itinerary.budget.shoppingAndMisc.toLocaleString('en-IN')}</strong></li>
              </ul>

              <label className="form-field" style={{ marginBottom: '10px' }}>
                Switch transport
                <select
                  value={itinerary.prefs.transport}
                  onChange={(e) => {
                    const next = { ...itinerary.prefs, transport: e.target.value as TransportMode }
                    setPrefs(next)
                    setItinerary(recalculateItineraryMetrics({ ...itinerary, prefs: next }))
                  }}
                >
                  {TRANSPORT_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>

              <button type="button" className="button button-outline" onClick={() => applyQuickOptimization('cheaper')}>
                Find cheaper options
              </button>
              <button type="button" className="button button-outline" onClick={() => applyQuickOptimization('upgradeStay')}>
                Upgrade accommodation
              </button>
              <button type="button" className="button button-green" onClick={handleSaveTrip}>
                Save this itinerary
              </button>
              <small style={{ marginTop: '10px' }}>
                All prices, fuel costs, and stay ranges are planning estimates—not live quotes or guaranteed availability.
              </small>
            </aside>
          </div>
        </div>
      )}
    </div>
  )
}

function PageIntroInline({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}
