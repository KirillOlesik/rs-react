import { beforeEach, describe, expect, it } from 'vitest';
import { selectCartCount, selectCartItems, selectCartTotal, useAppStore } from './useAppStore';
import type { Product } from '../types';

const productA: Product = {
  id: 1,
  title: 'A',
  price: 10,
  image: 'a.png',
  description: 'A',
};

const productB: Product = {
  id: 2,
  title: 'B',
  price: 25,
  image: 'b.png',
  description: 'B',
};

describe('useAppStore cart actions — basic', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('starts with empty cart', () => {
    expect(useAppStore.getState().cart).toEqual({});
  });

  it('addItem adds a new item with quantity 1', () => {
    useAppStore.getState().addItem(productA);
    expect(useAppStore.getState().cart[productA.id]).toEqual({
      product: productA,
      quantity: 1,
    });
  });

  it('addItem increments quantity for an existing item', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productA);
    expect(useAppStore.getState().cart[productA.id]?.quantity).toBe(2);
  });

  it('removeItem deletes the cart entry', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().removeItem(productA.id);
    expect(useAppStore.getState().cart[productA.id]).toBeUndefined();
  });
});

describe('useAppStore cart actions — quantity and clearing', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('setQuantity updates quantity', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().setQuantity(productA.id, 5);
    expect(useAppStore.getState().cart[productA.id]?.quantity).toBe(5);
  });

  it('setQuantity with 0 removes the item', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().setQuantity(productA.id, 0);
    expect(useAppStore.getState().cart[productA.id]).toBeUndefined();
  });

  it('setQuantity on non-existent item does nothing', () => {
    useAppStore.getState().setQuantity(999, 3);
    expect(useAppStore.getState().cart[999]).toBeUndefined();
  });

  it('clearCart empties the cart', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productB);
    useAppStore.getState().clearCart();
    expect(useAppStore.getState().cart).toEqual({});
  });
});

describe('useAppStore immutability', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('addItem produces a new cart object reference', () => {
    const before = useAppStore.getState().cart;
    useAppStore.getState().addItem(productA);
    const after = useAppStore.getState().cart;
    expect(after).not.toBe(before);
  });
});

describe('selectors', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('selectCartCount sums quantities', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productB);
    expect(selectCartCount(useAppStore.getState())).toBe(3);
  });

  it('selectCartTotal sums price * quantity', () => {
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productA);
    useAppStore.getState().addItem(productB);
    expect(selectCartTotal(useAppStore.getState())).toBe(45);
  });

  it('selectCartItems returns array of CartItem', () => {
    useAppStore.getState().addItem(productA);
    expect(selectCartItems(useAppStore.getState())).toEqual([{ product: productA, quantity: 1 }]);
  });
});

describe('initial products', () => {
  it('loads products from local json', () => {
    const products = useAppStore.getState().products;
    expect(products.length).toBeGreaterThan(0);
    expect(products[0]).toHaveProperty('id');
    expect(products[0]).toHaveProperty('title');
    expect(products[0]).toHaveProperty('price');
  });
});

describe('selective subscription (subscribeWithSelector)', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('cart subscription does not fire on unrelated products change', () => {
    let fires = 0;
    const unsub = useAppStore.subscribe(
      (state) => state.cart,
      () => {
        fires += 1;
      },
    );

    useAppStore.setState({ products: [...useAppStore.getState().products] });
    expect(fires).toBe(0);

    useAppStore.getState().addItem(productA);
    expect(fires).toBe(1);

    unsub();
  });
});
