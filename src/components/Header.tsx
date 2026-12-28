import { Link } from 'react-router-dom';
import { CartSummary } from './CartSummary';
import { ThemeToggle } from './ThemeToggle';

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
      <ThemeToggle />
      <CartSummary onOpen={onOpenCart} />
    </header>
  );
}
