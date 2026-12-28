import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';

const cart = useCartStore.getState;

describe('cart store', () => {
  beforeEach(() => {
    cart().clearCart();
  });

  it('combines repeated additions and keeps unrelated item references stable', () => {
    cart().addItem(1);
    cart().addItem(2);
    const previous = cart().items;
    cart().addItem(1);
    expect(cart().items).toEqual([
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ]);
    expect(previous[0].quantity).toBe(1);
    expect(cart().items[1]).toBe(previous[1]);
  });

  it('keeps the quantity at one until the product is explicitly removed', () => {
    cart().addItem(4);
    cart().increaseQuantity(4);
    expect(cart().items[0].quantity).toBe(2);
    cart().decreaseQuantity(4);
    cart().decreaseQuantity(4);
    expect(cart().items[0].quantity).toBe(1);
    cart().removeItem(4);
    expect(cart().items).toEqual([]);
  });

  it('restores saved items and clears them', async () => {
    cart().addItem(2);
    const saved = localStorage.getItem('mini-shop-cart');
    expect(saved).toBeTruthy();
    cart().clearCart();
    expect(cart().items).toEqual([]);
    localStorage.setItem('mini-shop-cart', String(saved));
    await useCartStore.persist.rehydrate();
    expect(cart().items).toEqual([{ productId: 2, quantity: 1 }]);
  });
});
