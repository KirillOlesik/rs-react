import { selectCartCount, selectCartTotal, useAppStore } from '../store/useAppStore';

interface CartSummaryProps {
  onOpen: () => void;
}

export function CartSummary({ onOpen }: CartSummaryProps) {
  const count = useAppStore(selectCartCount);
  const total = useAppStore(selectCartTotal);
  const itemsLabel = `${count} item${count === 1 ? '' : 's'}`;

  return (
    <button
      type="button"
      className="cart-summary"
      onClick={onOpen}
      aria-label={`Cart, ${itemsLabel}, total $${total.toFixed(2)}`}
    >
      [ CART: {count} | ${total.toFixed(2)} ]
    </button>
  );
}
