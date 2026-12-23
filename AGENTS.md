# tabnews-ai

Development of the platform Tab News using agentic development.

## Stack

- Next.js (App Router, under `app/`), React, plain JavaScript (no TypeScript); exact versions are pinned in `package.json`
- Keep it minimal: the least code possible, following modern Next.js conventions

## Testing

- Every route must have an E2E test in `tests/` that makes real HTTP requests to the running server, which uses the real database — no mocks

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm test` — start the local database, build, start the server on port 3001, run Vitest tests in `tests/`, then stop the server
- `npm run lint` — lint with ESLint
- `npm run format` — format with Prettier (`npm run format:check` only checks)
- `docker compose up -d` — start the local Postgres 19.0 database (credentials in `.env.development`); `docker compose down` stops it

## Deployment

- GitHub: https://github.com/mikemorcerf/tabnews-ai
- Vercel deploys every push to `main` automatically: https://tabnews-ai.vercel.app
