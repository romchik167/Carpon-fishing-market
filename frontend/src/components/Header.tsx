import { Link } from "react-router-dom";
import { useCart } from "../features/cart/hooks/useCart";
import { SelectLanguage } from "./ui/SelectLanguage";
import { useTranslation } from "react-i18next";

export function Header() {
  const { totalQuantity } = useCart();
  const { t } = useTranslation();
  return (
    <nav className="container-fluid navbar border rounded px-3 py-2 mb-3 flex-wrap gap-2 app-surface">
      <Link
        to="/"
        className="navbar-brand fw-bold mb-0"
        aria-label={t("nav.logoAlt")}
      >
        Carpon market
      </Link>
      <div className="d-flex align-items-center gap-3">
        <SelectLanguage />
        <Link
          to="/cart"
          className="d-flex align-items-center gap-2 fw-semibold"
        >
          <span>{t("nav.cart")}</span>
          <span className="badge rounded-pill badge-accent">
            {totalQuantity}
          </span>
        </Link>
      </div>
    </nav>
  );
}
