import { Link } from 'react-router';
import { useProductStore } from '../stores/productStore';
import { useCartStore } from '../stores/cartStore';

export default function ProductsPage() {
  const products = useProductStore((state) => state.products);
  const isLoading = useProductStore((state) => state.isLoading);
  const error = useProductStore((state) => state.error);

  const addItem = useCartStore((state) => state.addItem);

  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <>
      <h2>Products</h2>

      <section className="products-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.title} width={150} height={150} />
              <h3>{product.title}</h3>
            </Link>

            <p>${product.price.toFixed(2)}</p>

            <button type="button" onClick={() => addItem(product.id)}>
              Add to cart
            </button>
          </article>
        ))}
      </section>
    </>
  );
}
