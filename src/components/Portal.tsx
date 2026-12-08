'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  Download,
  Heart,
  Map as MapIcon,
  MapPin,
  Menu,
  Mountain,
  Plus,
  Route,
  Search,
  SlidersHorizontal,
  Sprout,
  TrainFront,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import { createContext, useContext, useEffect, useState } from 'react'
import { KA_DISTRICTS, KA_ATTRACTIONS, getDistrictAttractions, getAttractionCount, type KADistrict, type KAAttraction, type KACategory } from '@/data/karnataka-districts'
import SmartPlanner from '@/components/SmartPlanner'
import AccountPortal from '@/components/AccountPortal'
import BusinessPortal from '@/components/BusinessPortal'
import AdminPortal from '@/components/AdminPortal'
import { useSupabaseAuth } from '@/components/SupabaseAuthProvider'
import shapes from '@/data/district-map.json'
import type { TourismAttraction, TourismData } from '@/lib/tourism-data'
import { accountAction, deleteItinerary, listMyItineraries, logoutAction, renameItinerary, saveItinerary, syncSavedDestination, type ActionResult, type ItinerarySummary } from '@/app/(frontend)/actions'
import { useActionState } from 'react'

type TravelContextValue = {
  saved: string[]
  toggleSave: (id: string) => void
  trip: string[]
  addToTrip: (name: string) => void
  notify: (message: string) => void
}

const TravelContext = createContext<TravelContextValue>({
  saved: [],
  toggleSave: () => undefined,
  trip: [],
  addToTrip: () => undefined,
  notify: () => undefined,
})

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Karnataka, home">
      <span className="brand-mark"><Mountain size={26} strokeWidth={1.5} /><span /></span>
      <span>Karnataka<span className="brand-sub">MANY WORLDS. ONE JOURNEY.</span></span>
    </Link>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const { user, profile, savedPlaces, toggleSavedPlace } = useSupabaseAuth()
  const [menu, setMenu] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  const [trip, setTrip] = useState<string[]>([])
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem('karnataka-saved') || '[]'))
      setTrip(JSON.parse(localStorage.getItem('karnataka-trip') || '[]'))
    } catch {
      setSaved([])
      setTrip([])
    }
  }, [])
  useEffect(() => { setMenu(false); window.scrollTo(0, 0) }, [path])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const effectiveSaved = user ? savedPlaces.map((p) => p.attraction_id) : saved

  const toggleSave = (id: string) => {
    const kaMatch = KA_ATTRACTIONS.find((a) => a.id === id)
    if (!user) {
      setToast('Sign in on the Account page to save places across devices.')
      router.push('/account')
      return
    }
    if (kaMatch) {
      void toggleSavedPlace({
        attraction_id: kaMatch.id,
        attraction_name: kaMatch.name,
        district_slug: kaMatch.districtSlug,
        image_url: kaMatch.image,
        category: kaMatch.category,
      }).then((res) => setToast(res.message))
    } else {
      void syncSavedDestination(id, !effectiveSaved.includes(id)).then((result) => {
        setToast(result.message)
      })
    }
  }
  const addToTrip = (name: string) => {
    setTrip((current) => {
      const next = current.includes(name) ? current : [...current, name]
      localStorage.setItem('karnataka-trip', JSON.stringify(next))
      return next
    })
    setToast(`${name} added to your trip.`)
  }
  const nav = [
    ['/', 'Home'],
    ['/explore', 'Explore Karnataka'],
    ['/plan', 'Plan a Trip'],
    ['/routes', 'Find Routes'],
    ['/hidden-gems', 'Hidden Gems'],
    ['/culture', 'Culture & Experiences'],
  ]
  const accountLabel = user
    ? (profile?.full_name?.split(' ')[0] || user.email?.split('@')[0] || 'Account')
    : 'Account'
  return (
    <TravelContext.Provider value={{ saved: effectiveSaved, toggleSave, trip, addToTrip, notify: setToast }}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav aria-label="Main navigation" className={menu ? 'navigation open' : 'navigation'}>
            {nav.map(([href, label]) => (
              <Link className={path === href ? 'active' : ''} href={href} key={href}>{label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link href="/saved" className="header-save" aria-label={`Saved places, ${effectiveSaved.length}`}>
              <Heart size={19} />{effectiveSaved.length > 0 && <span>{effectiveSaved.length}</span>}
            </Link>
            <Link className="sign-in" href="/account"><UserRound size={16} /><span>{accountLabel}</span></Link>
            <button className="menu-button" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div><Brand /><p>A local lens on Karnataka.<br />Find your places. Make your own journey.</p><span className="footer-caption">Smart Local Tourism Business Portal</span></div>
          <div><h3>Find your Karnataka</h3><Link href="/explore">Explore destinations</Link><Link href="/map">District map</Link><Link href="/hidden-gems">Hidden gems</Link><Link href="/culture">Culture & experiences</Link></div>
          <div><h3>Make a plan</h3><Link href="/plan">Plan your trip</Link><Link href="/routes">Find a route</Link><Link href="/saved">Your saved places</Link><Link href="/businesses">Local businesses</Link></div>
          <div className="footer-local"><p className="eyebrow">ROOTED IN LOCAL</p><h3>Good journeys start<br />with local people.</h3><Link href="/businesses">Explore local initiatives <ArrowRight size={16} /></Link></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Karnataka Travel Guide</span><span>Made for the curious. Travel responsibly.</span><div><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </footer>
      {toast && <div className="toast" role="status">{toast}<button onClick={() => setToast('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
    </TravelContext.Provider>
  )
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>
}

function DestinationCard({ place }: { place: TourismAttraction }) {
  const { saved, toggleSave } = useContext(TravelContext)
  const isSaved = saved.includes(place.id)
  return (
    <article className="destination-card">
      <div className="destination-image">
        <Link href={`/destinations/${place.slug}`}>
          <Image src={place.image.url} alt={place.image.alt} width={place.image.width} height={place.image.height} sizes="(max-width: 720px) 100vw, 33vw" />
        </Link>
        <span className="image-tag">{place.hidden ? 'Hidden gem' : place.category.name}</span>
        <button className={`save-button ${isSaved ? 'is-saved' : ''}`} aria-label={`${isSaved ? 'Unsave' : 'Save'} ${place.name}`} onClick={() => toggleSave(place.id)}>
          <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="destination-meta"><span><MapPin size={12} />{place.district.name}</span><Link href={`/destinations/${place.slug}`}><ArrowRight size={20} /></Link></div>
      <h3><Link href={`/destinations/${place.slug}`}>{place.name}</Link></h3>
      <p>{place.shortDescription}</p>
    </article>
  )
}

function Home({ data }: { data: TourismData }) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const featured = data.attractions.filter((item) => ['iconic', 'popular'].includes(item.popularity)).slice(0, 4)
  return (
    <>
      <section className="hero">
        <Image className="hero-photo" src="/images/hampi.jpg" alt="The stone chariot at Hampi" width={2200} height={1467} priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-content"><p className="hero-eyebrow"><span /> A TRAVEL GUIDE TO KARNATAKA</p><h1>Find your kind<br />of <em>Karnataka.</em></h1><p className="hero-description">Ancient stories. Wild green hills. A quieter stretch of coast.<br />There’s a Karnataka that feels like you. Let’s find it.</p><Link className="hero-explore" href="/explore">Let curiosity lead the way <ArrowRight size={18} /></Link></div>
        <div className="hero-location"><MapPin size={16} /><span>HAMPI, VIJAYANAGARA<small>A kingdom of stories, set in stone.</small></span></div>
      </section>
      <div className="container journey-search-wrap">
        <div className="journey-search">
          <form className="hero-search-field" onSubmit={(event) => { event.preventDefault(); router.push(`/explore?q=${encodeURIComponent(query)}`) }}>
            <Search size={23} /><div><label htmlFor="hero-search">Where would you like to go?</label><input id="hero-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Hampi, a district or an interest..." /></div><button type="submit" aria-label="Search destinations"><ArrowRight size={21} /></button>
          </form>
          <Link className="search-path" href="/plan"><span className="search-path-icon"><CalendarDays size={22} /></span><span><strong>Plan my whole trip</strong><small>From dates and budget to a day-wise plan</small></span><ArrowRight size={19} /></Link>
          <Link className="search-path" href="/routes"><span className="search-path-icon route"><Route size={23} /></span><span><strong>I know where I’m going</strong><small>Compare ways to get there</small></span><ArrowRight size={19} /></Link>
        </div>
        <div className="search-footnote"><Sprout size={14} /><span>Thoughtful journeys. Local discoveries. A little less ordinary.</span><span className="search-footnote-right">124 places across all 31 districts.</span></div>
      </div>
      <section className="district-section" id="districts"><div className="container"><div className="section-heading"><div><p className="eyebrow">A STATE OF MANY POSSIBILITIES</p><h2>31 districts. Endless discoveries.</h2><p className="section-description">Every district has real places to explore. Pick one on the map and find yours.</p></div><Link href="/map" className="map-full-link"><MapIcon size={16} />Open full map<ArrowRight size={15} /></Link></div><DistrictExplorer data={data} /></div></section>
      <section className="section container"><div className="section-heading"><div><p className="eyebrow">THE PLACES THAT STAY WITH YOU</p><h2>Start with somewhere special.</h2></div><Link className="text-link" href="/explore">View all destinations <ArrowRight size={17} /></Link></div><div className="destination-grid home-grid">{featured.map((place) => <DestinationCard place={place} key={place.id} />)}</div></section>
      <section className="hidden-section container"><div className="hidden-photo"><Image src="/images/yana.jpg" alt="Forest and rock formations at Yana" width={1200} height={800} /><span><MapPin size={14} />Yana, Uttara Kannada</span></div><div className="hidden-copy"><p className="eyebrow">TAKE THE ROAD LESS EXPECTED</p><h2>Good things happen<br />off the beaten path.</h2><p>Discover 31 carefully classified lesser-known places—one starting point in every Karnataka district.</p><Link className="text-link" href="/hidden-gems">Find your hidden gem <ArrowRight size={17} /></Link></div></section>
      <section className="plan-banner container"><Compass size={50} className="plan-banner-icon" /><div><p className="eyebrow">A LITTLE PLANNING. A LOT OF POSSIBILITY.</p><h2>Your next chapter starts here.</h2><p>Tell us what you love. We’ll build a realistic regional starting point.</p></div><Link className="button button-ivory" href="/plan">Let’s plan a trip <ArrowRight size={18} /></Link></section>
      <div className="local-strip container"><span><Sprout size={20} /><strong>Travel local. Make a difference.</strong> Leave room for the people and places along the way.</span></div>
    </>
  )
}

function DistrictExplorer({ data: _data, expanded = false }: { data: TourismData; expanded?: boolean }) {
  const [selected, setSelected] = useState('Kodagu')
  const [query, setQuery] = useState('')
  const normalizedSelected = selected === 'Chamarajanagara' ? 'Chamarajanagar' : selected
  const district = KA_DISTRICTS.find((item) => item.name === normalizedSelected)
  const places = district ? getDistrictAttractions(district.slug) : []
  return (
    <div className={`district-explorer ${expanded ? 'expanded' : ''}`}>
      <div className="map-side">
        <div className="map-toolbar"><label className="district-search"><Search size={16} /><input aria-label="Find a district" placeholder="Find a district" value={query} onChange={(event) => setQuery(event.target.value)} /></label><span className="reset-map">{KA_DISTRICTS.length} districts</span></div>
        {query && <div className="district-suggestions">{KA_DISTRICTS.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())).map((item) => <button key={item.slug} onClick={() => { setSelected(item.name); setQuery('') }}>{item.name}<ArrowRight size={14} /></button>)}</div>}
        <div className="map-canvas"><span className="map-sea">ARABIAN<br />SEA</span><svg className="karnataka-map" viewBox="0 0 480 650" aria-label="Interactive Karnataka district map">
          {shapes.map((shape, index) => {
            const shapeNorm = shape.name === 'Chamarajanagara' ? 'Chamarajanagar' : shape.name
            const isSelected = normalizedSelected === shapeNorm
            return <path key={shape.name} d={shape.path} className={`district-path shade-${index % 5} ${isSelected ? 'selected' : ''}`} role="button" tabIndex={0} aria-label={`Select ${shape.name}`} onClick={() => setSelected(shapeNorm)} onKeyDown={(event) => { if (event.key === 'Enter') setSelected(shapeNorm) }}><title>{shape.name}</title></path>
          })}
          {shapes.map((shape) => {
            const shapeNorm = shape.name === 'Chamarajanagara' ? 'Chamarajanagar' : shape.name
            const isSelected = normalizedSelected === shapeNorm
            return <text key={`${shape.name}-label`} x={shape.center[0]} y={shape.center[1]} textAnchor="middle" className={isSelected ? 'map-label selected' : 'map-label'}>{shape.name.replace('Bengaluru Rural', 'B. Rural').replace('Bengaluru Urban', 'Bengaluru').replace('Dakshina Kannada', 'D. Kannada')}</text>
          })}
        </svg></div>
        <p className="map-data-note">Map geometry uses historical 2011 boundaries (30 districts). Vijayanagara is included in district search and discovery data.</p>
      </div>
      <aside className="district-panel">{district ? <><div className="district-panel-image"><img src={district.image} alt={district.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div><div className="district-panel-content"><span className="eyebrow">{district.region}</span><h3>{district.name}</h3><p>{district.description}</p><div className="district-highlights"><span><MapPin size={15} />{places.length} places to explore</span></div><div className="district-place-chips">{places.map((place) => <Link href={`/districts/${district.slug}`} key={place.id}>{place.name}</Link>)}</div><Link className="button button-green full-width" href={`/districts/${district.slug}`}>Explore {district.name}<ArrowRight size={17} /></Link></div></> : <div className="district-empty"><MapPin size={32} /><h3>Choose a district</h3></div>}</aside>
    </div>
  )
}

// ─── Karnataka District Explorer (static data) ───────────────────────────────

function KAAttractionCard({ place }: { place: KAAttraction }) {
  const { saved, toggleSave } = useContext(TravelContext)
  const isSaved = saved.includes(place.id)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`
  const categoryColors: Record<string, string> = {
    Historical: '#f0f3f9', Temple: '#fdf2e9', Fort: '#fdf2e9', Waterfall: '#e8f4fd',
    Beach: '#e8f4fd', 'Hill Station': '#edf2e5', 'Nature & Wildlife': '#edf2e5',
    Museum: '#f9f0fb', 'Park & Garden': '#edf2e5', Trek: '#edf2e5', Lake: '#e8f4fd',
    Heritage: '#f0f3f9', Cultural: '#fdf2e9', Adventure: '#fff3e0', Viewpoint: '#edf2e5', Cave: '#f0f3f9',
  }
  const bgColor = categoryColors[place.category] || '#f0f3f9'
  return (
    <div className="ka-attraction-card">
      <div className="ka-attraction-image">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = `/images/districts/${place.districtSlug}.jpg` }}
        />
        <div className="ka-attraction-badges">
          {place.isHiddenGem && <span className="ka-attraction-badge hidden-gem">✦ Hidden Gem</span>}
          {!place.isHiddenGem && place.popularity === 'iconic' && <span className="ka-attraction-badge popular">★ Iconic</span>}
          {!place.isHiddenGem && place.popularity === 'popular' && <span className="ka-attraction-badge popular">◆ Popular</span>}
        </div>
        <button
          type="button"
          className={`save-button ${isSaved ? 'is-saved' : ''}`}
          aria-label={`${isSaved ? 'Remove' : 'Save'} ${place.name}`}
          onClick={() => toggleSave(place.id)}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="ka-attraction-body">
        <span className="ka-attraction-badge category" style={{ background: bgColor }}>{place.category}</span>
        <h3 className="ka-attraction-name">{place.name}</h3>
        <p className="ka-attraction-desc">{place.shortDescription}</p>
        <div className="ka-attraction-footer">
          <span className="ka-attraction-locality"><MapPin size={12} />{place.locality}</span>
          <a className="ka-maps-link" href={mapsUrl} target="_blank" rel="noreferrer"><MapPin size={12} />Maps<ArrowRight size={12} /></a>
        </div>
      </div>
    </div>
  )
}

function KADistrictDetail({ district, onBack }: { district: KADistrict; onBack: () => void }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<KACategory | ''>('')
  const [popularityFilter, setPopularityFilter] = useState<'popular' | 'hidden' | ''>('')
  const [sort, setSort] = useState<'popularity' | 'alphabetical'>('popularity')

  const allAttractions = getDistrictAttractions(district.slug)
  const categories = [...new Set(allAttractions.map(a => a.category))] as KACategory[]

  const filtered = allAttractions.filter(a => {
    const haystack = `${a.name} ${a.locality} ${a.category} ${a.shortDescription}`.toLowerCase()
    const matchSearch = !search || haystack.includes(search.toLowerCase())
    const matchCategory = !category || a.category === category
    const matchPopularity = popularityFilter === 'popular'
      ? !a.isHiddenGem && (a.popularity === 'iconic' || a.popularity === 'popular')
      : popularityFilter === 'hidden'
      ? a.isHiddenGem
      : true
    return matchSearch && matchCategory && matchPopularity
  }).sort((a, b) => sort === 'alphabetical'
    ? a.name.localeCompare(b.name)
    : ['iconic', 'popular', 'regional', 'lesser-known'].indexOf(a.popularity) - ['iconic', 'popular', 'regional', 'lesser-known'].indexOf(b.popularity)
  )

  return (
    <div className="container page-content">
      <button className="ka-back-btn" onClick={onBack}><ArrowLeft size={16} />All Districts</button>
      <div className="ka-district-hero">
        <img
          src={district.image}
          alt={district.name}
          onError={(e) => { e.currentTarget.src = '/images/hampi.jpg' }}
        />
        <div className="ka-district-hero-overlay" />
        <div className="ka-district-hero-content">
          <span className="ka-district-hero-region">{district.region}</span>
          <h1>{district.name}</h1>
          <p>{district.tagline}</p>
        </div>
      </div>
      <p className="ka-district-intro">{district.description}</p>

      <div className="discovery-filters" style={{ marginTop: '24px' }}>
        <form className="search-input" onSubmit={e => e.preventDefault()}>
          <Search size={19} />
          <input
            aria-label="Search places"
            placeholder="Search attractions in this district…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>
        <label className="select-field">
          <SlidersHorizontal size={16} />
          <select value={category} onChange={e => setCategory(e.target.value as KACategory | '')}>
            <option value="">All categories</option>
            {categories.map(c => <option value={c} key={c}>{c}</option>)}
          </select>
        </label>
        <label className="select-field">
          <SlidersHorizontal size={16} />
          <select value={sort} onChange={e => setSort(e.target.value as 'popularity' | 'alphabetical')}>
            <option value="popularity">Popularity</option>
            <option value="alphabetical">Name A–Z</option>
          </select>
        </label>
      </div>
      <div className="filter-tabs">
        <button className={popularityFilter === '' ? 'active' : ''} onClick={() => setPopularityFilter('')}>All places</button>
        <button className={popularityFilter === 'popular' ? 'active' : ''} onClick={() => setPopularityFilter('popular')}>⭐ Popular</button>
        <button className={popularityFilter === 'hidden' ? 'active' : ''} onClick={() => setPopularityFilter('hidden')}>✦ Hidden Gems</button>
      </div>

      <div className="results-meta">
        <span>{filtered.length} of {allAttractions.length} attractions in {district.name}</span>
        {(search || category || popularityFilter) && (
          <button onClick={() => { setSearch(''); setCategory(''); setPopularityFilter('') }}>Clear filters <X size={14} /></button>
        )}
      </div>

      {filtered.length > 0
        ? <div className="ka-attraction-grid">{filtered.map(a => <KAAttractionCard place={a} key={a.id} />)}</div>
        : <div className="empty-state"><Search size={34} /><h2>No matches</h2><p>Try a different search or clear the filters.</p></div>
      }
    </div>
  )
}

type ExploreFilters = {
  search: string
  district: string
  category: KACategory | ''
  popularity: 'popular' | 'hidden' | ''
  sort: 'popularity' | 'alphabetical'
}

const ALL_KA_CATEGORIES = [...new Set(KA_ATTRACTIONS.map(a => a.category))].sort() as KACategory[]

function KADistrictGrid({
  filters,
  setFilters,
  onSelect,
}: {
  filters: ExploreFilters
  setFilters: React.Dispatch<React.SetStateAction<ExploreFilters>>
  onSelect: (d: KADistrict) => void
}) {
  const q = filters.search.trim().toLowerCase()
  const hasPlaceFilters = Boolean(q || filters.district || filters.category || filters.popularity)

  const matchingAttractions = KA_ATTRACTIONS.filter(a => {
    const dist = KA_DISTRICTS.find(d => d.slug === a.districtSlug)
    const haystack = `${a.name} ${a.locality} ${a.category} ${a.shortDescription} ${dist?.name || ''} ${dist?.region || ''}`.toLowerCase()
    const matchSearch = !q || haystack.includes(q)
    const matchDistrict = !filters.district || a.districtSlug === filters.district
    const matchCategory = !filters.category || a.category === filters.category
    const matchPop =
      filters.popularity === 'popular'
        ? !a.isHiddenGem && (a.popularity === 'iconic' || a.popularity === 'popular')
        : filters.popularity === 'hidden'
        ? a.isHiddenGem
        : true
    return matchSearch && matchDistrict && matchCategory && matchPop
  }).sort((a, b) =>
    filters.sort === 'alphabetical'
      ? a.name.localeCompare(b.name)
      : ['iconic', 'popular', 'regional', 'lesser-known'].indexOf(a.popularity) -
        ['iconic', 'popular', 'regional', 'lesser-known'].indexOf(b.popularity)
  )

  const matchingDistrictSlugs = new Set(matchingAttractions.map(a => a.districtSlug))

  const filteredDistricts = KA_DISTRICTS.filter(d => {
    if (filters.district && d.slug !== filters.district) return false
    if (!q && !filters.category && !filters.popularity) return true
    const districtMatch = q && (d.name.toLowerCase().includes(q) || d.region.toLowerCase().includes(q) || d.description.toLowerCase().includes(q))
    return Boolean(districtMatch || matchingDistrictSlugs.has(d.slug))
  }).sort((a, b) =>
    filters.sort === 'alphabetical'
      ? a.name.localeCompare(b.name)
      : KA_DISTRICTS.indexOf(a) - KA_DISTRICTS.indexOf(b)
  )

  const clearAll = () => setFilters({ search: '', district: '', category: '', popularity: '', sort: 'popularity' })

  return (
    <div className="container page-content">
      <PageIntro
        eyebrow="EXPLORE BY DISTRICT"
        title="Discover Karnataka, one district at a time."
        description="All 31 districts, each with its own character. Search places or choose a district to explore its attractions and hidden gems."
      />

      <div className="discovery-filters" style={{ marginBottom: '8px' }}>
        <form className="search-input" onSubmit={e => e.preventDefault()}>
          <Search size={19} />
          <input
            aria-label="Search districts or tourist places"
            placeholder="Search tourist place, district, or region…"
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          />
        </form>
        <label className="select-field">
          <MapPin size={16} />
          <select
            aria-label="Filter by district"
            value={filters.district}
            onChange={e => setFilters(f => ({ ...f, district: e.target.value }))}
          >
            <option value="">All 31 districts</option>
            {KA_DISTRICTS.map(d => (
              <option value={d.slug} key={d.slug}>{d.name}</option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <SlidersHorizontal size={16} />
          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={e => setFilters(f => ({ ...f, category: e.target.value as KACategory | '' }))}
          >
            <option value="">All categories</option>
            {ALL_KA_CATEGORIES.map(c => (
              <option value={c} key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <SlidersHorizontal size={16} />
          <select
            aria-label="Sort results"
            value={filters.sort}
            onChange={e => setFilters(f => ({ ...f, sort: e.target.value as 'popularity' | 'alphabetical' }))}
          >
            <option value="popularity">Popularity</option>
            <option value="alphabetical">Name A–Z</option>
          </select>
        </label>
      </div>

      <div className="filter-tabs">
        <button className={filters.popularity === '' ? 'active' : ''} onClick={() => setFilters(f => ({ ...f, popularity: '' }))}>All places</button>
        <button className={filters.popularity === 'popular' ? 'active' : ''} onClick={() => setFilters(f => ({ ...f, popularity: 'popular' }))}>⭐ Popular</button>
        <button className={filters.popularity === 'hidden' ? 'active' : ''} onClick={() => setFilters(f => ({ ...f, popularity: 'hidden' }))}>✦ Hidden Gems</button>
      </div>

      <div className="results-meta">
        <span>
          {filteredDistricts.length} {filteredDistricts.length === 1 ? 'district' : 'districts'}
          {hasPlaceFilters ? ` · ${matchingAttractions.length} matching attractions` : ` · ${KA_ATTRACTIONS.length} attractions`}
        </span>
        {(hasPlaceFilters || filters.sort !== 'popularity') && (
          <button onClick={clearAll}>Clear filters <X size={14} /></button>
        )}
      </div>

      {filteredDistricts.length > 0 ? (
        <div className="ka-district-grid">
          {filteredDistricts.map(district => (
            <div className="ka-district-card" key={district.slug} onClick={() => onSelect(district)} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') onSelect(district) }}>
              <div className="ka-district-card-image">
                <img
                  src={district.image}
                  alt={district.name}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.src = '/images/hampi.jpg' }}
                />
              </div>
              <div className="ka-district-card-body">
                <div className="ka-district-card-region">{district.region}</div>
                <div className="ka-district-card-name">{district.name}</div>
                <p className="ka-district-card-desc">{district.description}</p>
                <div className="ka-district-card-footer">
                  <span className="ka-district-card-count"><MapPin size={12} />{getAttractionCount(district.slug)} attractions</span>
                  <span className="ka-district-card-btn">Explore District <ArrowRight size={13} /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state"><Search size={34} /><h2>No districts match.</h2><p>Try a different search or clear the filters.</p></div>
      )}

      {hasPlaceFilters && (
        <section style={{ marginTop: '48px' }}>
          <div className="section-heading">
            <span className="eyebrow">MATCHING TOURIST PLACES</span>
            <h2>{matchingAttractions.length} {matchingAttractions.length === 1 ? 'place' : 'places'} found</h2>
          </div>
          {matchingAttractions.length > 0 ? (
            <div className="ka-attraction-grid">
              {matchingAttractions.map(a => <KAAttractionCard place={a} key={a.id} />)}
            </div>
          ) : (
            <div className="empty-state"><Search size={34} /><h2>A different path, perhaps?</h2><p>No attractions match these filters.</p></div>
          )}
        </section>
      )}
    </div>
  )
}

function HiddenGems() {
  const [hSearch, setHSearch] = useState('')
  const hiddenGems = KA_ATTRACTIONS.filter(a => a.isHiddenGem && (!hSearch || `${a.name} ${a.locality} ${a.districtSlug}`.toLowerCase().includes(hSearch.toLowerCase())))
  return (
    <div className="container page-content">
      <PageIntro eyebrow="A LITTLE LESS DISCOVERED" title="The quieter side of Karnataka." description="Genuine hidden gems — lesser-known spots across all 31 districts worth exploring." />
      <div className="discovery-filters">
        <form className="search-input" onSubmit={e => e.preventDefault()}>
          <Search size={19} />
          <input aria-label="Search hidden gems" placeholder="Search hidden gems…" value={hSearch} onChange={e => setHSearch(e.target.value)} />
        </form>
      </div>
      <div className="results-meta">
        <span>{hiddenGems.length} hidden gems across Karnataka</span>
        {hSearch && <button onClick={() => setHSearch('')}>Clear <X size={14} /></button>}
      </div>
      {hiddenGems.length > 0
        ? <div className="ka-attraction-grid">{hiddenGems.map(a => <KAAttractionCard place={a} key={a.id} />)}</div>
        : <div className="empty-state"><Search size={34} /><h2>No hidden gems match.</h2><p>Try a different search.</p></div>
      }
    </div>
  )
}

function Explore({ data: _data, hidden = false }: { data: TourismData; hidden?: boolean }) {
  const [selectedDistrict, setSelectedDistrict] = useState<KADistrict | null>(null)
  const [filters, setFilters] = useState<ExploreFilters>({
    search: '',
    district: '',
    category: '',
    popularity: '',
    sort: 'popularity',
  })

  if (hidden) return <HiddenGems />

  // District detail view
  if (selectedDistrict) {
    return <KADistrictDetail district={selectedDistrict} onBack={() => setSelectedDistrict(null)} />
  }

  // District grid (main explore view) — preserves filters when navigating back
  return <KADistrictGrid filters={filters} setFilters={setFilters} onSelect={setSelectedDistrict} />
}

function DestinationDetail({ place }: { place: TourismAttraction }) {
  const { saved, toggleSave, addToTrip, trip } = useContext(TravelContext)
  return (
    <div className="container page-content">
      <div className="breadcrumbs"><Link href="/explore">Explore Karnataka</Link><span>/</span><Link href={`/districts/${place.district.slug}`}>{place.district.name}</Link><span>/</span>{place.name}</div>
      <div className="detail-hero"><Image src={place.image.url} alt={place.image.alt} width={place.image.width} height={place.image.height} priority /><div><span className="eyebrow">{place.category.name} · {place.district.name}</span><h1>{place.name}</h1><p>{place.shortDescription}</p></div></div>
      <div className="detail-layout"><div><h2>A place worth the journey.</h2><p>{place.description}</p><h2>Why explore it</h2><p>{place.whyVisit}</p><div className="practical-grid"><div><h3>Plan your visit</h3><p><strong>Duration:</strong> {place.visitDuration}<br /><strong>Hours:</strong> {place.openingHours}<br /><strong>Fee:</strong> {place.entryFee}</p></div><div><h3>Best time</h3><p>{place.bestTime}</p></div></div><h2>Location & significance</h2><p>{place.address}<br />{place.significance}</p><h3>Sources</h3>{place.sources.map((source) => <a className="text-link" href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}<ArrowRight size={15} /></a>)}</div>
        <aside className="detail-actions"><p className="eyebrow">MAKE IT PART OF YOUR JOURNEY</p><h3>A little closer to {place.name}.</h3><button className="button button-green" onClick={() => addToTrip(place.name)}>{trip.includes(place.name) ? <Check size={17} /> : <Plus size={17} />}{trip.includes(place.name) ? 'Added to trip' : 'Add to my trip'}</button><button className="button button-outline" onClick={() => toggleSave(place.id)}><Heart size={17} fill={saved.includes(place.id) ? 'currentColor' : 'none'} />{saved.includes(place.id) ? 'Saved' : 'Save this place'}</button><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`} target="_blank" rel="noreferrer"><MapPin size={16} />Open in Google Maps<ArrowRight size={15} /></a><small>Maps open externally. Operational details labelled “not verified” should be confirmed before travel.</small></aside>
      </div>
    </div>
  )
}

type PlannerPrefs = {
  from: string; destinations: string[]; startDate: string; endDate: string; days: number; adults: number; children: number; budget: string; customBudget: string; interests: string[]; transport: string; pace: string; travellerType: string; notes: string
}

function Planner({ data }: { data: TourismData }) {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [prefs, setPrefs] = useState<PlannerPrefs>({ from: 'Bengaluru', destinations: [], startDate: '', endDate: '', days: 3, adults: 2, children: 0, budget: 'Moderate', customBudget: '', interests: ['Nature'], transport: 'Personal car', pace: 'Balanced', travellerType: 'Couple', notes: '' })
  const set = <K extends keyof PlannerPrefs>(key: K, value: PlannerPrefs[K]) => setPrefs((current) => ({ ...current, [key]: value }))
  const selected = data.attractions.filter((item) => prefs.destinations.includes(item.id))
  const targetDistrict = selected[0]?.district || data.districts.find((item) => item.name === 'Kodagu')!
  const interestMatches = data.attractions.filter((item) => item.district.id === targetDistrict.id && (prefs.interests.includes(item.category.name) || (prefs.interests.includes('Hidden gems') && item.hidden)))
  const candidates = [...selected, ...interestMatches, ...data.attractions.filter((item) => item.district.id === targetDistrict.id)].filter((item, index, all) => all.findIndex((other) => other.id === item.id) === index)
  const perDay = prefs.pace === 'Relaxed' ? 2 : prefs.pace === 'Fast-paced' ? 3 : 2
  const days = Array.from({ length: prefs.days }, (_, day) => candidates.slice(day * perDay, day * perDay + perDay))
  const dailyBase = prefs.budget === 'Budget-friendly' ? 1800 : prefs.budget === 'Premium' ? 6500 : 3400
  const travellers = prefs.adults + prefs.children
  const total = prefs.customBudget ? Number(prefs.customBudget) : dailyBase * prefs.days * Math.max(1, travellers)
  const savePlan = async () => {
    const plans = JSON.parse(localStorage.getItem('karnataka-itineraries') || '[]')
    plans.push({ id: Date.now(), title: `${targetDistrict.name} journey`, prefs, savedAt: new Date().toISOString() })
    localStorage.setItem('karnataka-itineraries', JSON.stringify(plans))
    const result = await saveItinerary({
      title: `${targetDistrict.name} journey`,
      startLocation: prefs.from,
      destinationIds: candidates.map((item) => item.id),
      days: prefs.days,
      adults: prefs.adults,
      children: prefs.children,
      budgetStyle: prefs.budget as 'Budget-friendly' | 'Moderate' | 'Premium' | 'Custom',
      customBudget: prefs.customBudget ? Number(prefs.customBudget) : undefined,
      transport: prefs.transport as 'Personal car' | 'Bike' | 'Bus' | 'Train' | 'Mixed',
      pace: prefs.pace as 'Relaxed' | 'Balanced' | 'Fast-paced',
      travellerType: prefs.travellerType as 'Family' | 'Solo' | 'Couple' | 'Friends / group',
      accessibilityNotes: prefs.notes,
      interests: prefs.interests.map((item) => item === 'Culture & Heritage' ? 'Culture & heritage' : item === 'Food & Shopping' ? 'Food' : item).filter((item): item is 'Nature' | 'History' | 'Culture & heritage' | 'Adventure' | 'Beaches' | 'Wildlife' | 'Spirituality' | 'Food' | 'Hidden gems' => ['Nature', 'History', 'Culture & heritage', 'Adventure', 'Beaches', 'Wildlife', 'Spirituality', 'Food', 'Hidden gems'].includes(item)),
      dayPlans: days.map((stops, index) => ({ day: index + 1, title: stops.map((item) => item.name).join(' & ') || 'A slower local day', attractionIds: stops.map((item) => item.id), schedule: stops.map((item, stopIndex) => `${stopIndex === 0 ? '9:00 AM' : '2:00 PM'} — ${item.name}`).join('\n'), foodStop: `Choose a local meal stop near ${stops[0]?.locality || targetDistrict.name}.`, stayArea: targetDistrict.name })),
      total,
    })
    alert(result.ok ? result.message : `Saved in this browser. ${result.message}`)
  }
  return (
    <div className="container page-content"><PageIntro eyebrow="LESS GUESSWORK. MORE GETTING THERE." title={done ? `A little time in ${targetDistrict.name}.` : 'A journey that feels like you.'} description={done ? 'A realistic regional starting point with clearly labelled estimates.' : 'Choose dates, people, budget, interests, transport and pace.'} />
      {!done ? <div className="planner-layout"><aside><div className="planner-steps">{['Start, dates & people', 'Places & preferences', 'Pace & practical needs'].map((label, index) => <div className={step === index ? 'current' : step > index ? 'complete' : ''} key={label}><span>{step > index ? <Check size={15} /> : <span className="step-dot" />}</span><p>{label}</p></div>)}</div><div className="planner-note"><Compass size={28} /><p>Room for the unexpected.</p><span>Attractions are grouped within one district to avoid unrealistic cross-state jumps.</span></div></aside>
        <form className="planner-form" onSubmit={(event) => { event.preventDefault(); step < 2 ? setStep(step + 1) : setDone(true) }}><p className="eyebrow">STEP {step + 1} OF 3</p><h2>{['The starting point', 'Your kind of journey', 'Make it yours'][step]}</h2>
          {step === 0 && <><label className="form-field">Starting location<input required value={prefs.from} onChange={(event) => set('from', event.target.value)} /></label><div className="form-row"><label className="form-field">Start date<input type="date" value={prefs.startDate} onChange={(event) => set('startDate', event.target.value)} /></label><label className="form-field">Return date<input type="date" value={prefs.endDate} onChange={(event) => set('endDate', event.target.value)} /></label></div><div className="form-row"><label className="form-field">Total days<input type="number" min={1} max={14} value={prefs.days} onChange={(event) => set('days', Number(event.target.value))} /></label><label className="form-field">Adults<input type="number" min={1} max={20} value={prefs.adults} onChange={(event) => set('adults', Number(event.target.value))} /></label></div><div className="form-row"><label className="form-field">Children<input type="number" min={0} max={20} value={prefs.children} onChange={(event) => set('children', Number(event.target.value))} /></label><label className="form-field">Budget<select value={prefs.budget} onChange={(event) => set('budget', event.target.value)}>{['Budget-friendly', 'Moderate', 'Premium', 'Custom'].map((value) => <option key={value}>{value}</option>)}</select></label></div>{prefs.budget === 'Custom' && <label className="form-field">Custom total budget (INR)<input type="number" min={1000} value={prefs.customBudget} onChange={(event) => set('customBudget', event.target.value)} /></label>}</>}
          {step === 1 && <><label className="form-field">Destinations <span className="optional">(choose multiple or leave open)</span><select multiple value={prefs.destinations} onChange={(event) => set('destinations', [...event.target.selectedOptions].map((option) => option.value))}>{data.attractions.map((place) => <option value={place.id} key={place.id}>{place.name} · {place.district.name}</option>)}</select><small>Use Ctrl/Cmd to select multiple places. The itinerary stays in the first selected district for realistic travel.</small></label><fieldset><legend>Travel preferences</legend><div className="interest-choices">{['Nature', 'History', 'Culture & Heritage', 'Adventure', 'Beaches', 'Wildlife', 'Spirituality', 'Food & Shopping', 'Hidden gems'].map((value) => <button type="button" className={prefs.interests.includes(value) ? 'selected' : ''} onClick={() => set('interests', prefs.interests.includes(value) ? prefs.interests.filter((item) => item !== value) : [...prefs.interests, value])} key={value}>{value}{prefs.interests.includes(value) && <Check size={14} />}</button>)}</div></fieldset><label className="form-field">Transportation<select value={prefs.transport} onChange={(event) => set('transport', event.target.value)}>{['Personal car', 'Bike', 'Bus', 'Train', 'Mixed'].map((value) => <option key={value}>{value}</option>)}</select></label></>}
          {step === 2 && <><fieldset><legend>Travel pace</legend><div className="choice-options">{['Relaxed', 'Balanced', 'Fast-paced'].map((value) => <button type="button" className={prefs.pace === value ? 'selected' : ''} onClick={() => set('pace', value)} key={value}>{value}</button>)}</div></fieldset><label className="form-field">Who are you travelling with?<select value={prefs.travellerType} onChange={(event) => set('travellerType', event.target.value)}>{['Family', 'Solo', 'Couple', 'Friends / group'].map((value) => <option key={value}>{value}</option>)}</select></label><label className="form-field">Accessibility, dietary or other needs<textarea rows={4} value={prefs.notes} onChange={(event) => set('notes', event.target.value)} /></label></>}
          <div className="form-navigation">{step > 0 ? <button type="button" className="text-link" onClick={() => setStep(step - 1)}><ArrowLeft size={16} />Back</button> : <span />}<button className="button button-green" type="submit">{step === 2 ? 'Build my itinerary' : 'Continue'}<ArrowRight size={17} /></button></div>
        </form></div> : <><div className="itinerary-toolbar"><span><Users size={16} />{travellers} travellers</span><span><CalendarDays size={16} />{prefs.days} days</span><span><Car size={16} />{prefs.transport}</span><button onClick={() => setDone(false)}><ArrowLeft size={15} />Edit preferences</button><button onClick={() => window.print()}><Download size={16} />Print / PDF</button></div><div className="notice"><Compass size={20} /><p>Estimated plan. Distances, opening hours, prices and road conditions must be confirmed. Attractions are limited to {targetDistrict.name} district to keep the route geographically coherent.</p></div><div className="itinerary-layout"><div>{days.map((stops, index) => <article className="itinerary-day" key={index}><span className="eyebrow">DAY {index + 1} · {targetDistrict.name.toUpperCase()}</span><h2>{stops.length ? stops.map((place) => place.name).join(' & ') : 'A slower local day'}</h2>{stops.map((place, stopIndex) => <div key={place.id}><Clock size={16} /><p><strong>{stopIndex === 0 ? '9:00 AM' : '2:00 PM'} · {place.name}</strong>{place.visitDuration} {place.locality && `in ${place.locality}`}. Allow approximately {stopIndex ? '30–60' : '15–45'} minutes between nearby stops; check the actual route.</p></div>)}<div><MapPin size={16} /><p><strong>Food & stay</strong>Choose a well-reviewed local meal stop near {stops[0]?.locality || targetDistrict.name} and accommodation in {targetDistrict.name}. Live inventory is not connected.</p></div></article>)}</div><aside className="budget-panel"><p className="eyebrow">ESTIMATED, NOT A QUOTE</p><h3>Approximate trip cost</h3><strong className="budget-total">₹{Math.round(total * .85).toLocaleString('en-IN')}–₹{Math.round(total * 1.15).toLocaleString('en-IN')}</strong><ul><li><span>Accommodation</span><strong>40%</strong></li><li><span>Food</span><strong>25%</strong></li><li><span>Transport</span><strong>25%</strong></li><li><span>Entry & activities</span><strong>10%</strong></li></ul><a className="button button-green" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(prefs.from)}&destination=${encodeURIComponent(targetDistrict.name + ', Karnataka')}&waypoints=${encodeURIComponent(days.flat().slice(0, 3).map((place) => place.address).join('|'))}`}>Open route in Google Maps<ArrowRight size={16} /></a><button className="button button-outline" onClick={savePlan}>Save this itinerary</button>{prefs.notes && <small><strong>Your notes:</strong> {prefs.notes}</small>}</aside></div></>}
    </div>
  )
}

function RoutesPage() {
  const [from, setFrom] = useState('Bengaluru')
  const [to, setTo] = useState('Mysuru')
  const [searched, setSearched] = useState(false)
  const options = [{ name: 'Bus', icon: Bus, note: 'Check KSRTC for current schedules and fares.', url: 'https://ksrtc.in/' }, { name: 'Train', icon: TrainFront, note: 'Check IRCTC for current schedules and classes.', url: 'https://www.irctc.co.in/' }, { name: 'Car', icon: Car, note: 'Open a current road route and traffic estimate.', url: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}` }]
  return <div className="container page-content"><PageIntro eyebrow="THE JOURNEY IS PART OF THE STORY" title="Know where? Find your way." description="Compare transport options, then verify current routes, schedules and fares with the provider." /><form className="route-form" onSubmit={(event) => { event.preventDefault(); setSearched(true) }}><label className="form-field">From<input required value={from} onChange={(event) => setFrom(event.target.value)} /></label><button type="button" className="swap-button" onClick={() => { setFrom(to); setTo(from) }}>⇄</button><label className="form-field">To<input required value={to} onChange={(event) => setTo(event.target.value)} /></label><button className="button button-green">Find routes<ArrowRight size={17} /></button></form>{searched && <section className="route-results"><div className="notice"><Route size={20} /><p>Live transport feeds are not connected. These buttons open official or current external route services.</p></div>{options.map(({ name, icon: Icon, note, url }) => <article className="route-option" key={name}><span className="mode-icon"><Icon size={25} /></span><div><h3>{name}</h3><p>{note}</p></div><div><small>Travel time</small><strong>Check live source</strong></div><div><small>Fare / cost</small><strong>Check provider</strong></div><a className="button button-outline" href={url} target="_blank" rel="noreferrer">Check {name}<ArrowRight size={15} /></a></article>)}</section>}</div>
}

function DistrictPage({ data, slug }: { data: TourismData; slug: string }) {
  const router = useRouter()
  const kaDistrict = KA_DISTRICTS.find((item) => item.slug === slug)
  if (kaDistrict) {
    return <KADistrictDetail district={kaDistrict} onBack={() => router.push('/explore')} />
  }
  const district = data.districts.find((item) => item.slug === slug)
  if (!district) return <NotFound />
  const places = data.attractions.filter((item) => item.district.id === district.id)
  return <div className="container page-content"><div className="breadcrumbs"><Link href="/map">Karnataka districts</Link><span>/</span>{district.name}</div><PageIntro eyebrow="KARNATAKA, DISTRICT BY DISTRICT" title={district.name} description={district.description} /><div className="results-meta"><span>{places.length} verified attractions · popular places and a hidden gem</span></div><div className="destination-grid explore-grid">{places.map((place) => <DestinationCard place={place} key={place.id} />)}</div></div>
}

function SavedPage({ data: _data }: { data: TourismData }) {
  const { user, savedPlaces, toggleSavedPlace } = useSupabaseAuth()
  if (!user) {
    return (
      <div className="container page-content">
        <PageIntro eyebrow="YOUR LITTLE COLLECTION" title="Places for another day." description="Sign in to save favourite Karnataka destinations and sync them across devices." />
        <div className="empty-state">
          <Heart size={34} />
          <h2>Sign in to view your saved places.</h2>
          <p>Your favourites are stored securely in your Supabase account.</p>
          <Link href="/account" className="button button-green">Sign in / Create account<ArrowRight size={17} /></Link>
        </div>
      </div>
    )
  }
  const matchedKA = savedPlaces
    .map((row) => KA_ATTRACTIONS.find((a) => a.id === row.attraction_id))
    .filter((a): a is KAAttraction => Boolean(a))
  return (
    <div className="container page-content">
      <PageIntro eyebrow="YOUR LITTLE COLLECTION" title="Places for another day." description={`${savedPlaces.length} saved places synced to your account.`} />
      {matchedKA.length > 0 ? (
        <div className="ka-attraction-grid">{matchedKA.map((place) => <KAAttractionCard place={place} key={place.id} />)}</div>
      ) : savedPlaces.length > 0 ? (
        <div className="ka-attraction-grid">
          {savedPlaces.map((row) => (
            <div className="ka-attraction-card" key={row.id}>
              <div className="ka-attraction-image">
                <img src={row.image_url || `/images/districts/${row.district_slug}.jpg`} alt={row.attraction_name} />
                <button
                  type="button"
                  className="save-button is-saved"
                  onClick={() => void toggleSavedPlace(row)}
                  aria-label={`Remove ${row.attraction_name}`}
                >
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>
              <div className="ka-attraction-body">
                <span className="ka-attraction-badge category">{row.category}</span>
                <h3 className="ka-attraction-name">{row.attraction_name}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={34} />
          <h2>Something will catch your eye.</h2>
          <p>Tap the heart on any attraction to save it to your account.</p>
          <Link href="/explore" className="button button-green">Explore destinations<ArrowRight size={17} /></Link>
        </div>
      )}
    </div>
  )
}

function CulturePage() {
  const cards = [{ title: 'A taste of Karnataka', image: '/images/food.jpg', text: 'From Udupi kitchens to north Karnataka meals, discover the state through regional food.' }, { title: 'Made by local hands', image: '/images/mysuru.jpg', text: 'Mysuru silk, Channapatna toys, Bidriware and traditions shaped by skilled makers.' }, { title: 'Take the slower path', image: '/images/coorg.jpg', text: 'Coffee country walks, coastal theatre and time spent with local stories.' }]
  return <div className="container page-content"><PageIntro eyebrow="GET TO KNOW THE PEOPLE BEHIND THE PLACE" title="A culture worth getting closer to." description="Taste something new. Notice the work of local hands. Make time for living traditions." /><div className="culture-grid culture-page-grid">{cards.map((item) => <article className="culture-card" key={item.title}><Image src={item.image} alt={item.title} width={1000} height={667} /><div><p className="eyebrow">LOCAL EXPERIENCE</p><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div>
}

function InfoPage({ type }: { type: string }) {
  const content = type === 'privacy' ? ['Your privacy, simply put.', 'Saved places, planner preferences and saved itineraries currently remain in your browser. Public attraction content is read from Payload.'] : type === 'terms' ? ['A guide, not a guarantee.', 'Travel times, budgets, opening hours and access notes are planning estimates. Confirm current conditions with official sources.'] : ['A local lens on Karnataka.', 'This independent guide helps travellers explore real attractions across all 31 districts. Public destination content is managed in Payload and refreshed when the site is published.']
  return <div className="container page-content narrow-page"><PageIntro eyebrow="A THOUGHTFUL WAY TO TRAVEL" title={content[0]} description="Smart Local Tourism Business Portal" /><div className="reading-copy"><h2>Built for the curious.</h2><p>{content[1]}</p><h2>Data and maps</h2><p>The district map uses historical 2011 geometry. The guide includes all 31 current district names and 124 attraction records, while Vijayanagara’s newer boundary is not drawn in the historical SVG.</p></div></div>
}

function AccountPage() {
  return <AccountPortal />
}

function NotFound() {
  return <div className="container empty-state page-content"><Compass size={40} /><p className="eyebrow">A SMALL DETOUR</p><h1>This path doesn’t lead anywhere.</h1><Link className="button button-green" href="/">Back to Karnataka<ArrowRight size={17} /></Link></div>
}

export default function Portal({ data, path }: { data: TourismData; path: string[] }) {
  const [first = '', second = ''] = path
  let page: React.ReactNode
  if (!first) page = <Home data={data} />
  else if (first === 'explore') page = <Explore data={data} />
  else if (first === 'hidden-gems') page = <Explore data={data} hidden />
  else if (first === 'destinations') {
    const place = data.attractions.find((item) => item.slug === second)
    page = place ? <DestinationDetail place={place} /> : <NotFound />
  } else if (first === 'districts') page = <DistrictPage data={data} slug={second} />
  else if (first === 'map') page = <div className="container page-content"><PageIntro eyebrow="ONE STATE, MANY STORIES" title="Let the map be your beginning." description="Choose a district to reveal real attractions, not just a district label." /><DistrictExplorer data={data} expanded /></div>
  else if (first === 'plan') page = <SmartPlanner />
  else if (first === 'routes') page = <RoutesPage />
  else if (first === 'saved') page = <SavedPage data={data} />
  else if (first === 'culture') page = <CulturePage />
  else if (first === 'account') page = <AccountPage />
  else if (['about', 'privacy', 'terms'].includes(first)) page = <InfoPage type={first} />
  else if (first === 'businesses') page = <BusinessPortal />
  else if (first === 'admin-portal') page = <AdminPortal />
  else page = <NotFound />
  return <Shell>{page}</Shell>
}
