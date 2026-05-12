# TakChPM

Monorepo scaffold for TakChPM MVP (React + Node.js + PostgreSQL + Redis).
Includes API, Web client, worker, DB schema, and Docker Compose for local dev.

## Quick start

1. Install pnpm (or npm/yarn) and Docker.
2. Copy `.env.example` to `.env` and update values.
3. Start infra:
   `docker-compose up -d`
4. Apply DB schema:
   `psql $DATABASE_URL -f infra/db/schema.sql`
5. Install dependencies:
   `pnpm install`
6. Start dev:
   `pnpm dev`
7. Open frontend:
   `http://localhost:5173`

## Structure

- `apps/api` — Express API, Socket.IO, worker
- `apps/web` — React (Vite) frontend
- `infra/db/schema.sql` — Postgres schema
- `docker-compose.yml` — local services
