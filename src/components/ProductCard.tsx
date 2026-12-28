import type { Product } from '../types';
import { useAppStore } from '../store/useAppStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useAppStore((state) => state.addItem);
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`;

  return (
    <article className="product-card" data-testid={`product-${product.id}`}>
      <img src={imageSrc} alt={product.title} loading="lazy" />
      <h3>{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <button
        type="button"
        className="btn-primary"
        aria-label="Add to cart"
        onClick={() => addItem(product)}
      >
        + ADD
      </button>
    </article>
  );
}
