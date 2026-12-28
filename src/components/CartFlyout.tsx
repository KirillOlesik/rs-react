import { useEffect, useRef } from 'react';
import { CartItemsList } from './CartItemsList';

interface CartFlyoutProps {
  open: boolean;
  onClose: () => void;
}

export function CartFlyout({ open, onClose }: CartFlyoutProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.show !== 'function') return;
    if (open) {
      if (!dialog.hasAttribute('open')) dialog.show();
    } else if (dialog.hasAttribute('open')) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Cart flyout"
      className="cart-flyout"
      data-testid="cart-flyout"
    >
      <div className="cart-flyout-header">
        <h2>Your cart</h2>
        <button type="button" onClick={onClose} aria-label="Close cart">
          ×
        </button>
      </div>
      <CartItemsList />
    </dialog>
  );
}
