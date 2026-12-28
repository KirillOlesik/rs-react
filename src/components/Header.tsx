import { Link } from 'react-router-dom';
import { CartSummary } from './CartSummary';

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps) {
  return (
    <header className="app-header">
      <Link to="/">Mini-shop</Link>
      <nav>
        <Link to="/cart">Cart page</Link>
      </nav>
      <CartSummary onOpen={onOpenCart} />
    </header>
  );
}
