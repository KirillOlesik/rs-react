import { useEffect } from 'react';
import { CartItemsList } from './CartItemsList';

interface CartFlyoutProps {
  open: boolean;
  onClose: () => void;
}

export function CartFlyout({ open, onClose }: CartFlyoutProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <dialog open={open} aria-label="Cart flyout" className="cart-flyout" data-testid="cart-flyout">
      {open && (
        <>
          <div className="cart-flyout-header">
            <h2>[ CART ]</h2>
            <button type="button" onClick={onClose} aria-label="Close cart">
              x
            </button>
          </div>
          <CartItemsList />
        </>
      )}
    </dialog>
  );
}
