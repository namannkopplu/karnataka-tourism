'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Check, ShieldAlert, ShieldCheck, Trash2, Users, X } from 'lucide-react'
import { KA_DISTRICTS } from '@/data/karnataka-districts'
import { getSupabaseBrowserClient, mapAuthError } from '@/lib/supabase/client'
import { useSupabaseAuth } from '@/components/SupabaseAuthProvider'
import type { BusinessRecord } from '@/components/BusinessPortal'

type AdminUserRow = {
  id: string
  full_name: string
  email: string
  created_at: string
}

type DestinationRow = {
  id: string
  slug: string
  name: string
  district_slug: string
  locality: string
  category: string
  short_description: string
  popularity: 'iconic' | 'popular' | 'regional' | 'lesser-known'
  is_hidden_gem: boolean
  image_url: string
  maps_query: string
}

export default function AdminPortal() {
  const { loading, user, isAdmin } = useSupabaseAuth()
  const [tab, setTab] = useState<'businesses' | 'users' | 'destinations'>('businesses')
  const [businesses, setBusinesses] = useState<BusinessRecord[]>([])
  const [users, setUsers] = useState<AdminUserRow[]>([])
  const [destinations, setDestinations] = useState<DestinationRow[]>([])
  const [msg, setMsg] = useState('')

  const [newDest, setNewDest] = useState({
    name: '',
    district_slug: 'kodagu',
    locality: '',
    category: 'Historical',
    short_description: '',
    popularity: 'popular' as DestinationRow['popularity'],
    is_hidden_gem: false,
    image_url: '',
  })

  const loadAdminData = async () => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase || !isAdmin) return
    const [bRes, uRes, dRes] = await Promise.all([
      supabase.from('businesses').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('id, full_name, email, created_at').order('created_at', { ascending: false }),
      supabase.from('destinations').select('*').order('created_at', { ascending: false }),
    ])
    setBusinesses((bRes.data as BusinessRecord[]) || [])
    setUsers((uRes.data as AdminUserRow[]) || [])
    setDestinations((dRes.data as DestinationRow[]) || [])
  }

  useEffect(() => {
    if (isAdmin) void loadAdminData()
  }, [isAdmin])

  const updateBusinessStatus = async (id: string, status: 'approved' | 'rejected') => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    const note = window.prompt(`Optional note for ${status} status:`, '') || null
    const { error } = await supabase
      .from('businesses')
      .update({ status, admin_notes: note })
      .eq('id', id)
    if (error) setMsg(mapAuthError(error))
    else {
      setMsg(`Business marked as ${status}.`)
      await loadAdminData()
    }
  }

  const createDestination = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    const slug = `${newDest.district_slug}-${newDest.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    const { error } = await supabase.from('destinations').insert({
      slug,
      name: newDest.name.trim(),
      district_slug: newDest.district_slug,
      locality: newDest.locality.trim(),
      category: newDest.category,
      short_description: newDest.short_description.trim(),
      popularity: newDest.popularity,
      is_hidden_gem: newDest.is_hidden_gem,
      image_url: newDest.image_url.trim() || `/images/districts/${newDest.district_slug}.jpg`,
      maps_query: `${newDest.name.trim()}, ${newDest.district_slug}, Karnataka`,
    })
    if (error) setMsg(mapAuthError(error))
    else {
      setMsg('Destination added to Supabase.')
      setNewDest({
        name: '',
        district_slug: 'kodagu',
        locality: '',
        category: 'Historical',
        short_description: '',
        popularity: 'popular',
        is_hidden_gem: false,
        image_url: '',
      })
      await loadAdminData()
    }
  }

  const toggleHiddenGem = async (dest: DestinationRow) => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    const { error } = await supabase
      .from('destinations')
      .update({ is_hidden_gem: !dest.is_hidden_gem })
      .eq('id', dest.id)
    if (error) setMsg(mapAuthError(error))
    else await loadAdminData()
  }

  const deleteDestination = async (id: string) => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    const { error } = await supabase.from('destinations').delete().eq('id', id)
    if (error) setMsg(mapAuthError(error))
    else await loadAdminData()
  }

  if (loading) {
    return <div className="container page-content"><p>Checking admin permissions…</p></div>
  }

  if (!user || !isAdmin) {
    return (
      <div className="container empty-state page-content">
        <ShieldAlert size={40} />
        <p className="eyebrow">RESTRICTED AREA</p>
        <h1>Admin access required.</h1>
        <p>Only users granted the <code>admin</code> role in the Supabase <code>user_roles</code> table can view this dashboard.</p>
        <Link className="button button-green" href="/account">Back to Account</Link>
      </div>
    )
  }

  const pendingCount = businesses.filter((b) => b.status === 'pending').length

  return (
    <div className="container page-content">
      <div className="page-intro">
        <p className="eyebrow"><ShieldCheck size={14} style={{ display: 'inline' }} /> ROLE-PROTECTED ADMIN</p>
        <h1>Karnataka Portal Administration</h1>
        <p>Approve local business submissions, review registered users, and manage destination records.</p>
      </div>

      {msg && <div className="notice" style={{ marginBottom: '16px' }}><p>{msg}</p></div>}

      <div className="filter-tabs" style={{ marginBottom: '24px' }}>
        <button className={tab === 'businesses' ? 'active' : ''} onClick={() => setTab('businesses')}>
          Business Approvals ({pendingCount} pending)
        </button>
        <button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>
          Registered Users ({users.length})
        </button>
        <button className={tab === 'destinations' ? 'active' : ''} onClick={() => setTab('destinations')}>
          Destinations & Hidden Gems ({destinations.length})
        </button>
      </div>

      {tab === 'businesses' && (
        <div className="kp-biz-grid">
          {businesses.map((b) => (
            <article className="kp-biz-card" key={b.id}>
              <div className="kp-biz-top">
                <span className={`kp-status-pill ${b.status}`}>{b.status.toUpperCase()}</span>
                <small>{b.business_type}</small>
              </div>
              <h3>{b.business_name}</h3>
              <p>{b.description}</p>
              <small className="kp-muted">
                Owner: {b.owner_name} ({b.contact_number}) · {b.district_slug}
              </small>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button className="button button-green" onClick={() => updateBusinessStatus(b.id, 'approved')}>
                  <Check size={14} /> Approve
                </button>
                <button className="button button-outline" onClick={() => updateBusinessStatus(b.id, 'rejected')}>
                  <X size={14} /> Reject
                </button>
              </div>
            </article>
          ))}
          {businesses.length === 0 && <p>No business submissions yet.</p>}
        </div>
      )}

      {tab === 'users' && (
        <div className="kp-admin-table-wrap">
          <table className="kp-admin-table">
            <thead>
              <tr><th><Users size={13} /> Name</th><th>Email</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.full_name || '—'}</td>
                  <td>{u.email}</td>
                  <td>{new Date(u.created_at).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'destinations' && (
        <div>
          <form className="kp-biz-form-card" onSubmit={createDestination}>
            <h3>Add Destination / Attraction</h3>
            <div className="form-row">
              <label className="form-field">
                Attraction name
                <input required value={newDest.name} onChange={(e) => setNewDest({ ...newDest, name: e.target.value })} />
              </label>
              <label className="form-field">
                District
                <select value={newDest.district_slug} onChange={(e) => setNewDest({ ...newDest, district_slug: e.target.value })}>
                  {KA_DISTRICTS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                Locality
                <input required value={newDest.locality} onChange={(e) => setNewDest({ ...newDest, locality: e.target.value })} />
              </label>
              <label className="form-field">
                Category
                <select value={newDest.category} onChange={(e) => setNewDest({ ...newDest, category: e.target.value })}>
                  {['Historical', 'Temple', 'Fort', 'Waterfall', 'Beach', 'Hill Station', 'Nature & Wildlife', 'Museum', 'Park & Garden', 'Trek', 'Lake', 'Heritage', 'Cultural', 'Viewpoint', 'Cave'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
            </div>
            <label className="form-field">
              Short description
              <textarea required rows={2} value={newDest.short_description} onChange={(e) => setNewDest({ ...newDest, short_description: e.target.value })} />
            </label>
            <label className="kp-checkbox">
              <input type="checkbox" checked={newDest.is_hidden_gem} onChange={(e) => setNewDest({ ...newDest, is_hidden_gem: e.target.checked })} />
              <span>Mark as Hidden Gem</span>
            </label>
            <button className="button button-green" type="submit" style={{ marginTop: '10px' }}>Save Destination</button>
          </form>

          <div className="kp-biz-grid">
            {destinations.map((d) => (
              <article className="kp-biz-card" key={d.id}>
                <div className="kp-biz-top">
                  <span className={`ka-attraction-badge ${d.is_hidden_gem ? 'hidden-gem' : 'popular'}`}>
                    {d.is_hidden_gem ? '✦ Hidden Gem' : d.category}
                  </span>
                  <small>{d.district_slug}</small>
                </div>
                <h3>{d.name}</h3>
                <p>{d.short_description}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <button className="button button-outline" onClick={() => toggleHiddenGem(d)}>
                    {d.is_hidden_gem ? 'Unmark Hidden Gem' : 'Mark Hidden Gem'}
                  </button>
                  <button className="button button-outline" onClick={() => deleteDestination(d.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
