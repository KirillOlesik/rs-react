import { selectCartCount, selectCartTotal, useAppStore } from '../store/useAppStore';

interface CartSummaryProps {
  onOpen: () => void;
}

export function CartSummary({ onOpen }: CartSummaryProps) {
  const count = useAppStore(selectCartCount);
  const total = useAppStore(selectCartTotal);

  return (
    <button
      type="button"
      className="cart-summary"
      onClick={onOpen}
      aria-label={`Cart, ${count} items, total $${total.toFixed(2)}`}
    >
      Cart: {count} item{count === 1 ? '' : 's'} — ${total.toFixed(2)}
    </button>
  );
}
