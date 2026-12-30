import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MOCK_PRODUCTS } from "../features/products/data/mockProducts";
import { Button } from "./ui/Button";

export function HeroBanner() {
  const { t } = useTranslation();
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const inStockProducts = MOCK_PRODUCTS.filter((item) => item.stock > 0);
  const minPrice =
    MOCK_PRODUCTS.length > 0
      ? Math.min(...MOCK_PRODUCTS.map((item) => item.price))
      : 0;

  const featuredProduct =
    inStockProducts.length > 0
      ? inStockProducts[featuredIndex % inStockProducts.length]
      : null;

  const featuredTitle = featuredProduct
    ? t(`catalog.products.${featuredProduct.productId}.title`, {
        defaultValue: featuredProduct.title,
      })
    : "";

  const handleScrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNextFeatured = () => {
    setFeaturedIndex((prev) => (prev + 1) % inStockProducts.length);
  };

  return (
    <section className="hero-banner rounded-3 p-4 p-md-5 mb-4">
      <div className="row g-4 align-items-center">
        <div className={featuredProduct ? "col-12 col-lg-7" : "col-12"}>
          <span className="badge badge-accent text-uppercase mb-3">
            {t("hero.eyebrow")}
          </span>
          <h1 className="display-6 fw-bold mb-3">{t("hero.title")}</h1>
          <p className="text-muted mb-4" style={{ maxWidth: "560px" }}>
            {t("hero.subtitle")}
          </p>

          <Button variant="primary" size="lg" onClick={handleScrollToCatalog}>
            {t("hero.cta")}
          </Button>

          <div className="d-flex flex-wrap gap-4 mt-4 pt-3 border-top">
            <div>
              <div className="fs-4 fw-bold">{MOCK_PRODUCTS.length}</div>
              <div className="small text-muted">{t("hero.statModels")}</div>
            </div>
            <div>
              <div className="fs-4 fw-bold text-accent">
                {minPrice} {t("catalog.currency")}
              </div>
              <div className="small text-muted">{t("hero.statFromPrice")}</div>
            </div>
          </div>
        </div>

        {featuredProduct && (
          <div className="col-12 col-lg-5">
            <div className="app-surface border rounded-3 p-3 d-flex flex-column gap-3">
              <div className="d-flex justify-content-between align-items-center gap-2">
                <span className="badge bg-primary">
                  {t("hero.featuredBadge")}
                </span>
                <span className="small text-muted">
                  {t(`categories.${featuredProduct.category}`)}
                </span>
              </div>

              <Link to={`/products/${featuredProduct.productId}`}>
                <img
                  src={featuredProduct.imageUrl}
                  alt={featuredTitle}
                  className="w-100 rounded-2"
                  style={{ height: "160px", objectFit: "cover" }}
                />
              </Link>

              <div>
                <Link
                  to={`/products/${featuredProduct.productId}`}
                  className="text-decoration-none text-reset"
                >
                  <h2 className="h5 fw-bold mb-1">{featuredTitle}</h2>
                </Link>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fs-5 fw-bold text-accent">
                    {featuredProduct.price} {t("catalog.currency")}
                  </span>
                  <span className="small text-muted">
                    {featuredProduct.stock} {t("catalog.pieces")}
                  </span>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <Link
                  to={`/products/${featuredProduct.productId}`}
                  className="btn btn-primary btn-sm flex-grow-1"
                >
                  {t("hero.viewItem")}
                </Link>
                {inStockProducts.length > 1 && (
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={handleNextFeatured}
                  >
                    {t("hero.nextFeatured")}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
