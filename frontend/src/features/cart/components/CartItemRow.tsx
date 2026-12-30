import { Link } from "react-router-dom";
import { Button } from "../../../components/ui/Button";
import { useCart } from "../hooks/useCart";
import type { CartItemRowProps } from "../types";
import { useTranslation } from "react-i18next";

export function CartItemRow({ cartItem }: CartItemRowProps) {
  const { deleteCartItem, changeCartItemQuantity } = useCart();
  const { t } = useTranslation();
  const { price, stock, title, productId } = cartItem.product;
  const localizedTitle = t(
    `catalog.products.${productId}.title`,
    { defaultValue: title },
  );
  const count = cartItem.count;
  const cartItemSum = count * price;
  const productUrl = `/products/${productId}`;
  return (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 p-3 border rounded">
      <div>
        <Link className="text-decoration-none text-reset" to={productUrl}>
          <h6 className="mb-0">{localizedTitle}</h6>
        </Link>
        <div className="text-muted small d-flex gap-1">
          <span>{t("cart.pricePerItem")}:</span>
          <span>{price}</span>
          <span>{t("catalog.currency")}</span>
        </div>
      </div>
      <div className="d-flex flex-wrap align-items-center gap-3">
        <div className="d-flex align-items-center gap-2">
          <Button
            size="sm"
            variant="danger"
            onClick={() =>
              changeCartItemQuantity(productId, -1)
            }
          >
            -
          </Button>
          <span>{t("cart.quantity")}:</span>
          <span className="fw-semibold">{count}</span>
          <Button
            size="sm"
            variant="success"
            onClick={() =>
              changeCartItemQuantity(productId, 1)
            }
            disabled={count >= stock}
          >
            +
          </Button>
        </div>
        <div className="fw-semibold">
          {t("cart.sum")}: {cartItemSum} {t("catalog.currency")}
        </div>
        <Button
          size="sm"
          variant="danger"
          onClick={() => deleteCartItem(productId)}
        >
          {t("cart.remove")}
        </Button>
      </div>
    </div>
  );
}
