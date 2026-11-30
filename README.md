# JustCitizen

Промо-сайт JustCitizen: Astro (статичний HTML), контент у git, адмінка Sveltia CMS на `/admin`, хостинг Cloudflare Pages.

## Локальна розробка (Docker)

```bash
docker compose up --build      # dev-сервер на http://localhost:4321
docker compose down            # зупинити
```

Без Docker (Node ≥ 22.23): `npm ci && npm run dev`.

## Збірка

```bash
docker compose run --rm web npm run build   # результат у dist/
# або локально: npm run build
npm run preview                              # перегляд dist
```

## Деплой

Cloudflare Pages підключений до GitHub-репозиторію: build command `npm run build`, output directory `dist`.
Кожен коміт в основну гілку запускає збірку й деплой.

## Контент

| Що | Де |
|---|---|
| Треки | `src/content/tracks/*.md` |
| Релізи | `src/content/releases/*.md` |
| Стилі | `src/content/styles/*.md` |
| Тексти сайту | `src/content/site.json` |
| Аудіо / обкладинки | `public/media/` (шлях у контенті: `/media/...`) |

Схеми (Zod) — `src/content.config.ts` і `src/lib/site.ts`; невалідний контент валить `npm run build`.

## Адмінка (Sveltia CMS)

`/admin` → `public/admin/config.yml`. Колекції: Tracks, Releases, Styles, Site.

- **Локально:** `docker compose up`, відкрити http://localhost:4321/admin, натиснути «Work with Local Repository» і вибрати корінь репозиторію (Chromium/Edge, File System Access). Збереження пише файли в `src/content/*`; обкладинки йдуть у `public/media/covers`, аудіо — у `public/media/audio` (у контенті шляхи `/media/covers/...`, `/media/audio/...`). Після збереження `npm run build` має проходити.
- **Прод:** «Sign In with GitHub» через OAuth Worker. У `config.yml` у `backend.base_url` потрібно вказати URL наявного Worker (зараз плейсхолдер). Репозиторій: `newage/justcitizen`, гілка `main`.

## OAuth Worker для CMS

`workers/auth` — окремий Worker для входу в `/admin`, інструкція в `workers/auth/README.md`.

## Cloudflare Worker (Static Assets)

`wrangler.jsonc` описує Worker `justcitizen`, що збирає проєкт (`npm run build`) і віддає `dist/` як статичні файли.

```bash
npx wrangler login
npm run deploy        # build + wrangler deploy
npm run cf:dev        # локальний Worker поверх dist
```

Автодеплой: Workers & Pages → Create → Import a repository → `newage/justcitizen`; Build command `npm run build`, Deploy command `npx wrangler deploy`.

## Cloudflare Pages (альтернатива)

Workers & Pages → Create → Pages → Connect to Git → `newage/justcitizen`:

- Build command: `npm run build`
- Build output directory: `dist`
- Node: 22.23+ (змінна `NODE_VERSION=24`)
- Опційно `SITE_URL` для кастомного домену (інакше береться `CF_PAGES_URL` для OG-посилань)

## Тести

```bash
npx playwright install chromium   # один раз
npm test                          # збирає сайт, піднімає preview, ганяє tests/
```

Плеєр у тестах емулює play/pause (Chromium Playwright не декодує AAC); реальне відтворення перевірено в Google Chrome.

## Lighthouse (локально, mobile, збірка `dist`)

Performance 0.90 · Accessibility 0.98
