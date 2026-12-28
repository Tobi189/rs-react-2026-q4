import { memo } from 'react';
import { useCartStore } from '../stores/cartStore';
import type { Product } from '../types/product';
type CartItemRowProps = { product: Product; quantity: number };
export const CartItemRow = memo(function CartItemRow({ product, quantity }: CartItemRowProps) {
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  return (
    <article className="cart-item">
      <img src={product.image} alt={product.title} />
      <div className="cart-details">
        <h3>{product.title}</h3>
        <p>${product.price.toFixed(2)} each</p>
        <div className="cart-controls">
          <div className="cart-quantity">
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.title}`}
              onClick={() => decreaseQuantity(product.id)}
              disabled={quantity === 1}
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.title}`}
              onClick={() => increaseQuantity(product.id)}
            >
              +
            </button>
          </div>
          <strong>${(product.price * quantity).toFixed(2)}</strong>
        </div>
        <button
          className="cart-remove"
          type="button"
          aria-label={`Remove ${product.title}`}
          onClick={() => removeItem(product.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
});
