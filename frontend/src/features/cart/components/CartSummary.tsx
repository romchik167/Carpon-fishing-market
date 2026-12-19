import { useCart } from "../hooks/useCart";
import { CartItemRow } from "./CartItemRow";
import { useTranslation } from "react-i18next";

export function CartSummary() {
  const { cartItems, cartSum } = useCart();
  const { t } = useTranslation();
  if (cartItems.length === 0) {
    return (
      <h6 className="card p-3 text-muted text-center mb-0">
        {t("cart.emptyNow")}
      </h6>
    );
  }
  return (
    <div className="card p-3 d-flex flex-column gap-3">
      <h5 className="mb-0">{t("cart.title")}</h5>
      <div className="d-flex flex-column gap-2">
        {cartItems.map((cartItem) => {
          return (
            <CartItemRow
              key={cartItem.product.productId}
              cartItem={cartItem}
            />
          );
        })}
      </div>
      <div className="border-top pt-2 text-end">
        <span className="fw-bold fs-5">{t("cart.payable")} {cartSum} {t("catalog.currency")}</span>
      </div>
    </div>
  );
}