import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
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

export const useAppStore = create<AppState>()(
  devtools(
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
                ? { product: existing.product, quantity: existing.quantity + 1 }
                : { product, quantity: 1 },
            },
          };
        }),
      removeItem: (productId) =>
        set((state) => {
          const { [productId]: _removed, ...rest } = state.cart;
          return { cart: rest };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            const { [productId]: _removed, ...rest } = state.cart;
            return { cart: rest };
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
    { name: 'MiniShopStore' },
  ),
);

export const selectCartCount = (state: AppState): number =>
  Object.values(state.cart).reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: AppState): number =>
  Object.values(state.cart).reduce((sum, item) => sum + item.product.price * item.quantity, 0);

export const selectCartItems = (state: AppState): CartItem[] => Object.values(state.cart);
