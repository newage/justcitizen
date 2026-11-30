# justcitizen-auth

OAuth-проксі GitHub для Sveltia CMS (`/admin`). Роути: `GET /auth`, `GET /callback`. Токен не логується; `state` підписаний HMAC + HttpOnly cookie.

## Розгортання

1. Деплой: `cd workers/auth && npm install && npx wrangler login && npm run deploy` → отримаєте URL `https://justcitizen-auth.<account>.workers.dev`.
2. GitHub → Settings → Developer settings → OAuth Apps → New:
   - Homepage URL: URL сайту
   - Authorization callback URL: `https://justcitizen-auth.<account>.workers.dev/callback`
3. Секрети: `npx wrangler secret put GITHUB_OAUTH_ID` і `npx wrangler secret put GITHUB_OAUTH_SECRET`.
4. У `wrangler.jsonc` поставити `ALLOWED_ORIGIN` = origin сайту (де відкривається `/admin`, без слеша) і задеплоїти ще раз.
5. У `public/admin/config.yml` поставити `backend.base_url` = URL Worker, задеплоїти сайт.

Тести: `npm test`.
