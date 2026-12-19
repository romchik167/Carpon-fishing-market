import { Link } from "react-router-dom";
import { CartSummary } from "../features/cart/components/CartSummary";
import { useTranslation } from "react-i18next";

export function CartPage() {
  const { t } = useTranslation();
  return (
    <div className="d-flex flex-column gap-3">
      <CartSummary />
      <Link to="/" className="badge bg-secondary align-self-start px-3 py-2">
        {t("cart.backToCatalog")}
      </Link>
    </div>
  );
}