# tabnews-ai

Development of the platform Tab News using agentic development.

## Stack

- Next.js (App Router, under `app/`), React, plain JavaScript (no TypeScript); exact versions are pinned in `package.json`
- Keep it minimal: the least code possible, following modern Next.js conventions

## Commands

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm test` — build, start the server on port 3001, run Vitest tests in `tests/`, then stop the server
- `npm run lint` — lint with ESLint
- `npm run format` — format with Prettier (`npm run format:check` only checks)

## Deployment

- GitHub: https://github.com/mikemorcerf/tabnews-ai
- Vercel deploys every push to `main` automatically: https://tabnews-ai.vercel.app
