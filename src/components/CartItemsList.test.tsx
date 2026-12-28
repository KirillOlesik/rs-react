import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { CartItemsList } from './CartItemsList';
import { useAppStore } from '../store/useAppStore';
import type { Product } from '../types';

const p: Product = { id: 1, title: 'Widget', price: 12.5, image: 'w.png' };

describe('CartItemsList', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('shows empty message when cart is empty', () => {
    render(<CartItemsList />);
    expect(screen.getByTestId('cart-empty')).toBeInTheDocument();
  });

  it('renders items with quantity and total', () => {
    useAppStore.getState().addItem(p);
    useAppStore.getState().addItem(p);
    render(<CartItemsList />);
    expect(screen.getByText('Widget')).toBeInTheDocument();
    expect(screen.getByTestId('qty-1')).toHaveTextContent('2');
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$25.00');
  });

  it('increase/decrease buttons update quantity', async () => {
    const user = userEvent.setup();
    useAppStore.getState().addItem(p);
    render(<CartItemsList />);
    await user.click(screen.getByRole('button', { name: /increase widget/iu }));
    expect(useAppStore.getState().cart[1]?.quantity).toBe(2);
    await user.click(screen.getByRole('button', { name: /decrease widget/iu }));
    expect(useAppStore.getState().cart[1]?.quantity).toBe(1);
  });

  it('remove button removes item', async () => {
    const user = userEvent.setup();
    useAppStore.getState().addItem(p);
    render(<CartItemsList />);
    await user.click(screen.getByRole('button', { name: /remove widget/iu }));
    expect(useAppStore.getState().cart[1]).toBeUndefined();
  });

  it('clear cart empties cart', async () => {
    const user = userEvent.setup();
    useAppStore.getState().addItem(p);
    render(<CartItemsList />);
    await user.click(screen.getByRole('button', { name: /clear cart/iu }));
    expect(useAppStore.getState().cart).toEqual({});
  });
});
