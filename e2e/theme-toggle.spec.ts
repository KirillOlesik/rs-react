import { expect, test } from '@playwright/test';

test.describe('Theme toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('toggles data-theme between light and dark', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', /light|dark/u);
    const before = await html.getAttribute('data-theme');
    const expected = before === 'dark' ? 'light' : 'dark';

    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', expected);
  });

  test('theme persists across reload via localStorage', async ({ page }) => {
    const html = page.locator('html');
    const before = await html.getAttribute('data-theme');
    const expected = before === 'dark' ? 'light' : 'dark';

    await page.getByTestId('theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', expected);

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', expected);
  });
});
