import { beforeEach, describe, expect, it } from 'vitest';
import { useAppStore } from './useAppStore';
import type { Product } from '../types';

const productA: Product = {
  id: 1,
  title: 'A',
  price: 10,
  image: 'a.png',
};

describe('cart persistence', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
    window.localStorage.clear();
  });

  it('persists cart to localStorage on change', () => {
    useAppStore.getState().addItem(productA);
    const raw = window.localStorage.getItem('minishop-cart');
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw!) as {
      state: { cart: Record<string, { quantity: number }> };
    };
    expect(parsed.state.cart['1']?.quantity).toBe(1);
  });

  it('rehydrates cart from localStorage', async () => {
    window.localStorage.setItem(
      'minishop-cart',
      JSON.stringify({
        state: { cart: { 1: { product: productA, quantity: 3 } } },
        version: 0,
      }),
    );
    await useAppStore.persist.rehydrate();
    expect(useAppStore.getState().cart[1]?.quantity).toBe(3);
  });

  it('falls back to empty cart on corrupt JSON', async () => {
    window.localStorage.setItem('minishop-cart', 'not-json{');
    await useAppStore.persist.rehydrate();
    expect(useAppStore.getState().cart).toEqual({});
  });

  it('falls back to empty cart on invalid shape', async () => {
    window.localStorage.setItem(
      'minishop-cart',
      JSON.stringify({ state: { cart: 'not-an-object' }, version: 0 }),
    );
    await useAppStore.persist.rehydrate();
    expect(useAppStore.getState().cart).toEqual({});
  });

  it('starts with empty cart when storage is empty', async () => {
    window.localStorage.removeItem('minishop-cart');
    await useAppStore.persist.rehydrate();
    expect(useAppStore.getState().cart).toEqual({});
  });
});
