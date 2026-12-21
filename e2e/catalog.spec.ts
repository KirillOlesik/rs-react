import { expect, test } from '@playwright/test';
import { expectUrlParam, mockCharactersApi } from './helpers/catalog';

test.describe('Catalog', () => {
  test('paginates the list and syncs URL', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Rick Sanchez/i })).toBeVisible();

    await page.getByRole('button', { name: 'След' }).click();

    await expectUrlParam(page, 'page', '2');
    await expect(page.getByRole('link', { name: /Summer Smith/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Rick Sanchez/i })).toHaveCount(0);
  });

  test('search updates URL, resets page to 1 and filters list', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/?page=2');

    await expect(page.getByRole('link', { name: /Summer Smith/i })).toBeVisible();

    await page.getByLabel('Поиск персонажей').fill('rick');

    await expectUrlParam(page, 'search', 'rick');
    await expectUrlParam(page, 'page', '1');

    await expect(page.getByRole('link', { name: /Adjudicator Rick/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Summer Smith/i })).toHaveCount(0);
  });

  test('shows empty state for no search results', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/?search=zzzzz');

    await expect(page.getByText('Ничего не найдено')).toBeVisible();
    await expect(page.getByRole('button', { name: 'След' })).toHaveCount(0);
  });

  test('shows error message when API fails', async ({ page }) => {
    await mockCharactersApi(page, { failList: true });
    await page.goto('/');

    await expect(page.getByRole('alert')).toContainText('HTTP 500');
  });
});
