import { describe, expect, it } from 'vitest';
import { useAppStore } from './useAppStore';

describe('useAppStore', () => {
  it('initializes with empty products and cart', () => {
    const state = useAppStore.getState();
    expect(state.products).toEqual([]);
    expect(state.cart).toEqual({});
  });

  it('exposes store state via getState', () => {
    expect(useAppStore.getState()).toHaveProperty('products');
    expect(useAppStore.getState()).toHaveProperty('cart');
  });
});
