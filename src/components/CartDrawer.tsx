import { useCartStore } from '../stores/cartStore';
import { useProductStore } from '../stores/productStore';
import { CartItemRow } from './CartItemRow';
import './CartDrawer.css';

type CartDrawerProps = {
  totalQuantity: number;
  onClose: () => void;
};

export function CartDrawer({ totalQuantity, onClose }: CartDrawerProps) {
  return (
    <dialog
      open
      className="cart-drawer"
      aria-modal="true"
      aria-labelledby="cart-title"
      onKeyDownCapture={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <button
        className="cart-backdrop"
        type="button"
        tabIndex={-1}
        aria-label="Dismiss cart"
        onClick={onClose}
      />
      <div className="cart-panel">
        <div className="cart-heading">
          <h2 id="cart-title">
            Your cart <span>({totalQuantity})</span>
          </h2>
          <button type="button" autoFocus onClick={onClose}>
            Close
          </button>
        </div>
        <CartContents />
      </div>
    </dialog>
  );
}

function CartContents() {
  const items = useCartStore((state) => state.items);
  const products = useProductStore((state) => state.products);
  const removeItem = useCartStore((state) => state.removeItem);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);

  const cartItems = items.map((item) => {
    const correspondingItem = products.find((product) => product.id === item.productId);
    return { ...item, product: correspondingItem };
  });

  const totalPrice = cartItems.reduce((total, item) => {
    if (!item.product) return total;
    return total + item.quantity * item.product.price;
  }, 0);

  const hasPrices = cartItems.every((item) => item.product !== undefined);
  return (
    <>
      <div className="cart-items">
        {isLoading && items.length > 0 && <output>Loading cart…</output>}
        {error && items.length > 0 && <p role="alert">{error}</p>}
        {items.length === 0 && <p>Your cart is empty.</p>}
        {cartItems.map((item) => {
          if (!item.product) {
            if (isLoading || error) return null;
            return (
              <article key={item.productId} className="cart-missing">
                <p>Product #{item.productId} is unavailable.</p>
                <button type="button" onClick={() => removeItem(item.productId)}>
                  Remove
                </button>
              </article>
            );
          }
          return (
            <CartItemRow key={item.productId} product={item.product} quantity={item.quantity} />
          );
        })}
      </div>
      <CartFooter
        total={hasPrices ? '$' + totalPrice.toFixed(2) : '—'}
        empty={items.length === 0}
      />
    </>
  );
}

function CartFooter({ total, empty }: { total: string; empty: boolean }) {
  const clearCart = useCartStore((state) => state.clearCart);
  return (
    <div className="cart-footer">
      <p aria-live="polite">
        Total <strong>{total}</strong>
      </p>
      {!empty && (
        <button type="button" onClick={clearCart}>
          Clear cart
        </button>
      )}
    </div>
  );
}
