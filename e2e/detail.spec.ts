import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './helpers/catalog';

test.describe('Master-detail via Outlet', () => {
  test('opens detail beside list and closes back preserving context', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/?page=2&search=rick');

    await expect(page.getByRole('link', { name: /Rick Prime/i })).toBeVisible();

    await page.getByRole('link', { name: /Rick Prime/i }).click();

    await expect(page).toHaveURL(/\/character\/244/);

    const detail = page.getByRole('region', { name: 'Детали персонажа' });
    await expect(detail).toBeVisible();
    await expect(detail.getByRole('heading', { name: 'Rick Prime' })).toBeVisible();

    // список остался рядом
    await expect(page.getByRole('link', { name: /Tiny Rick/i })).toBeVisible();

    await detail.getByRole('button', { name: 'Закрыть' }).click();

    await expect(page).toHaveURL(/\/\?page=2&search=rick/);
    await expect(detail).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Rick Prime/i })).toBeVisible();
  });

  test('direct visit and reload on detail URL work (SPA fallback)', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/character/5?page=2&search=rick');

    const detail = page.getByRole('region', { name: 'Детали персонажа' });
    await expect(detail).toBeVisible();
    await expect(detail.getByRole('heading', { name: 'Jerry Smith' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Tiny Rick/i })).toBeVisible();

    await page.reload();

    await expect(page.getByRole('region', { name: 'Детали персонажа' })).toBeVisible();
    await expect(
      page
        .getByRole('region', { name: 'Детали персонажа' })
        .getByRole('heading', { name: 'Jerry Smith' }),
    ).toBeVisible();
  });

  test('browser back/forward keeps URL-driven detail state', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/');

    await page.getByRole('link', { name: /Rick Sanchez/i }).click();

    const detail = page.getByRole('region', { name: 'Детали персонажа' });
    await expect(detail).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(detail).toHaveCount(0);

    await page.goForward();
    await expect(page).toHaveURL(/\/character\/1/);
    await expect(detail).toBeVisible();
  });

  test('unknown character shows not found message inside detail panel', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/character/999');

    const detail = page.getByRole('region', { name: 'Детали персонажа' });
    await expect(detail).toBeVisible();
    await expect(detail.getByText('Персонаж не найден')).toBeVisible();
  });
});
