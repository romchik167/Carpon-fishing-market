import { useState } from "react";
import { ProductSearch } from "../features/products/components/ProductSearch";
import { ProductsList } from "../features/products/components/ProductsList";
import { MOCK_PRODUCTS } from "../features/products/data/mockProducts";
import type {
  ProductsCategoryFilter,
  ProductsSortOption,
} from "../features/products/types";
import { Button } from "../components/ui/Button";
import { useTranslation } from "react-i18next";
import { HeroBanner } from "../components/HeroBanner";
const PRODUCTS_SORT_OPTIONS: ProductsSortOption[] = [
  "default",
  "nameAsc",
  "nameDesc",
  "priceAsc",
  "priceDesc",
];
const PRODUCTS_CATEGORY_OPTIONS: { value: ProductsCategoryFilter }[] = [
  {
    value: "all",
  },
  {
    value: "rods",
  },
  {
    value: "reels",
  },
  {
    value: "other",
  },
];
export function CatalogPage() {
  const { t, i18n } = useTranslation();

  const [sortBy, setSortBy] = useState<ProductsSortOption>("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ProductsCategoryFilter>("all");

  const cleanText = searchQuery.trim().toLowerCase();

  const visibleProducts = MOCK_PRODUCTS.filter((product) => {
    const byTitle = t(`catalog.products.${product.productId}.title`, {
      defaultValue: product.title,
    })
      .toLowerCase()
      .includes(cleanText);
    const byCategory = t(`categories.${product.category}`, {
      defaultValue: product.category,
    })
      .toLowerCase()
      .includes(cleanText);
    const bySpecs = t(`catalog.products.${product.productId}.specs`, {
      defaultValue: product.specs,
    })
      .toLowerCase()
      .includes(cleanText);

    const matchesCategory =
      selectedCategory === "all" || selectedCategory === product.category;

    const matchesSearch = byTitle || byCategory || bySpecs;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case "priceAsc":
        return a.price - b.price;
      case "priceDesc":
        return b.price - a.price;
      case "nameAsc":
        return t(`catalog.products.${a.productId}.title`, {
          defaultValue: a.title,
        }).localeCompare(
          t(`catalog.products.${b.productId}.title`, { defaultValue: b.title }),
          i18n.resolvedLanguage,
        );
      case "nameDesc":
        return t(`catalog.products.${b.productId}.title`, {
          defaultValue: b.title,
        }).localeCompare(
          t(`catalog.products.${a.productId}.title`, { defaultValue: a.title }),
          i18n.resolvedLanguage,
        );
      default:
        return 0;
    }
  });
  return (
    <div>
      <HeroBanner />
      <div className="mt-2 d-flex flex-column gap-2" id="catalog">
        <ProductSearch onSearch={setSearchQuery} />
        <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
          <div className="d-flex gap-2 flex-wrap">
            {PRODUCTS_CATEGORY_OPTIONS.map((productCategoriesItem) => {
              return (
                <Button
                  size="sm"
                  key={productCategoriesItem.value}
                  variant={
                    selectedCategory === productCategoriesItem.value
                      ? "primary"
                      : "outline-secondary"
                  }
                  onClick={() =>
                    setSelectedCategory(productCategoriesItem.value)
                  }
                >
                  {t(`categories.${productCategoriesItem.value}`)}
                </Button>
              );
            })}
          </div>
          <select
            className="form-select w-auto"
            aria-label={t("sort.label")}
            onChange={(e) => setSortBy(e.target.value as ProductsSortOption)}
            value={sortBy}
          >
            {PRODUCTS_SORT_OPTIONS.map((option) => {
              return (
                <option key={option} value={option}>
                  {t(`sort.${option}`)}
                </option>
              );
            })}
          </select>
        </div>
        {visibleProducts.length === 0 ? (
          <h5>{t("catalog.empty")}</h5>
        ) : (
          <ProductsList products={visibleProducts} />
        )}
      </div>
    </div>
  );
}
