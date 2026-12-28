import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Keep browser tests independent of FakeStore availability and current prices.
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({
      json: [
        {
          id: 5,
          title: 'Shirt',
          category: 'Clothes',
          price: 12.5,
          description: 'Cotton shirt',
          image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
          rating: { rate: 4, count: 8 },
        },
      ],
    }),
  );
  await page.goto('/');
});

test('add, change quantity and remove a product', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Cart (1)' }).click();
  const drawer = page.getByRole('dialog');
  const decrease = drawer.getByRole('button', { name: 'Decrease quantity of Shirt' });
  await expect(decrease).toBeDisabled();
  await drawer.getByRole('button', { name: 'Increase quantity of Shirt' }).click();
  await expect(drawer.getByText('Total')).toHaveText('Total $25.00');
  await decrease.click();
  await expect(drawer.getByText('Total')).toHaveText('Total $12.50');
  await drawer.getByRole('button', { name: 'Remove Shirt' }).click();
  await expect(drawer.getByText('Your cart is empty.')).toBeVisible();
});

test('cart survives navigation and a reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: /Shirt/u }).click();
  await expect(page.getByText('Cotton shirt')).toBeVisible();
  const cart = page.getByRole('button', { name: 'Cart (1)' });
  await expect(cart).toBeVisible();
  await page.reload();
  await cart.click();
  await expect(page.getByRole('dialog').getByText('Total')).toHaveText('Total $12.50');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByRole('link', { name: 'Back to products' }).click();
  await expect(cart).toBeVisible();
});

test('switch between dark and light themes', async ({ page }) => {
  await page.getByRole('button', { name: 'Dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
