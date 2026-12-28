import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartSummary } from './CartSummary';
import { useAppStore } from '../store/useAppStore';
import type { Product } from '../types';

const p: Product = { id: 1, title: 'A', price: 10, image: 'a.png' };

describe('CartSummary', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('shows 0 items and $0.00 when empty', () => {
    render(<CartSummary onOpen={() => {}} />);
    expect(
      screen.getByRole('button', { name: /cart, 0 items, total \$0\.00/iu }),
    ).toBeInTheDocument();
  });

  it('shows count and total from store', () => {
    useAppStore.getState().addItem(p);
    useAppStore.getState().addItem(p);
    render(<CartSummary onOpen={() => {}} />);
    expect(screen.getByRole('button', { name: /2 items, total \$20\.00/iu })).toBeInTheDocument();
  });

  it('calls onOpen on click', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    render(<CartSummary onOpen={onOpen} />);
    await user.click(screen.getByRole('button'));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
