<<<<<<< HEAD
# TransitOps — Smart Transport Operations Platform

A fully working fleet / trip / driver / maintenance / expense management system,
built from the attached wireframes, with real role-based access control (RBAC).

## Stack
- **Next.js 16** (App Router, TypeScript) — routing + server actions + middleware
- **Tailwind CSS v4** — styling
- **SQLite** via `better-sqlite3` — zero-config local database (nothing to install or host)
- **Auth.js (NextAuth v5)** — credentials login, JWT sessions, role claim
- **Zod** — validation on every server action
- **Recharts** — analytics charts
- **lucide-react** — icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to `/login`.

The database is created automatically on first run at `data/transitops.db`,
seeded with demo vehicles, drivers, trips, maintenance records, fuel logs, and
4 demo user accounts (one per role).

## Demo logins
Password for every account: **password123**

| Role | Email |
|---|---|
| Fleet Manager | fleet@transitops.io |
| Dispatcher | dispatch@transitops.io |
| Safety Officer | safety@transitops.io |
| Financial Analyst | finance@transitops.io |

## What's actually wired up (not just UI)

- **Login** — real credential check against SQLite (bcrypt-hashed passwords), JWT session with a `role` claim.
- **Route protection** — `proxy.ts` (Next's edge middleware) blocks a role from ever loading a screen it isn't permitted to see, redirecting to `/dashboard?denied=...`. Try logging in as Dispatcher and visiting `/fuel-expenses`.
- **Vehicle Registry** — the "Add Vehicle" form enforces a unique registration number server-side.
- **Trip Dispatcher** — creating a trip validates cargo weight against the selected vehicle's capacity and blocks dispatch if exceeded (mirrors the wireframe's red validation box); advancing a trip to Dispatched/Completed automatically flips the linked vehicle's and driver's status.
- **Maintenance** — logging a service record flips the vehicle to "In Shop" / back to "Available", and In-Shop vehicles disappear from the Trip Dispatcher's vehicle picker.
- **Drivers** — the suspend/reinstate action blocks a suspended driver from being assigned to new trips.
- **Fuel & Expenses** — total operational cost is computed server-side from `fuel + maintenance + tolls`, never edited directly.
- **Analytics** — fuel-efficiency, cost-per-km, and top-consumption charts are computed from the live fuel/trip tables.
- **Settings & RBAC** — the permissions matrix is stored as data in SQLite; the Fleet Manager role can edit it live, and every other page's access derives from that same table.

## Project layout

```
app/
  login/                  sign-in page + server action
  (app)/                  authenticated section (shared sidebar/topbar)
    dashboard/
    fleet/
    drivers/
    trips/
    maintenance/
    fuel-expenses/
    analytics/
    settings/
lib/
  db.ts                   SQLite schema, seed data, all queries
  nav.ts                  sidebar nav + role visibility config
auth.ts                   full NextAuth config (Node runtime, used by API route)
auth.config.ts            edge-safe config shared with the proxy/middleware
proxy.ts                  route-level RBAC enforcement (Next 16's middleware)
```

## Taking this further
- **Swap SQLite for Postgres** by replacing `lib/db.ts`'s `better-sqlite3` calls
  with Prisma once you have a real Postgres instance — the query shapes translate directly.
- **Deploy** anywhere that runs Node (Vercel, Railway, a VPS, etc). If your host
  has a read-only filesystem, move the SQLite file to a persistent volume or
  switch to hosted Postgres first.
- Set a real `AUTH_SECRET` in production — generate one with `openssl rand -base64 32`
  (see `.env.example`).
=======
# transitops-odoo
odoo hackthon
>>>>>>> 836bc593b3ed6cecebc211536d8a94e6635196e8
