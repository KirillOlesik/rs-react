import { test, expect } from '@playwright/test';

test('app loads and shows products heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /products/iu })).toBeVisible();
});
