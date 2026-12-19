import type { ProductListProps } from "../types";
import { ProductCard } from "./ProductCard";
import { useTranslation } from "react-i18next";
export function ProductsList({ products}: ProductListProps) {
  const { t } = useTranslation();
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-3">
      {products.length === 0 ? (
        <h2>{t("catalog.empty")}</h2>
      ) : (
        products.map((product) => (
          <div className="col" key={product.productId}><ProductCard product={product} /></div>
        ))
      )}
    </div>
  );
}
