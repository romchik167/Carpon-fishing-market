import type { ProductListProps } from "../types";
import { ProductCard } from "./ProductCard";
export function ProductsList({ products, onAddToBasket }: ProductListProps) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-3">
      {products.length === 0 ? (
        <h2>Продуктів не знайдено</h2>
      ) : (
        products.map((product) => (
          <div className="col" key={product.productId}><ProductCard product={product} onAddToBasket={onAddToBasket} /></div>
        ))
      )}
    </div>
  );
}
