'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { getSupabaseBrowserClient, isSupabaseConfigured, mapAuthError } from '@/lib/supabase/client'
import type { GeneratedItinerary } from '@/data/karnataka-planner-data'

export type UserProfile = {
  id: string
  full_name: string
  email: string
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export type SavedPlaceRow = {
  id: string
  user_id: string
  attraction_id: string
  attraction_name: string
  district_slug: string
  image_url: string
  category: string
  created_at: string
}

export type SavedTripRow = {
  id: string
  user_id: string
  title: string
  start_location: string
  start_date: string | null
  end_date: string | null
  days: number
  adults: number
  children: number
  seniors: number
  budget_tier: string
  estimated_total: number
  transport: string
  accommodation: string
  selected_districts: string[]
  itinerary_data: GeneratedItinerary
  created_at: string
  updated_at: string
}

type AuthActionResult = { ok: boolean; message: string; needsVerification?: boolean }

type SupabaseAuthContextValue = {
  configured: boolean
  loading: boolean
  user: User | null
  profile: UserProfile | null
  isAdmin: boolean
  savedPlaces: SavedPlaceRow[]
  savedTrips: SavedTripRow[]
  signUp: (fullName: string, email: string, password: string) => Promise<AuthActionResult>
  signIn: (email: string, password: string) => Promise<AuthActionResult>
  signInWithGoogle: () => Promise<AuthActionResult>
  sendPasswordReset: (email: string) => Promise<AuthActionResult>
  updatePassword: (newPassword: string) => Promise<AuthActionResult>
  signOut: () => Promise<void>
  updateProfile: (updates: { full_name: string; avatar_url?: string }) => Promise<AuthActionResult>
  toggleSavedPlace: (place: {
    attraction_id: string
    attraction_name: string
    district_slug: string
    image_url: string
    category: string
  }) => Promise<{ ok: boolean; saved: boolean; requiresAuth?: boolean; message: string }>
  saveTripToCloud: (itinerary: GeneratedItinerary, customTitle?: string) => Promise<AuthActionResult>
  deleteTripFromCloud: (tripId: string) => Promise<AuthActionResult>
  refreshUserData: () => Promise<void>
}

const SupabaseAuthContext = createContext<SupabaseAuthContextValue>({
  configured: false,
  loading: true,
  user: null,
  profile: null,
  isAdmin: false,
  savedPlaces: [],
  savedTrips: [],
  signUp: async () => ({ ok: false, message: 'Supabase not configured.' }),
  signIn: async () => ({ ok: false, message: 'Supabase not configured.' }),
  signInWithGoogle: async () => ({ ok: false, message: 'Supabase not configured.' }),
  sendPasswordReset: async () => ({ ok: false, message: 'Supabase not configured.' }),
  updatePassword: async () => ({ ok: false, message: 'Supabase not configured.' }),
  signOut: async () => undefined,
  updateProfile: async () => ({ ok: false, message: 'Supabase not configured.' }),
  toggleSavedPlace: async () => ({ ok: false, saved: false, message: 'Supabase not configured.' }),
  saveTripToCloud: async () => ({ ok: false, message: 'Supabase not configured.' }),
  deleteTripFromCloud: async () => ({ ok: false, message: 'Supabase not configured.' }),
  refreshUserData: async () => undefined,
})

export function useSupabaseAuth() {
  return useContext(SupabaseAuthContext)
}

export function SupabaseAuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [savedPlaces, setSavedPlaces] = useState<SavedPlaceRow[]>([])
  const [savedTrips, setSavedTrips] = useState<SavedTripRow[]>([])

  const loadUserData = useCallback(async (activeUser: User | null) => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase || !activeUser) {
      setProfile(null)
      setIsAdmin(false)
      setSavedPlaces([])
      setSavedTrips([])
      return
    }

    const [profileRes, roleRes, placesRes, tripsRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', activeUser.id).maybeSingle(),
      supabase.from('user_roles').select('role').eq('user_id', activeUser.id).maybeSingle(),
      supabase.from('saved_places').select('*').eq('user_id', activeUser.id).order('created_at', { ascending: false }),
      supabase.from('saved_trips').select('*').eq('user_id', activeUser.id).order('updated_at', { ascending: false }),
    ])

    if (profileRes.data) {
      setProfile(profileRes.data as UserProfile)
    } else {
      setProfile({
        id: activeUser.id,
        full_name: String(activeUser.user_metadata?.full_name || activeUser.user_metadata?.name || ''),
        email: activeUser.email || '',
        avatar_url: (activeUser.user_metadata?.avatar_url as string) || null,
        created_at: activeUser.created_at,
        updated_at: activeUser.created_at,
      })
    }

    setIsAdmin(roleRes.data?.role === 'admin')
    setSavedPlaces((placesRes.data as SavedPlaceRow[]) || [])
    setSavedTrips((tripsRes.data as SavedTripRow[]) || [])
  }, [])

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      setLoading(false)
      return
    }

    let mounted = true
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return
      const activeUser = data.session?.user ?? null
      setUser(activeUser)
      await loadUserData(activeUser)
      if (mounted) setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const activeUser = session?.user ?? null
      setUser(activeUser)
      await loadUserData(activeUser)
      setLoading(false)
    })

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [loadUserData])

  const signUp = async (fullName: string, email: string, password: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Supabase is not configured in .env.local yet.' }
    const redirectTo = `${window.location.origin}/auth/callback?next=/account`
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: { full_name: fullName.trim() },
      },
    })
    if (error) return { ok: false, message: mapAuthError(error) }
    if (!data.session) {
      return {
        ok: true,
        needsVerification: true,
        message: 'Account created! Please check your email inbox and click the verification link to sign in.',
      }
    }
    return { ok: true, message: `Welcome to Karnataka Travel Guide, ${fullName.trim()}!` }
  }

  const signIn = async (email: string, password: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Supabase is not configured in .env.local yet.' }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { ok: false, message: mapAuthError(error) }
    return { ok: true, message: 'Signed in successfully.' }
  }

  const signInWithGoogle = async (): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Supabase is not configured in .env.local yet.' }
    const redirectTo = `${window.location.origin}/auth/callback?next=/account`
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    })
    if (error) return { ok: false, message: mapAuthError(error) }
    return { ok: true, message: 'Redirecting to Google…' }
  }

  const sendPasswordReset = async (email: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Supabase is not configured in .env.local yet.' }
    const redirectTo = `${window.location.origin}/auth/callback?next=/account?mode=reset`
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
    if (error) return { ok: false, message: mapAuthError(error) }
    return { ok: true, message: 'Password reset link sent! Check your email inbox.' }
  }

  const updatePassword = async (newPassword: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Supabase is not configured in .env.local yet.' }
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) return { ok: false, message: mapAuthError(error) }
    return { ok: true, message: 'Your password has been updated.' }
  }

  const signOut = async () => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
    setIsAdmin(false)
    setSavedPlaces([])
    setSavedTrips([])
  }

  const updateProfile = async (updates: { full_name: string; avatar_url?: string }): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase || !user) return { ok: false, message: 'Please sign in to update your profile.' }
    const { data, error } = await supabase
      .from('profiles')
      .update({
        full_name: updates.full_name.trim(),
        avatar_url: updates.avatar_url?.trim() || null,
      })
      .eq('id', user.id)
      .select()
      .single()
    if (error) return { ok: false, message: mapAuthError(error) }
    setProfile(data as UserProfile)
    return { ok: true, message: 'Profile updated.' }
  }

  const toggleSavedPlace: SupabaseAuthContextValue['toggleSavedPlace'] = async (place) => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) {
      return { ok: false, saved: false, requiresAuth: true, message: 'Connect Supabase in .env.local to save places.' }
    }
    if (!user) {
      return { ok: false, saved: false, requiresAuth: true, message: 'Please sign in to save favourite places.' }
    }

    const existing = savedPlaces.find((p) => p.attraction_id === place.attraction_id)
    if (existing) {
      const { error } = await supabase.from('saved_places').delete().eq('id', existing.id).eq('user_id', user.id)
      if (error) return { ok: false, saved: true, message: mapAuthError(error) }
      setSavedPlaces((curr) => curr.filter((p) => p.id !== existing.id))
      return { ok: true, saved: false, message: 'Removed from your saved places.' }
    }

    const { data, error } = await supabase
      .from('saved_places')
      .insert({
        user_id: user.id,
        attraction_id: place.attraction_id,
        attraction_name: place.attraction_name,
        district_slug: place.district_slug,
        image_url: place.image_url,
        category: place.category,
      })
      .select()
      .single()
    if (error) return { ok: false, saved: false, message: mapAuthError(error) }
    setSavedPlaces((curr) => [data as SavedPlaceRow, ...curr])
    return { ok: true, saved: true, message: `Saved ${place.attraction_name} to your account.` }
  }

  const saveTripToCloud = async (itinerary: GeneratedItinerary, customTitle?: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase) return { ok: false, message: 'Connect Supabase in .env.local to save trips.' }
    if (!user) return { ok: false, message: 'Please sign in to save your trip to your account.' }

    const title = (customTitle || itinerary.title).trim().slice(0, 140) || itinerary.title
    const payload = {
      user_id: user.id,
      title,
      start_location: itinerary.prefs.from,
      start_date: itinerary.prefs.startDate || null,
      end_date: itinerary.prefs.endDate || null,
      days: itinerary.days.length,
      adults: itinerary.prefs.adults,
      children: itinerary.prefs.children,
      seniors: itinerary.prefs.seniors,
      budget_tier: itinerary.prefs.budgetTier,
      estimated_total: Math.round(itinerary.budget.total),
      transport: itinerary.prefs.transport,
      accommodation: itinerary.prefs.accommodation,
      selected_districts: itinerary.targetDistricts.map((d) => d.slug),
      itinerary_data: { ...itinerary, title },
    }

    // Check if updating an existing cloud trip (UUID)
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(itinerary.id)
    const { data, error } = isUuid
      ? await supabase.from('saved_trips').update(payload).eq('id', itinerary.id).eq('user_id', user.id).select().single()
      : await supabase.from('saved_trips').insert(payload).select().single()

    if (error) return { ok: false, message: mapAuthError(error) }
    const row = data as SavedTripRow
    setSavedTrips((curr) => [row, ...curr.filter((t) => t.id !== row.id)])
    return { ok: true, message: `Saved "${title}" to your Supabase account.` }
  }

  const deleteTripFromCloud = async (tripId: string): Promise<AuthActionResult> => {
    const supabase = getSupabaseBrowserClient()
    if (!supabase || !user) return { ok: false, message: 'Sign in required.' }
    const { error } = await supabase.from('saved_trips').delete().eq('id', tripId).eq('user_id', user.id)
    if (error) return { ok: false, message: mapAuthError(error) }
    setSavedTrips((curr) => curr.filter((t) => t.id !== tripId))
    return { ok: true, message: 'Trip deleted.' }
  }

  return (
    <SupabaseAuthContext.Provider
      value={{
        configured,
        loading,
        user,
        profile,
        isAdmin,
        savedPlaces,
        savedTrips,
        signUp,
        signIn,
        signInWithGoogle,
        sendPasswordReset,
        updatePassword,
        signOut,
        updateProfile,
        toggleSavedPlace,
        saveTripToCloud,
        deleteTripFromCloud,
        refreshUserData: () => loadUserData(user),
      }}
    >
      {children}
    </SupabaseAuthContext.Provider>
  )
}
