import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from './App';
import { ThemeProvider } from './context/ThemeProvider';
import { useCartStore } from './stores/cartStore';
import { useProductStore } from './stores/productStore';
import type { Product } from './types/product';

const shirt: Product = {
  id: 5,
  title: 'Shirt',
  category: 'Clothes',
  price: 12.5,
  description: 'Cotton shirt',
  image: '/shirt.png',
  rating: { rate: 4, count: 8 },
};

function renderShop() {
  const user = userEvent.setup();
  render(<App />, { wrapper: ThemeProvider });
  return user;
}

beforeEach(() => {
  window.history.replaceState(null, '', '/#/');
  useCartStore.getState().clearCart();
  useProductStore.setState(useProductStore.getInitialState());
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(Response.json([shirt]))),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it('shows the selected product and derives the header count from quantities', async () => {
  const user = renderShop();
  await user.click(await screen.findByRole('link', { name: /Shirt/u }));
  expect(await screen.findByText('Cotton shirt')).toBeInTheDocument();
  const add = screen.getByRole('button', { name: 'Add to cart' });
  await user.click(add);
  await user.click(add);
  await user.click(screen.getByRole('button', { name: 'Cart (2)' }));
  const dialog = within(screen.getByRole('dialog'));
  expect(dialog.getByText('Total')).toHaveTextContent('$25.00');
  await user.click(dialog.getByRole('button', { name: 'Decrease quantity of Shirt' }));
  expect(dialog.getByText('Total')).toHaveTextContent('$12.50');
  await user.click(dialog.getByRole('button', { name: 'Increase quantity of Shirt' }));
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Cart (2)' }));
  await user.click(screen.getByRole('button', { name: 'Remove Shirt' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
});

it('clears a cart from the catalogue and closes the drawer', async () => {
  const user = renderShop();
  await user.click(await screen.findByRole('button', { name: 'Add to cart' }));
  await user.click(screen.getByRole('button', { name: 'Cart (1)' }));
  await user.click(screen.getByRole('button', { name: 'Clear cart' }));
  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.getByRole('button', { name: 'Cart (0)' })).toBeInTheDocument();
});

it('toggles the theme through the provider in both directions', async () => {
  const user = renderShop();
  await screen.findByText('Shirt');
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  await user.click(screen.getByRole('button', { name: 'Dark mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  await user.click(screen.getByRole('button', { name: 'Light mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

it('reports API failures', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(new Response(null, { status: 503 }))),
  );
  renderShop();
  expect(await screen.findByRole('alert')).toHaveTextContent('503');
});

it('shows a fallback for an unknown product', async () => {
  window.history.replaceState(null, '', '/#/products/999');
  renderShop();
  expect(await screen.findByText('Product not found!')).toBeInTheDocument();
});
