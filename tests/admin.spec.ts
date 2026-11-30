import { test, expect } from '@playwright/test';

test('/admin віддає Sveltia CMS і конфіг з усіма колекціями', async ({ page, request }) => {
  await page.route('**/sveltia-cms.js', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  const res = await page.goto('/admin/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('script[src*="sveltia-cms"]')).toHaveCount(1);

  const cfg = await (await request.get('/admin/config.yml')).text();
  for (const name of ['tracks', 'releases', 'styles', 'settings']) expect(cfg).toContain(`name: ${name}`);
  expect(cfg).toContain('src/content/site.json');
  expect(cfg).toMatch(/media_folder: public\/media/);
});
