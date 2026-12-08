'use server'

import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

export type ActionResult = { ok: boolean; message: string; signedIn?: boolean }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function text(value: FormDataEntryValue | null, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function accountAction(_state: ActionResult, formData: FormData): Promise<ActionResult> {
  const mode = text(formData.get('mode'), 10)
  const email = text(formData.get('email'), 180).toLowerCase()
  const password = text(formData.get('password'), 128)
  const name = text(formData.get('name'), 100)
  if (!emailPattern.test(email)) return { ok: false, message: 'Enter a valid email address.' }
  if (password.length < 8) return { ok: false, message: 'Password must contain at least 8 characters.' }
  if (mode === 'signup' && name.length < 2) return { ok: false, message: 'Enter your name.' }
  try {
    const user = mode === 'signup' ? await appAuth.signup(name, email, password) : await appAuth.login(email, password)
    return { ok: true, signedIn: true, message: `Welcome, ${user.name}. Your saved places can now sync securely.` }
  } catch {
    return { ok: false, message: mode === 'signup' ? 'That account could not be created. The email may already be in use.' : 'Email or password was not recognised.' }
  }
}

export async function logoutAction(): Promise<ActionResult> {
  await appAuth.logout()
  return { ok: true, signedIn: false, message: 'You are signed out.' }
}

export async function syncSavedDestination(attractionId: string, shouldSave: boolean): Promise<ActionResult> {
  if (!/^[a-zA-Z0-9-]{8,80}$/.test(attractionId)) return { ok: false, message: 'Invalid attraction.' }
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, signedIn: false, message: 'Sign in to sync saved places across devices.' }
  const payload = await getPayloadClient()
  const attraction = await payload.findByID({ collection: 'attractions', id: attractionId, overrideAccess: false, depth: 0 })
  if (!attraction) return { ok: false, message: 'That attraction is no longer available.' }
  const existing = await payload.find({
    collection: 'saved-destinations',
    user,
    overrideAccess: false,
    limit: 1,
    where: { attraction: { equals: attractionId } },
  })
  if (shouldSave && existing.totalDocs === 0) {
    await payload.create({ collection: 'saved-destinations', data: { owner: user.id, attraction: attractionId }, draft: false, user, overrideAccess: false })
  } else if (!shouldSave && existing.docs[0]) {
    await payload.delete({ collection: 'saved-destinations', id: existing.docs[0].id, user, overrideAccess: false })
  }
  return { ok: true, signedIn: true, message: shouldSave ? 'Saved to your account.' : 'Removed from your account.' }
}

type ItineraryInput = {
  title: string
  startLocation: string
  destinationIds: string[]
  days: number
  adults: number
  children: number
  budgetStyle: 'Budget-friendly' | 'Moderate' | 'Premium' | 'Custom'
  customBudget?: number
  transport: 'Personal car' | 'Bike' | 'Bus' | 'Train' | 'Mixed'
  pace: 'Relaxed' | 'Balanced' | 'Fast-paced'
  travellerType: 'Family' | 'Solo' | 'Couple' | 'Friends / group'
  accessibilityNotes: string
  interests: ('Nature' | 'History' | 'Culture & heritage' | 'Adventure' | 'Beaches' | 'Wildlife' | 'Spirituality' | 'Food' | 'Shopping' | 'Hidden gems')[]
  dayPlans: { day: number; title: string; attractionIds: string[]; schedule: string; foodStop: string; stayArea: string }[]
  total: number
}

export async function saveItinerary(input: ItineraryInput): Promise<ActionResult> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, signedIn: false, message: 'Sign in to sync itineraries across devices.' }
  if (!input || input.days < 1 || input.days > 30 || input.adults < 1 || input.adults > 30 || input.children < 0 || input.children > 30) {
    return { ok: false, message: 'The itinerary contains invalid traveller or duration values.' }
  }
  const allowedIds = [...new Set(input.destinationIds)].filter((id) => /^[a-zA-Z0-9-]{8,80}$/.test(id)).slice(0, 40)
  const payload = await getPayloadClient()
  const eligible = await payload.find({ collection: 'attractions', overrideAccess: false, limit: 100, where: { id: { in: allowedIds } } })
  const eligibleIds = new Set(eligible.docs.map((item) => item.id))
  const dayPlans = input.dayPlans.slice(0, 30).map((day, index) => ({
    day: index + 1,
    title: String(day.title).slice(0, 160),
    attractions: day.attractionIds.filter((id) => eligibleIds.has(id)).slice(0, 4),
    schedule: String(day.schedule).slice(0, 1600),
    foodStop: String(day.foodStop).slice(0, 180),
    stayArea: String(day.stayArea).slice(0, 180),
  }))
  await payload.create({
    collection: 'travel-itineraries',
    draft: false,
    user,
    overrideAccess: false,
    data: {
      owner: user.id,
      title: String(input.title).slice(0, 160),
      startLocation: String(input.startLocation).slice(0, 160),
      destinations: [...eligibleIds],
      days: input.days,
      adults: input.adults,
      children: input.children,
      budgetStyle: input.budgetStyle,
      customBudget: input.customBudget,
      transport: input.transport,
      pace: input.pace,
      travellerType: input.travellerType,
      accessibilityNotes: String(input.accessibilityNotes).slice(0, 2000),
      interests: input.interests,
      dayPlans,
      estimatedCosts: { total: Math.max(0, Math.round(input.total)) },
    },
  })
  return { ok: true, signedIn: true, message: 'Itinerary saved securely to your account.' }
}

export type ItinerarySummary = {
  id: string
  title: string
  startLocation: string
  days: number
  updatedAt: string
}

export async function listMyItineraries(): Promise<{ signedIn: boolean; items: ItinerarySummary[] }> {
  const user = await appAuth.currentUser()
  if (!user) return { signedIn: false, items: [] }
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'travel-itineraries',
    user,
    overrideAccess: false,
    sort: '-updatedAt',
    limit: 50,
    depth: 0,
  })
  return {
    signedIn: true,
    items: result.docs.map((item) => ({
      id: item.id,
      title: item.title,
      startLocation: item.startLocation,
      days: item.days,
      updatedAt: item.updatedAt,
    })),
  }
}

export async function renameItinerary(id: string, title: string): Promise<ActionResult> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, signedIn: false, message: 'Sign in to edit itineraries.' }
  const cleanTitle = String(title).trim().slice(0, 160)
  if (!/^[a-zA-Z0-9-]{8,80}$/.test(id) || cleanTitle.length < 2) return { ok: false, message: 'Enter a valid itinerary title.' }
  const payload = await getPayloadClient()
  await payload.update({ collection: 'travel-itineraries', id, data: { title: cleanTitle }, user, overrideAccess: false })
  return { ok: true, signedIn: true, message: 'Itinerary renamed.' }
}

export async function deleteItinerary(id: string): Promise<ActionResult> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, signedIn: false, message: 'Sign in to delete itineraries.' }
  if (!/^[a-zA-Z0-9-]{8,80}$/.test(id)) return { ok: false, message: 'Invalid itinerary.' }
  const payload = await getPayloadClient()
  await payload.delete({ collection: 'travel-itineraries', id, user, overrideAccess: false })
  return { ok: true, signedIn: true, message: 'Itinerary deleted.' }
}
