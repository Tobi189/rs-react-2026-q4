import { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { CartDrawer } from '../components/CartDrawer';
import { useCartStore } from '../stores/cartStore';
import { useProductStore } from '../stores/productStore';
import { ThemeToggle } from '../components/ThemeToggle';

export function MainLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const totalQuantity = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );
  const loadProducts = useProductStore((state) => state.loadProducts);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return (
    <>
      <header inert={isCartOpen}>
        <Link to="/">
          <h1>Mini-shop</h1>
        </Link>
        <ThemeToggle />
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isCartOpen}
          onClick={() => setIsCartOpen(true)}
        >
          Cart ({totalQuantity})
        </button>
      </header>
      <main inert={isCartOpen}>
        <Outlet />
      </main>
      {isCartOpen && (
        <CartDrawer totalQuantity={totalQuantity} onClose={() => setIsCartOpen(false)} />
      )}
    </>
  );
}
