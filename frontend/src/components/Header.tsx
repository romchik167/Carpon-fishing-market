import { Link } from "react-router-dom";
import { useCart } from "../features/cart/hooks/useCart";
import { SelectLanguage } from "./ui/SelectLanguage";

export function Header() {
  const { totalQuantity } = useCart();
  return (
    <nav className="container navbar bg-light border rounded px-3 py-2 mb-3">
      <Link to={"/"} className="navbar-brand fw-bold mb-0"></Link>
      <SelectLanguage />
      <Link to={"/cart"} className="d-flex align-items-center gap-2 fw-semibold">
        <span>Корзина</span>
        <span className="badge text-dark rounded-pill">
          ({totalQuantity})
        </span>
      </Link>
    </nav>
  );
}