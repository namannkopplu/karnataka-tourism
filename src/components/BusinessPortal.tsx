'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Building2, CheckCircle2, Clock, MapPin, Phone, Plus, XCircle } from 'lucide-react'
import { KA_DISTRICTS } from '@/data/karnataka-districts'
import { getSupabaseBrowserClient, mapAuthError } from '@/lib/supabase/client'
import { useSupabaseAuth } from '@/components/SupabaseAuthProvider'

export type BusinessRecord = {
  id: string
  owner_id: string
  business_name: string
  business_type: string
  owner_name: string
  contact_number: string
  email: string
  district_slug: string
  full_address: string
  description: string
  photo_urls: string[]
  price_range: string
  services_offered: string
  status: 'pending' | 'approved' | 'rejected'
  admin_notes: string | null
  created_at: string
}

const BUSINESS_TYPES = [
  'Homestay / Eco-Stay',
  'Hotel / Resort',
  'Local Guide / Walking Tour',
  'Restaurant / Café',
  'Handicraft / Artisan Shop',
  'Taxi / Bike Rental',
  'Adventure / Trekking Operator',
]

export default function BusinessPortal() {
  const { configured, user } = useSupabaseAuth()
  const [approvedList, setApprovedList] = useState<BusinessRecord[]>([])
  const [myList, setMyList] = useState<BusinessRecord[]>([])
  const [filterDistrict, setFilterDistrict] = useState('')
  const [filterType, setFilterType] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const [form, setForm] = useState({
    business_name: '',
    business_type: BUSINESS_TYPES[0],
    owner_name: '',
    contact_number: '',
    email: '',
    district_slug: 'kodagu',
    full_address: '',
    description: '',
    photo_url: '',
    price_range: '',
    services_offered: '',
  })

  const loadBusinesses = async () => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    const { data: pubData } = await supabase
      .from('businesses')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
    setApprovedList((pubData as BusinessRecord[]) || [])

    if (user) {
      const { data: ownData } = await supabase
        .from('businesses')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false })
      setMyList((ownData as BusinessRecord[]) || [])
    } else {
      setMyList([])
    }
  }

  useEffect(() => {
    void loadBusinesses()
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    const supabase = getSupabaseBrowserClient()
    if (!supabase || !user) {
      setMessage({ ok: false, text: 'Please sign in first to register a local business.' })
      return
    }
    setSubmitting(true)
    try {
      const photos = form.photo_url
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.startsWith('http') || s.startsWith('/'))
      const { error } = await supabase.from('businesses').insert({
        owner_id: user.id,
        business_name: form.business_name.trim(),
        business_type: form.business_type,
        owner_name: form.owner_name.trim(),
        contact_number: form.contact_number.trim(),
        email: form.email.trim(),
        district_slug: form.district_slug,
        full_address: form.full_address.trim(),
        description: form.description.trim(),
        photo_urls: photos,
        price_range: form.price_range.trim(),
        services_offered: form.services_offered.trim(),
        status: 'pending',
      })
      if (error) {
        setMessage({ ok: false, text: mapAuthError(error) })
      } else {
        setMessage({
          ok: true,
          text: 'Business submitted! Its status is Pending and it will appear publicly once approved by an admin.',
        })
        setShowForm(false)
        setForm({
          business_name: '',
          business_type: BUSINESS_TYPES[0],
          owner_name: '',
          contact_number: '',
          email: '',
          district_slug: 'kodagu',
          full_address: '',
          description: '',
          photo_url: '',
          price_range: '',
          services_offered: '',
        })
        await loadBusinesses()
      }
    } finally {
      setSubmitting(false)
    }
  }

  const visibleApproved = approvedList.filter(
    (b) => (!filterDistrict || b.district_slug === filterDistrict) && (!filterType || b.business_type === filterType)
  )

  return (
    <div className="container page-content">
      <div className="kp-page-head">
        <div className="page-intro">
          <p className="eyebrow">ROOTED IN LOCAL</p>
          <h1>Local businesses across Karnataka.</h1>
          <p>Verified homestays, guides, kitchens, and makers — reviewed before appearing publicly.</p>
        </div>
        <button
          type="button"
          className="button button-green kp-saved-btn"
          onClick={() => setShowForm((v) => !v)}
        >
          <Plus size={16} /> {showForm ? 'Close Form' : 'Register Local Business'}
        </button>
      </div>

      {!configured && (
        <div className="notice" style={{ marginBottom: '20px' }}>
          <p>Connect Supabase in <code>.env.local</code> to submit and browse live approved local businesses.</p>
        </div>
      )}

      {message && (
        <div className={`notice ${message.ok ? '' : 'kp-error-notice'}`} style={{ marginBottom: '20px' }}>
          <p>{message.text}</p>
        </div>
      )}

      {showForm && (
        <div className="kp-biz-form-card">
          <h2>Register your local business</h2>
          {!user ? (
            <div className="notice">
              <p>
                You need an account to submit a listing so you can track its approval status.{' '}
                <Link href="/account" style={{ fontWeight: 600, textDecoration: 'underline' }}>
                  Sign in or create an account →
                </Link>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="form-field">
                  Business name
                  <input
                    required
                    value={form.business_name}
                    onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  Business type
                  <select
                    value={form.business_type}
                    onChange={(e) => setForm({ ...form, business_type: e.target.value })}
                  >
                    {BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label className="form-field">
                  Owner name
                  <input
                    required
                    value={form.owner_name}
                    onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  Contact number
                  <input
                    required
                    value={form.contact_number}
                    onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
                  />
                </label>
              </div>
              <div className="form-row">
                <label className="form-field">
                  Business email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  District
                  <select
                    value={form.district_slug}
                    onChange={(e) => setForm({ ...form, district_slug: e.target.value })}
                  >
                    {KA_DISTRICTS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
                  </select>
                </label>
              </div>
              <label className="form-field">
                Full address
                <input
                  required
                  value={form.full_address}
                  onChange={(e) => setForm({ ...form, full_address: e.target.value })}
                />
              </label>
              <label className="form-field">
                Description
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </label>
              <div className="form-row">
                <label className="form-field">
                  Price range (e.g. ₹1,500–₹3,000)
                  <input
                    value={form.price_range}
                    onChange={(e) => setForm({ ...form, price_range: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  Photo URLs (comma-separated, optional)
                  <input
                    value={form.photo_url}
                    onChange={(e) => setForm({ ...form, photo_url: e.target.value })}
                    placeholder="https://…"
                  />
                </label>
              </div>
              <label className="form-field">
                Services offered
                <input
                  value={form.services_offered}
                  onChange={(e) => setForm({ ...form, services_offered: e.target.value })}
                  placeholder="Guided walks, home-cooked meals, airport pickup…"
                />
              </label>
              <button disabled={submitting} className="button button-green" type="submit">
                {submitting ? 'Submitting…' : 'Submit for review'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      )}

      {user && myList.length > 0 && (
        <section style={{ marginBottom: '36px' }}>
          <h2 style={{ fontFamily: 'var(--serif)', marginBottom: '12px' }}>My Business Submissions</h2>
          <div className="kp-biz-grid">
            {myList.map((b) => {
              const dist = KA_DISTRICTS.find((d) => d.slug === b.district_slug)
              return (
                <article className="kp-biz-card" key={b.id}>
                  <div className="kp-biz-top">
                    <span className={`kp-status-pill ${b.status}`}>
                      {b.status === 'approved' ? <CheckCircle2 size={12} /> : b.status === 'rejected' ? <XCircle size={12} /> : <Clock size={12} />}
                      {b.status.toUpperCase()}
                    </span>
                    <small>{b.business_type}</small>
                  </div>
                  <h3>{b.business_name}</h3>
                  <p>{b.description}</p>
                  <small className="kp-muted">{dist?.name} · {b.full_address}</small>
                  {b.admin_notes && <p className="kp-why" style={{ marginTop: '6px' }}><strong>Reviewer note:</strong> {b.admin_notes}</p>}
                </article>
              )
            })}
          </div>
        </section>
      )}

      <div className="discovery-filters" style={{ marginBottom: '18px' }}>
        <label className="select-field">
          <MapPin size={16} />
          <select value={filterDistrict} onChange={(e) => setFilterDistrict(e.target.value)}>
            <option value="">All districts</option>
            {KA_DISTRICTS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        </label>
        <label className="select-field">
          <Building2 size={16} />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="">All business types</option>
            {BUSINESS_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>

      {visibleApproved.length > 0 ? (
        <div className="kp-biz-grid">
          {visibleApproved.map((b) => {
            const dist = KA_DISTRICTS.find((d) => d.slug === b.district_slug)
            const photo = b.photo_urls?.[0] || `/images/districts/${b.district_slug}.jpg`
            return (
              <article className="kp-biz-card" key={b.id}>
                <div className="kp-biz-img">
                  <img
                    src={photo}
                    alt={b.business_name}
                    onError={(e) => { e.currentTarget.src = `/images/districts/${b.district_slug}.jpg` }}
                  />
                </div>
                <div className="kp-biz-top">
                  <span className="ka-attraction-badge popular">{b.business_type}</span>
                  {b.price_range && <small>{b.price_range}</small>}
                </div>
                <h3>{b.business_name}</h3>
                <p>{b.description}</p>
                {b.services_offered && <small className="kp-muted"><strong>Services:</strong> {b.services_offered}</small>}
                <div className="kp-biz-footer">
                  <span><MapPin size={12} /> {dist?.name || b.district_slug}</span>
                  <span><Phone size={12} /> {b.contact_number}</span>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <Building2 size={34} />
          <h2>No approved listings yet.</h2>
          <p>Approved local businesses will appear here once reviewed by an administrator.</p>
        </div>
      )}
    </div>
  )
}
