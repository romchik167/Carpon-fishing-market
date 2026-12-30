import { Link, useParams } from "react-router-dom";
import { useCart } from "../features/cart/hooks/useCart";
import { MOCK_PRODUCTS } from "../features/products/data/mockProducts";
import { useTranslation } from "react-i18next";
import { Button } from "../components/ui/Button";

export function ProductDetailsPage() {
  const { addCartItem } = useCart();
  const { t } = useTranslation();
  const { id } = useParams();
  const numericId = Number(id);
  const product = MOCK_PRODUCTS.find((item) => item.productId === numericId);

  if (!product)
    return (
      <div>
        <h3>{t("productDetails.notFound")}</h3>
        <Link to="/" className="btn btn-outline-primary btn-sm">
          {t("productDetails.backToCatalog")}
        </Link>
      </div>
    );

  const { productId, imageUrl, title, category, price, specs, stock } = product;
  const localizedTitle = t(`catalog.products.${productId}.title`, {
    defaultValue: title,
  });
  const localizedSpecs = t(`catalog.products.${productId}.specs`, {
    defaultValue: specs,
  });
  return (
    <div className="row g-4">
      <div className="col-12 col-md-5">
        <img
          src={imageUrl}
          alt={localizedTitle}
          className="img-fluid rounded"
        />
      </div>
      <div className="d-flex flex-column gap-2 col-12 col-md-7">
        <h2>{localizedTitle}</h2>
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
        <Link to="/" className="btn btn-outline-primary btn-sm">
          {t("cart.backToCatalog")}
        </Link>
      </div>
    </div>
  );
}
