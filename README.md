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

## Accounts

There is no public sign-up. Bootstrap the first **admin** on the API, then create **operators** from this UI.

### 1. Seed the first admin (API)

In the API repo, against local Postgres:

```bash
uv run python scripts/seed_admin.py --email you@example.com --password 'choose-a-password'
```

On staging Fly:

```bash
fly ssh console --app greystones-api-staging \
  -C "python scripts/seed_admin.py --email you@example.com --password '<password>'"
```

If that email already existed as an operator, the script replaces its roles with `admin`. Sign in again so the JWT includes `admin`.

### 2. Sign in here

Open the operator app and sign in with that admin email/password. Only `operator` and `admin` roles can enter.

### 3. Create more operators (admin UI)

Admins see **Operators** in the sidebar. That form calls `POST /v1/admin/create-account` and can assign only the `operator` role. It cannot create another admin.

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `API_URL` to your API origin (staging or local uvicorn).

Server-side fetches from this app do not require CORS. Add this app’s origin to the API `CORS_ORIGINS` only if you later call the API from the browser.

## v1 scope

- Login gated to publish roles (`operator`, `admin`)
- Events: list, create, edit, publish/unpublish, delete
- Ticket types and registrations on an event
- Venues
- Enquiries inbox
- Contact export (CSV / JSON)
- Create operator (admin-only)
- Stub nav for listings, magazine, and plans

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
npm run ci
```

GitHub Actions runs `lint`, `typecheck`, `test`, and `build` on pushes and pull requests.

## Deploy

Host as its own Vercel project (`greystones-and-beyond-admin`). Set `API_URL` to the staging or production API origin.
