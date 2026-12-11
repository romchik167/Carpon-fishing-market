import { Button } from "../../../components/ui/Button";
import { useCart } from "../../cart/hooks/useCart";
import type { ProductCardProps } from "../types";


export function ProductCard({
  product,
}: ProductCardProps) {
  const  { imageUrl, title, category, price, specs, stock } = product;
  const { addCartItem } = useCart();
  return (
    <div className="card h-100">
      <img src={imageUrl} alt={title} className="card-img-top" style={{ height: "160px", objectFit: "cover" }}/>
      <div className="card-body d-flex flex-column gap-2">
        <h6>{title}</h6>
        <span className="badge bg-primary align-self-start">{category}</span>
        <div className="d-flex justify-content-between text-muted small">
          <span>{price} грн</span>
          <span>{stock} шт</span>
        </div>
        <span>{specs}</span>
        <Button
          variant="primary"
          size="sm"
          className="mt-auto"
          onClick={() => addCartItem(product)}
        >
          Додати до кошику
        </Button>
      </div>
    </div>
  );
}
