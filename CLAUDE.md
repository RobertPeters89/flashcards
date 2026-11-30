# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Flashcards app (bootcamp project). The full ticket spec, API contract and card validation rules are in `README.md` (German). `backend/` (Express 5, TypeScript, mongoose, Better Auth with GitHub login) and `frontend/` (React 19, Vite, SWR) are independent projects with no shared code.

**Never read, edit, create or copy `.env` files.** `backend/.env.example` documents the variable names.

## Commands
Run from `backend/` or `frontend/`:
- `npm run dev`: backend on :3001, frontend on :5173
- `npm test` (vitest). Single test: `npx vitest run src/app.test.ts` or `-t "name"`
- Frontend only: `npm run build`, `npm run lint`

## Architecture
- Vite proxies `/api` to the backend, so there is one origin and no CORS. `BETTER_AUTH_URL` is the frontend address (5173).
- `backend/src/app.ts` exports `app` for Supertest. Better Auth is mounted before `express.json()`. `requireAuth` guards `/api/cards` and sets `response.locals.userId`. The card owner always comes from the session, never from the body.
- Backend tests use fake env vars from `vitest.config.ts`. They must not use `.env` or the real DB.
- Frontend auth state comes from `authClient.useSession()` (`LoginBar.tsx`). There is no router yet.
- Errors are always `{ "error": "message" }`. Another user's card or an invalid id gives 404, never 403.
- Code comments are in German. UI and error strings are in English.
