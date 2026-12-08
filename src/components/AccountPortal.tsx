'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, Heart, ShieldCheck, Trash2, UserRound } from 'lucide-react'
import { useSupabaseAuth } from '@/components/SupabaseAuthProvider'

type AuthMode = 'login' | 'signup' | 'forgot' | 'reset'

export default function AccountPortal() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const {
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
    deleteTripFromCloud,
  } = useSupabaseAuth()

  const initialMode: AuthMode = searchParams.get('mode') === 'reset' ? 'reset' : 'login'
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null)

  // Profile edit state
  const [editName, setEditName] = useState('')
  const [editAvatar, setEditAvatar] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)

  useEffect(() => {
    if (profile) {
      setEditName(profile.full_name || '')
      setEditAvatar(profile.avatar_url || '')
    }
  }, [profile])

  useEffect(() => {
    if (searchParams.get('mode') === 'reset') setMode('reset')
    if (searchParams.get('error') === 'auth_callback_failed') {
      setFeedback({ ok: false, text: 'Sign-in link expired or could not be verified. Please try again.' })
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    setSubmitting(true)

    try {
      if (mode === 'signup') {
        if (name.trim().length < 2) {
          setFeedback({ ok: false, text: 'Please enter your full name.' })
          return
        }
        if (password.length < 8) {
          setFeedback({ ok: false, text: 'Password must be at least 8 characters.' })
          return
        }
        if (password !== confirmPassword) {
          setFeedback({ ok: false, text: 'Passwords do not match.' })
          return
        }
        const res = await signUp(name, email, password)
        setFeedback({ ok: res.ok, text: res.message })
      } else if (mode === 'login') {
        const res = await signIn(email, password)
        setFeedback({ ok: res.ok, text: res.message })
      } else if (mode === 'forgot') {
        const res = await sendPasswordReset(email)
        setFeedback({ ok: res.ok, text: res.message })
      } else if (mode === 'reset') {
        if (password.length < 8) {
          setFeedback({ ok: false, text: 'New password must be at least 8 characters.' })
          return
        }
        if (password !== confirmPassword) {
          setFeedback({ ok: false, text: 'Passwords do not match.' })
          return
        }
        const res = await updatePassword(password)
        setFeedback({ ok: res.ok, text: res.message })
        if (res.ok) setMode('login')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingProfile(true)
    setFeedback(null)
    const res = await updateProfile({ full_name: editName, avatar_url: editAvatar })
    setFeedback({ ok: res.ok, text: res.message })
    setSavingProfile(false)
  }

  return (
    <div className="account-page">
      <div className="account-photo">
        <Image src="/images/coorg.jpg" alt="Green hills of Karnataka" width={1000} height={750} />
        <div>
          <p className="eyebrow">COME BACK TO WHAT YOU LOVE</p>
          <h2>
            A little Karnataka,
            <br />
            kept close.
          </h2>
        </div>
      </div>

      <div className="account-form">
        <p className="eyebrow">YOUR TRAVEL CORNER</p>

        {!configured && (
          <div className="notice account-notice" style={{ marginBottom: '16px' }}>
            <p>
              <strong>Supabase setup pending:</strong> Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code> and run the SQL migration to enable authentication.
            </p>
          </div>
        )}

        {loading ? (
          <p>Checking your session…</p>
        ) : user && mode !== 'reset' ? (
          <>
            <div className="kp-profile-head">
              <div className="kp-avatar">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={profile.full_name || 'Profile'} />
                ) : (
                  <UserRound size={24} />
                )}
              </div>
              <div>
                <h1 style={{ marginBottom: '2px' }}>
                  {profile?.full_name ? `Welcome, ${profile.full_name}` : 'Your travel account'}
                </h1>
                <small style={{ color: 'var(--muted)' }}>
                  {profile?.email || user.email} {isAdmin && '· Admin'}
                </small>
              </div>
            </div>

            {isAdmin && (
              <Link className="button button-green full-width" href="/admin-portal" style={{ marginTop: '14px' }}>
                <ShieldCheck size={16} /> Open Admin Dashboard <ArrowRight size={16} />
              </Link>
            )}

            <form onSubmit={handleProfileSave} style={{ marginTop: '18px' }}>
              <label className="form-field">
                Full name
                <input
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Your name"
                />
              </label>
              <label className="form-field">
                Profile photo URL (optional)
                <input
                  type="url"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  placeholder="https://…"
                />
              </label>
              <button disabled={savingProfile} className="button button-outline full-width">
                {savingProfile ? 'Saving…' : 'Update profile'}
                <Check size={15} />
              </button>
            </form>

            {feedback && (
              <p className={`notice account-notice ${feedback.ok ? '' : 'kp-error-notice'}`}>
                {feedback.text}
              </p>
            )}

            <div className="kp-account-stats">
              <Link href="/saved">
                <Heart size={15} /> <strong>{savedPlaces.length}</strong> saved places
              </Link>
              <Link href="/plan">
                <strong>{savedTrips.length}</strong> saved trips
              </Link>
            </div>

            <div className="trip-selection" style={{ marginTop: '14px' }}>
              {savedTrips.length > 0 ? (
                savedTrips.map((item) => (
                  <div key={item.id}>
                    <strong>{item.title}</strong>
                    <small>
                      {item.days} days · from {item.start_location} · Est. ₹
                      {Number(item.estimated_total || 0).toLocaleString('en-IN')}
                    </small>
                    <span>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => router.push(`/plan?trip=${item.id}`)}
                      >
                        Open / Edit
                      </button>
                      <button
                        type="button"
                        className="text-link"
                        onClick={async () => {
                          if (window.confirm(`Delete "${item.title}"?`)) {
                            await deleteTripFromCloud(item.id)
                          }
                        }}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </span>
                  </div>
                ))
              ) : (
                <p>No saved trips yet. Build and save one in the Trip Planner.</p>
              )}
            </div>

            <div className="account-links" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
              <Link className="text-link" href="/businesses">
                Local Business Portal <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="text-link"
                onClick={async () => {
                  await signOut()
                  setFeedback(null)
                  router.refresh()
                }}
              >
                Sign out
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>
              {mode === 'signup'
                ? 'Create your account.'
                : mode === 'forgot'
                ? 'Reset your password.'
                : mode === 'reset'
                ? 'Set a new password.'
                : 'Good to see you again.'}
            </h1>
            <p>
              {mode === 'forgot'
                ? 'Enter your email address and we will send you a password reset link.'
                : 'Sign in with Supabase to sync saved places, itineraries, and local business listings.'}
            </p>

            {mode !== 'forgot' && mode !== 'reset' && (
              <button
                type="button"
                disabled={submitting || !configured}
                className="button button-outline full-width kp-google-btn"
                onClick={async () => {
                  setFeedback(null)
                  const res = await signInWithGoogle()
                  if (!res.ok) setFeedback({ ok: false, text: res.message })
                }}
              >
                Continue with Google <ArrowRight size={15} />
              </button>
            )}

            <form onSubmit={handleSubmit} style={{ marginTop: '14px' }}>
              {mode === 'signup' && (
                <label className="form-field">
                  Full name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Your full name"
                  />
                </label>
              )}

              {mode !== 'reset' && (
                <label className="form-field">
                  Email address
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
              )}

              {mode !== 'forgot' && (
                <label className="form-field">
                  {mode === 'reset' ? 'New password' : 'Password'}
                  <div className="kp-password-wrap">
                    <input
                      required
                      type={showPass ? 'text' : 'password'}
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete={mode === 'signup' || mode === 'reset' ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      className="kp-eye-btn"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <small>At least 8 characters.</small>
                </label>
              )}

              {(mode === 'signup' || mode === 'reset') && (
                <label className="form-field">
                  Confirm password
                  <input
                    required
                    type={showPass ? 'text' : 'password'}
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                  />
                </label>
              )}

              <button disabled={submitting || !configured} className="button button-green full-width">
                {submitting
                  ? 'Please wait…'
                  : mode === 'signup'
                  ? 'Create account'
                  : mode === 'forgot'
                  ? 'Send reset link'
                  : mode === 'reset'
                  ? 'Update password'
                  : 'Sign in'}
                <ArrowRight size={17} />
              </button>

              {feedback && (
                <p className={`notice account-notice ${feedback.ok ? '' : 'kp-error-notice'}`}>
                  {feedback.text}
                </p>
              )}
            </form>

            <div className="account-links" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
              {mode === 'login' && (
                <>
                  <button type="button" onClick={() => { setMode('signup'); setFeedback(null) }}>
                    New here? Create an account
                  </button>
                  <button type="button" onClick={() => { setMode('forgot'); setFeedback(null) }}>
                    Forgot password?
                  </button>
                </>
              )}
              {mode !== 'login' && (
                <button type="button" onClick={() => { setMode('login'); setFeedback(null) }}>
                  Back to sign in
                </button>
              )}
            </div>

            <p className="kp-terms-note">
              By continuing, you agree to our <Link href="/terms">Terms</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
