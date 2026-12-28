import { useParams, Link } from 'react-router';
import { useProductStore } from '../stores/productStore';
import { useCartStore } from '../stores/cartStore';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = useProductStore((state) =>
    state.products.find((entry) => entry.id === Number(id)),
  );
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);
  const addItem = useCartStore((state) => state.addItem);

  if (isLoading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!product) {
    return (
      <>
        <p>Product not found!</p>
        <Link to="/">Back to products</Link>
      </>
    );
  }
  return (
    <article className="product-details">
      <Link to="/">Back to products</Link>

      <img src={product.image} alt={product.title} />

      <div className="product-info">
        <p>{product.category}</p>
        <h2>{product.title}</h2>
        <p>${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <p>
          Rating: {product.rating.rate}/5 ({product.rating.count} reviews)
        </p>

        <button type="button" onClick={() => addItem(product.id)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}
