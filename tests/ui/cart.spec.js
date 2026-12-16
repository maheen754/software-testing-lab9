const { test, expect } = require('@playwright/test');

// Requirement: adding one available product to an empty cart makes the count 1
// and shows the product in the cart. (The demo app has no login, so the
// "authenticated user" precondition is NOT covered.)
test('adding one product to an empty cart updates count and cart list', async ({ page }) => {
  await page.goto('/');
  const count = page.getByTestId('cart-count');
  const items = page.getByRole('list', { name: 'Cart' }).getByRole('listitem');

  await expect(count).toHaveText('0');
  await expect(items).toHaveCount(0);

  await page.getByRole('button', { name: 'Add Notebook to cart' }).click();

  await expect(count).toHaveText('1');
  await expect(items).toHaveText(['Notebook']);
});
