<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Product

Operator admin for Greystones & Beyond / The Wellness Hub.

- Backend: `mauriquelabs/greystones-and-beyond-api` (`API_URL`)
- Public site: `mauriquelabs/wellness-hub` — do **not** put operator routes there
- Auth: JWT in httpOnly cookie `gab_operator_token`; publish roles are `operator` and `admin`
- Account creation: first admin via API `scripts/seed_admin.py`; further operators via `/operators` (admin-only)
- Times: capture Europe/Dublin wall time; API stores UTC
- Money: integer cents
