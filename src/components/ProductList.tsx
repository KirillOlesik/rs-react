import { useAppStore } from '../store/useAppStore';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const products = useAppStore((state) => state.products);

  return (
    <section aria-label="Products">
      <h2 className="section-title">[ PRODUCTS ]</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
