import type { Page } from '@playwright/test';

export async function addFirstProduct(page: Page): Promise<void> {
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
}
