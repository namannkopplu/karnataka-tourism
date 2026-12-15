# Karnataka Tourism — Smart Local Tourism & Trip Planner

An interactive Karnataka Tourism portal built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Supabase** (Authentication, PostgreSQL & Row Level Security).

## Features
- **31-District Explorer (`/explore`, `/districts/[slug]`)**: Photo cards, search, category & popularity filters, Hidden Gems (`/hidden-gems`), and interactive SVG district map (`/map`).
- **Smart Trip Planner (`/plan`)**: 3-step planner with starting city autocomplete & geolocation, date validation, 31-district & attraction tile picker, pace/transport/stay/dietary preferences, interactive route map, day-by-day Morning/Afternoon/Evening itinerary, itemized budget calculator, live editing, and cloud trip saving.
- **Supabase Authentication (`/account`)**: Email/password sign up & login, Google OAuth, email verification, forgot/reset password, profile editing, and persistent sessions.
- **Saved Favourites (`/saved`)**: Heart/save attractions synced to `saved_places` in Supabase.
- **Local Business Portal (`/businesses`)**: Public directory of approved local businesses plus registration form (`pending` → `approved` / `rejected`).
- **Admin Dashboard (`/admin-portal`)**: Role-protected via `user_roles` & RLS to approve/reject businesses, view users, and manage destinations.


