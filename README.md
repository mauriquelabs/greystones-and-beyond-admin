# Greystones & Beyond Operator

Separate operator client for [Greystones & Beyond](https://thewellnesshubireland.com). This app is not part of the public website bundle (`wellness-hub`) and is not served from the API image.

It talks to [`greystones-and-beyond-api`](https://github.com/mauriquelabs/greystones-and-beyond-api) over versioned HTTP JSON:

- `POST /v1/auth/login`
- `GET /v1/me`
- `/v1/admin/*` publishing and CRM routes

## Stack

- Next.js App Router + TypeScript
- Server Actions + httpOnly JWT cookie
- Brand tokens aligned with the public site (Fraunces / Figtree / olive–sea–gold)

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with an `operator` or `admin` account from the API (`scripts/seed_admin.py`).

Ensure the API `CORS_ORIGINS` includes this app’s origin when calling from the browser is needed. Server-side fetches from this app do not require CORS.

## v1 scope

- Login gated to publish roles (`operator`, `admin`)
- Events: list, create, edit, publish/unpublish, delete
- Ticket types and registrations on an event
- Venues
- Enquiries inbox
- Contact export (CSV / JSON)
- Stub nav for listings, magazine, and plans

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

## Deploy

Host as its own Vercel project. Set `API_URL` to the staging or production API origin, then add the Vercel URL to the API’s `CORS_ORIGINS` secret.
