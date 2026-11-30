import { defineConfig } from 'astro/config';

// Cloudflare Pages exposes CF_PAGES_URL at build time; SITE_URL overrides it (custom domain).
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || process.env.CF_PAGES_URL || undefined,
  vite: {
    plugins: [
      {
        // Dev-сервер не віддає index.html для каталогів у public/, тож /admin дає 404.
        name: 'admin-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url && /^\/admin\/?(\?.*)?$/.test(req.url)) req.url = '/admin/index.html';
            next();
          });
        },
      },
    ],
  },
  server: { host: true, port: 4321 },
});
