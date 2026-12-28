import { Link } from 'react-router-dom';
import { CartSummary } from './CartSummary';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps) {
  return (
    <header className="app-header">
      <Link to="/" className="logo">
        &gt; MINI-SHOP
      </Link>
      <nav>
        <Link to="/cart">CART PAGE</Link>
      </nav>
      <ThemeToggle />
      <CartSummary onOpen={onOpenCart} />
    </header>
  );
}
