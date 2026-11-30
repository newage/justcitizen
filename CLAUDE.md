# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

JustCitizen promo site: Astro 7 static output (single page, `src/pages/index.astro`), content in git, Sveltia CMS admin at `/admin`, hosted on Cloudflare (Workers Static Assets via `wrangler.jsonc`, or Pages). UI copy and docs are in Ukrainian.

## Commands

- `npm run dev` — dev server on :4321 (or `docker compose up --build`, the intended local setup; compose runs as your UID/GID and bind-mounts the repo)
- `npm run build` — static build to `dist/`; **invalid content fails the build** (Zod schemas)
- `npm test` — Playwright (chromium); its `webServer` runs `npm run build` then `astro preview` on :4322. First time: `npx playwright install chromium`
- Single test: `npx playwright test tests/site.spec.ts -g "<test name>"`
- `npm run deploy` / `npm run cf:dev` — wrangler deploy / local Worker over `dist`

Node ≥ 22.23 required.

## Architecture

- **Content model**: Markdown collections `src/content/{tracks,releases,styles}/*.md` (schemas in `src/content.config.ts`) plus `src/content/site.json` (schema and parsed `site` export in `src/lib/site.ts`). Media paths must start with `/media/` and live in `public/media/`.
- `src/lib/content.ts` turns collections into view models (`TrackView`, sorted by `order`). `site.about.featuredTrack` must match a track slug or the build throws.
- UI: `src/layouts/Layout.astro`, `components/Header.astro`, `components/Player.astro`; client behavior in `src/scripts/player.ts` and `menu.ts`; styles in `src/styles/global.css`.
- **CMS**: `public/admin/config.yml` mirrors the content schemas — when you change a Zod schema or collection fields, update the CMS config too. Locally it works via "Work with Local Repository"; in prod via GitHub OAuth through the separate Worker in `workers/auth` (own package.json/wrangler config; `backend.base_url` in `config.yml` is still a placeholder).
- Tests: the player is tested with emulated play/pause because Playwright's Chromium can't decode AAC (`.m4a`).
- `SITE_URL` (or `CF_PAGES_URL`) sets Astro `site` for OG links.

## Workflow / specs

Uses OpenSpec (`openspec/`, active change in `openspec/changes/promo-site-astro`) with spec-driven skills/commands in `.claude/`. Original design assets and the setup brief live in `.agents/propose/` (design, audio, covers, `setup.md`).
