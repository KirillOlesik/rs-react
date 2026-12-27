import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface AppState {
  products: [];
  cart: Record<number, never>;
}

export const useAppStore = create<AppState>()(
  devtools(
    () => ({
      products: [],
      cart: {},
    }),
    { name: 'MiniShopStore' },
  ),
);
