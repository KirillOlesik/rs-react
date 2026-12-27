import type { Product } from '../types';
import { useAppStore } from '../store/useAppStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useAppStore((state) => state.addItem);
  return (
    <article className="product-card" data-testid={`product-${product.id}`}>
      <img src={product.image} alt={product.title} width={160} height={160} />
      <h3>{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => addItem(product)}>
        Add to cart
      </button>
    </article>
  );
}
