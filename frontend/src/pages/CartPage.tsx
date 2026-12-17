import { Link } from "react-router-dom";
import { CartSummary } from "../features/cart/components/CartSummary";

export function CartPage() {
  return (
    <div className="d-flex flex-column gap-3">
      <CartSummary />
      <Link to={"/"} className="badge bg-secondary align-self-start px-3 py-2">
        Назад до каталогу
      </Link>
    </div>
  );
}