import { useShallow } from 'zustand/react/shallow';
import { selectCartItems, selectCartTotal, useAppStore } from '../store/useAppStore';
import type { CartItem } from '../types';

function CartItemRow({ item }: { item: CartItem }) {
  const setQuantity = useAppStore((s) => s.setQuantity);
  const removeItem = useAppStore((s) => s.removeItem);
  const { product, quantity } = item;

  return (
    <li data-testid={`cart-item-${product.id}`}>
      <span>{product.title}</span>
      <span>${product.price.toFixed(2)}</span>
      <div className="qty-controls">
        <button
          type="button"
          aria-label={`Decrease ${product.title}`}
          onClick={() => setQuantity(product.id, quantity - 1)}
        >
          -
        </button>
        <span data-testid={`qty-${product.id}`}>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${product.title}`}
          onClick={() => setQuantity(product.id, quantity + 1)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="btn-danger"
        aria-label={`Remove ${product.title}`}
        onClick={() => removeItem(product.id)}
      >
        DEL
      </button>
    </li>
  );
}

export function CartItemsList() {
  const items = useAppStore(useShallow(selectCartItems));
  const total = useAppStore(selectCartTotal);
  const clearCart = useAppStore((s) => s.clearCart);

  if (items.length === 0) {
    return (
      <p data-testid="cart-empty" className="empty">
        [ EMPTY ]
      </p>
    );
  }

  return (
    <div>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </ul>
      <p data-testid="cart-total" className="cart-total">
        TOTAL: ${total.toFixed(2)}
      </p>
      <button type="button" className="btn-danger" aria-label="Clear cart" onClick={clearCart}>
        CLEAR
      </button>
    </div>
  );
}
