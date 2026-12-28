import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { useAppStore } from './store/useAppStore';

describe('App navigation', () => {
  beforeEach(() => {
    useAppStore.setState({ cart: {} });
    window.location.hash = '';
  });

  it('shows products on "/" and navigates to cart page', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('heading', { name: /products/iu })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /cart page/iu }));
    expect(screen.getByRole('heading', { name: /^cart$/iu })).toBeInTheDocument();
  });

  it('cart summary persists across navigation', async () => {
    const user = userEvent.setup();
    render(<App />);
    const addButtons = screen.getAllByRole('button', { name: /add to cart/iu });
    await user.click(addButtons[0]!);
    expect(screen.getByRole('button', { name: /1 item/iu })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /cart page/iu }));
    expect(screen.getByRole('button', { name: /1 item/iu })).toBeInTheDocument();
  });
  it('opens and closes cart flyout from CartSummary', async () => {
    const user = userEvent.setup();
    render(<App />);
    const dialog = screen.getByTestId('cart-flyout');

    expect(dialog.hasAttribute('open')).toBe(false);

    await user.click(screen.getByRole('button', { name: /cart, 0 items/iu }));
    expect(dialog.hasAttribute('open')).toBe(true);

    await user.click(screen.getByRole('button', { name: /close cart/iu }));
    expect(dialog.hasAttribute('open')).toBe(false);
  });
});
