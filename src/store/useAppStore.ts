import { create } from 'zustand';
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';
import type { CartItem, Product } from '../types';
import productsData from '../data/products.json';

export interface AppState {
  products: Product[];
  cart: Record<number, CartItem>;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const initialProducts: Product[] = productsData;

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  const quantity = record.quantity;
  const product = record.product;
  if (typeof quantity !== 'number' || quantity <= 0) return false;
  if (typeof product !== 'object' || product === null) return false;
  const p = product as Record<string, unknown>;
  return (
    typeof p.id === 'number' &&
    typeof p.title === 'string' &&
    typeof p.price === 'number' &&
    typeof p.image === 'string'
  );
}

function isValidCart(value: unknown): value is Record<number, CartItem> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return Object.values(value).every((item) => isCartItem(item));
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      subscribeWithSelector((set) => ({
        products: initialProducts,
        cart: {},
        addItem: (product) =>
          set((state) => {
            const existing = state.cart[product.id];
            return {
              cart: {
                ...state.cart,
                [product.id]: existing
                  ? {
                      product: existing.product,
                      quantity: existing.quantity + 1,
                    }
                  : { product, quantity: 1 },
              },
            };
          }),
        removeItem: (productId) =>
          set((state) => {
            const next = { ...state.cart };
            delete next[productId];
            return { cart: next };
          }),
        setQuantity: (productId, quantity) =>
          set((state) => {
            if (quantity <= 0) {
              const next = { ...state.cart };
              delete next[productId];
              return { cart: next };
            }
            const existing = state.cart[productId];
            if (!existing) return state;
            return {
              cart: {
                ...state.cart,
                [productId]: { product: existing.product, quantity },
              },
            };
          }),
        clearCart: () => set({ cart: {} }),
      })),
      {
        name: 'minishop-cart',
        partialize: (state) => ({ cart: state.cart }),
        merge: (persistedState, currentState) => {
          const persisted = persistedState as { cart?: unknown } | undefined;
          const cart = persisted?.cart;
          if (!isValidCart(cart)) return currentState;
          return { ...currentState, cart };
        },
      },
    ),
    { name: 'MiniShopStore' },
  ),
);

export const selectCartCount = (state: AppState): number =>
  Object.values(state.cart).reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: AppState): number =>
  Object.values(state.cart).reduce((sum, item) => sum + item.product.price * item.quantity, 0);

export const selectCartItems = (state: AppState): CartItem[] => Object.values(state.cart);
