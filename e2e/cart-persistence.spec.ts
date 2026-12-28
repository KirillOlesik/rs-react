import { expect, test } from '@playwright/test';
import { addFirstProduct } from './helpers';

test.describe('Cart persistence', () => {
  test('cart summary persists across navigation', async ({ page }) => {
    await page.goto('/');
    await addFirstProduct(page);
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('1');

    await page.getByRole('link', { name: /cart page/iu }).click();
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('1');

    await page.getByRole('link', { name: /mini-shop/iu }).click();
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('1');
  });

  test('cart survives full page reload (localStorage)', async ({ page }) => {
    await page.goto('/');
    await addFirstProduct(page);
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('1');

    await page.reload();
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('1');
  });
});
