import { useCart } from "../features/cart/hooks/useCart";

export function Header() {
  const { totalQuantity } = useCart();
  return (
    <nav className="container navbar bg-light border rounded px-3 py-2 mb-3">
      <div className="navbar-brand fw-bold mb-0">Carpon market</div>
      <div className="d-flex align-items-center gap-2 fw-semibold">
        <span>Корзина</span>
        <span className="badge text-dark rounded-pill">
          ({totalQuantity})
        </span>
      </div>
    </nav>
  );
}