# Tasks

## 1. Каркас проєкту і Docker

- [x] 1.1 Ініціалізувати Astro-проєкт у корені (`package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`) і перевірити, що `npm run build` створює `dist/index.html`
- [x] 1.2 Додати `Dockerfile` і `compose.yaml` з dev-сервером Astro та перевірити, що після `docker compose up` сторінка відкривається на хост-порту
- [x] 1.3 Додати `.gitignore` (`node_modules`, `dist`, `.astro`) і `README.md` з командами Docker, збірки та деплою; перевірити, що команди з README виконуються як написано

## 2. Контент і медіа

- [x] 2.1 Скопіювати аудіо й обкладинки з `.agents/propose/audio/*` у `public/media/audio` і `public/media/covers`; перевірити, що файли відповідають оригіналам (checksum)
- [x] 2.2 Описати схеми Zod для tracks, releases, styles і `site.json` у `src/content.config.ts`; перевірити, що трек без `title` валить `npm run build`
- [x] 2.3 Створити початковий контент: 3 треки (Surgical Precision, La Berceuse Lunatique, End of all... (Usa remix)), релізи (Alice in the HyperLand, The Best: Synthetic Zenith, Emma з Suno-посиланнями), стилі (Hard Techno, Industrial Hardcore, Schranz, Frenchcore, Speedcore, Happy Hardstyle) і `site.json` з текстами з макета; перевірити, що збірка проходить

## 3. Сторінка за макетом

- [x] 3.1 Перенести глобальні стилі й шрифти з `Acid.dc.html` у `src/styles/global.css` та layout; перевірити візуально, що hero й тло збігаються з макетом
- [x] 3.2 Реалізувати Hero, header із навігацією й мобільним меню, бігучий рядок; перевірити пункти навігації та меню на ширині ≤760 px
- [x] 3.3 Реалізувати секції About (featured-трек з `site.json`), Styles (плашки без лінків), Releases (з градієнт-фолбеком без cover), Tracks (без перемикача «показати всі»), CTA, footer; перевірити, що немає «[TRACK TITLE]», «[COVER]», Trance/Doom/Metal і «Open on Suno» у Styles
- [x] 3.4 Додати `<head>`-метадані (title, description, OG з hero) і `prefers-reduced-motion`; перевірити їх у `dist/index.html`

## 4. Аудіоплеєр

- [x] 4.1 Реалізувати спільний плеєр (один `<audio>`, play/pause, seek, час, wave-індикатор, без автозапуску) на ванільному TS; перевірити вручну в браузері play/pause/seek
- [x] 4.2 Підключити картки Tracks: трек з аудіо завантажується в плеєр, без аудіо веде на `sunoUrl`; перевірити, що вибір другого треку зупиняє перший
- [x] 4.3 Додати e2e/smoke-тест (Playwright або еквівалент у контейнері) на ці сценарії та лінки Suno без JS; перевірити, що тест проходить

## 5. CMS і деплой

- [ ] 5.1 Додати `public/admin/index.html` і `config.yml` Sveltia з колекціями tracks, releases, styles, `site.json`, `media_folder`/`public_folder` і backend GitHub з `base_url` наявного OAuth Worker; перевірити, що `/admin` завантажується локально й показує колекції
- [ ] 5.2 Перевірити в режимі локального репозиторію, що створення треку в CMS пише `.md` у `src/content/tracks` і файли в `public/media`, а збірка проходить; задокументувати кроки в README
- [ ] 5.3 Налаштувати Cloudflare Pages для репозиторію (build `npm run build`, output `dist`) і задокументувати параметри (вхід у CMS через OAuth Worker); перевірити деплой за URL Pages і вхід у `/admin`

## 6. Інтеграційна перевірка

- [x] 6.1 Пройти всі сценарії зі `specs/` на зібраному `dist` (секції, плеєр, мобільне меню, режим без JS) і перевірити відсутність консольних помилок
- [x] 6.2 Перевірити Lighthouse (performance/accessibility) на зібраній сторінці й зафіксувати результат у README
