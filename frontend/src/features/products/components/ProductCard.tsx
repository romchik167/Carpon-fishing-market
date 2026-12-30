import { Link } from "react-router-dom";
import { Button } from "../../../components/ui/Button";
import { useCart } from "../../cart/hooks/useCart";
import type { ProductCardProps } from "../types";
import { useTranslation } from "react-i18next";

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();
  const { productId, imageUrl, title, category, price, specs, stock } = product;
  const { addCartItem } = useCart();
  const localizedTitle = t(`catalog.products.${productId}.title`, {
    defaultValue: title,
  });
  const localizedSpecs = t(`catalog.products.${productId}.specs`, {
    defaultValue: specs,
  });
  const productUrl = `/products/${productId}`;
  return (
    <div className="card h-100">
      <Link to={productUrl}>
        <img
          src={imageUrl}
          alt={localizedTitle}
          className="card-img-top"
          style={{ height: "160px", objectFit: "cover" }}
        />
      </Link>
      <div className="card-body d-flex flex-column gap-2">
        <Link className="text-decoration-none text-reset" to={productUrl}>
          <h6>{localizedTitle}</h6>
        </Link>
        <span className="badge bg-primary align-self-start">
          {t(`categories.${category}`)}
        </span>
        <div className="d-flex justify-content-between text-muted small">
          <span className="text-accent fw-semibold">
            {price} {t("catalog.currency")}
          </span>
          <span>
            {stock} {t("catalog.pieces")}
          </span>
        </div>
        <span>{localizedSpecs}</span>
        <Button
          variant="primary"
          size="sm"
          className="mt-auto"
          onClick={() => addCartItem(product)}
          disabled={stock <= 0}
        >
          {stock > 0 ? t("catalog.addToCart") : t("productDetails.outOfStock")}
        </Button>
      </div>
    </div>
  );
}
