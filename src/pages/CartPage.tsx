import { CartItemsList } from '../components/CartItemsList';

export function CartPage() {
  return (
    <section aria-label="Cart page">
      <h2 className="section-title">[ CART ]</h2>
      <div className="cart-page-body">
        <CartItemsList />
      </div>
    </section>
  );
}
