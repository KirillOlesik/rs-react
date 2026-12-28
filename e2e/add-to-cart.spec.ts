import { expect, test } from '@playwright/test';
import { addFirstProduct } from './helpers';

test.describe('Add to cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('cart summary shows 1 item and price after adding', async ({ page }) => {
    const summary = page.getByRole('button', { name: /cart,/iu });
    await expect(summary).toContainText('0');

    await addFirstProduct(page);

    await expect(summary).toContainText('1');
    await expect(summary).not.toContainText('$0.00');
  });

  test('adding same product twice increases count to 2', async ({ page }) => {
    await addFirstProduct(page);
    await addFirstProduct(page);
    await expect(page.getByRole('button', { name: /cart,/iu })).toContainText('2');
  });
});
