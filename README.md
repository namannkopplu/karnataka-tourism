# Karnataka Tourism — Smart Local Tourism & Trip Planner

An interactive Karnataka Tourism portal built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Supabase** (Authentication, PostgreSQL & Row Level Security).

## Features
- **31-District Explorer (`/explore`, `/districts/[slug]`)**: Photo cards, search, category & popularity filters, Hidden Gems (`/hidden-gems`), and interactive SVG district map (`/map`).
- **Smart Trip Planner (`/plan`)**: 3-step planner with starting city autocomplete & geolocation, date validation, 31-district & attraction tile picker, pace/transport/stay/dietary preferences, interactive route map, day-by-day Morning/Afternoon/Evening itinerary, itemized budget calculator, live editing, and cloud trip saving.
- **Supabase Authentication (`/account`)**: Email/password sign up & login, Google OAuth, email verification, forgot/reset password, profile editing, and persistent sessions.
- **Saved Favourites (`/saved`)**: Heart/save attractions synced to `saved_places` in Supabase.
- **Local Business Portal (`/businesses`)**: Public directory of approved local businesses plus registration form (`pending` → `approved` / `rejected`).
- **Admin Dashboard (`/admin-portal`)**: Role-protected via `user_roles` & RLS to approve/reject businesses, view users, and manage destinations.

## Local Setup

1. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your Supabase credentials from **Supabase Dashboard → Project Settings → API**:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. **Run the Supabase SQL migration**
   In **Supabase Dashboard → SQL Editor → New Query**, paste and run `supabase/migrations/001_karnataka_tourism.sql`.

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Production Deployment (Vercel)

1. Push this repository to GitHub (`.env.local`, `node_modules/`, `.next/`, and `data/*.db` are excluded via `.gitignore`).
2. Import the repository in **Vercel** with Root Directory `./`.
3. Add the following Environment Variables in **Vercel → Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your production `https://your-app.vercel.app` URL)
4. Update **Supabase Dashboard → Authentication → URL Configuration**:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: `https://your-app.vercel.app/auth/callback` and `https://your-app.vercel.app/account`
