import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './helpers/catalog';

test.describe('Routing', () => {
  test('unknown route renders 404 with link back to catalog', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/definitely-unknown-route');

    await expect(page.getByText(/404/i)).toBeVisible();

    await page.getByRole('link', { name: 'Characters' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('About page is reachable via nav link', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/');

    await page.getByRole('link', { name: 'About' }).click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole('heading', { name: /about/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /rs school/i })).toBeVisible();
  });
});
