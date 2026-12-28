import { expect, test } from '@playwright/test';
import { addFirstProduct } from './helpers';

test.describe('Change quantity in cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await addFirstProduct(page);
    await page.getByRole('link', { name: /cart page/iu }).click();
  });

  test('increase and decrease buttons update quantity', async ({ page }) => {
    const cartPage = page.getByRole('region', { name: /cart page/iu });
    const qty = cartPage.getByTestId('qty-1');
    await expect(qty).toHaveText('1');

    await cartPage.getByRole('button', { name: /increase/iu }).click();
    await expect(qty).toHaveText('2');

    await cartPage.getByRole('button', { name: /decrease/iu }).click();
    await expect(qty).toHaveText('1');
  });

  test('decreasing to zero removes the item', async ({ page }) => {
    const cartPage = page.getByRole('region', { name: /cart page/iu });
    await cartPage.getByRole('button', { name: /decrease/iu }).click();
    await expect(cartPage.getByTestId('cart-empty')).toBeVisible();
  });

  test('remove button deletes the item', async ({ page }) => {
    const cartPage = page.getByRole('region', { name: /cart page/iu });
    await cartPage.getByRole('button', { name: /remove/iu }).click();
    await expect(cartPage.getByTestId('cart-empty')).toBeVisible();
  });
});
