/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeProvider';
import { Header } from './components/Header';
import { CartFlyout } from './components/CartFlyout';
import { ProductList } from './components/ProductList';
import { CartPage } from './pages/CartPage';

export function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <ThemeProvider>
      <HashRouter>
        <Header onOpenCart={() => setCartOpen(true)} />
        <CartFlyout open={cartOpen} onClose={() => setCartOpen(false)} />
        <main>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </HashRouter>
    </ThemeProvider>
  );
}
