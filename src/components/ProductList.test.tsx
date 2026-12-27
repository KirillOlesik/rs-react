import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProductList } from './ProductList';
import { useAppStore } from '../store/useAppStore';

describe('ProductList', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
  });

  it('renders all products from the store', () => {
    render(<ProductList />);
    const products = useAppStore.getState().products;
    expect(screen.getByRole('heading', { name: /products/iu })).toBeInTheDocument();
    for (const p of products) {
      expect(screen.getByText(p.title)).toBeInTheDocument();
    }
  });

  it('clicking Add to cart adds the product to the store', async () => {
    const user = userEvent.setup();
    render(<ProductList />);
    const first = useAppStore.getState().products[0]!;
    const button = screen.getAllByRole('button', {
      name: /add to cart/iu,
    })[0]!;
    await user.click(button);
    expect(useAppStore.getState().cart[first.id]?.quantity).toBe(1);
  });
});
