import { test, expect, type Page } from '@playwright/test';

// Playwright-Chromium не декодує AAC (m4a), тому play/pause емулюємо, а перевіряємо логіку плеєра.
async function stubMedia(page: Page) {
  await page.addInitScript(() => {
    const proto = HTMLMediaElement.prototype;
    const state = new WeakMap<HTMLMediaElement, boolean>();
    Object.defineProperty(proto, 'paused', { get() { return state.get(this) ?? true; }, configurable: true });
    proto.play = function () { state.set(this, false); this.dispatchEvent(new Event('play')); return Promise.resolve(); };
    proto.pause = function () { if (state.get(this) === false) { state.set(this, true); this.dispatchEvent(new Event('pause')); } };
  });
}

test('sections, styles and releases', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  for (const id of ['start', 'about', 'styles', 'releases', 'tracks']) await expect(page.locator(`#${id}`)).toBeVisible();
  const body = await page.locator('body').innerText();
  for (const bad of ['[TRACK TITLE', '[COVER]', 'Trance', 'Doom', 'Metal']) expect(body).not.toContain(bad);
  await expect(page.locator('#styles a')).toHaveCount(0);
  await expect(page.locator('#styles li')).toHaveCount(6);
  await expect(page.locator('#releases a')).toHaveCount(3);
  await expect(page.locator('#tracks [data-track]')).toHaveCount(3);
  await expect(page.getByRole('button', { name: /show all|show less/i })).toHaveCount(0);
  expect(errors.filter((e) => !/fonts\.(googleapis|gstatic)|ERR_/.test(e))).toEqual([]);
});

test('featured track starts paused and play/pause toggles', async ({ page }) => {
  await stubMedia(page);
  await page.goto('/');
  const player = page.locator('[data-player]');
  await expect(player.locator('[data-p-title]')).toHaveText('La Berceuse Lunatique');
  const toggle = player.getByRole('button', { name: 'Play' });
  expect(await player.locator('audio').evaluate((a: HTMLAudioElement) => a.paused)).toBe(true);
  await toggle.click();
  await expect(player.getByRole('button', { name: 'Pause' })).toBeVisible();
  await player.getByRole('button', { name: 'Pause' }).click();
  await expect(player.getByRole('button', { name: 'Play' })).toBeVisible();
});

test('picking another track switches the shared player', async ({ page }) => {
  await stubMedia(page);
  await page.goto('/');
  const player = page.locator('[data-player]');
  await player.getByRole('button', { name: 'Play' }).click();
  await page.locator('[data-track][data-slug="end-of-all-usa-remix"]').click();
  await expect(player.locator('[data-p-title]')).toHaveText('End of all... (Usa remix)');
  await expect(player.locator('audio')).toHaveAttribute('src', '/media/audio/end-of-all-usa-remix.m4a');
  await expect(player.getByRole('button', { name: 'Pause' })).toBeVisible();
  expect(await page.locator('audio').count()).toBe(1);
});

test('mobile menu opens and closes at <=760px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await expect(page.locator('nav[aria-label="Menu"]')).toBeHidden();
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu.getByRole('link')).toHaveCount(5);
  await menu.getByRole('link', { name: /Releases/ }).click();
  await expect(menu).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('sections visible and Suno links work', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#tracks')).toBeVisible();
    await expect(page.locator('#releases a[href^="https://suno.com/"]')).toHaveCount(3);
    await expect(page.locator('#tracks [data-track]').first()).toHaveAttribute('href', /suno\.com/);
  });
});

test('head metadata', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/JustCitizen/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /hero-og.*\.jpg/);
});
