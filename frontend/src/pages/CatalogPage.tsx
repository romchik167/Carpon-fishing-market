import { useState } from "react";
import { ProductSearch } from "../features/products/components/ProductSearch";
import { ProductsList } from "../features/products/components/ProductsList";
import { MOCK_PRODUCTS } from "../features/products/data/mockProducts";
import type {
  ProductsCategoryFilter,
  ProductsCategoryOptions,
} from "../features/products/types";
import { Button } from "../components/ui/Button";
const PRODUCTS_CATEGORY_OPTIONS: ProductsCategoryOptions[] = [
  {
    value: "all",
    label: "Усі",
  },
  {
    value: "rods",
    label: "Вудилища",
  },
  {
    value: "reels",
    label: "Котушки",
  },
  {
    value: "other",
    label: "Інше",
  },
];
export function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ProductsCategoryFilter>("all");
  const cleanText = searchQuery.trim().toLowerCase();
  const visibleProducts = MOCK_PRODUCTS.filter((product) => {
    const byTitle = product.title.toLowerCase().includes(cleanText);
    const byCategory = product.category.toLowerCase().includes(cleanText);
    const bySpecs = product.specs.toLowerCase().includes(cleanText);

    const matchesCategory =
      selectedCategory === "all" || selectedCategory === product.category;

    const matchesSearch = byTitle || byCategory || bySpecs;
    return matchesSearch && matchesCategory;
  });
  return (
    <div className="mt-5 d-flex flex-column gap-2">
      <ProductSearch onSearch={setSearchQuery} />
      <div className="d-flex justify-content-end gap-2 flex-wrap">
        {PRODUCTS_CATEGORY_OPTIONS.map((productCategoriesItem) => {
          return (
            <Button
              size="lg"
              key={productCategoriesItem.value}
              variant={
                selectedCategory === productCategoriesItem.value
                  ? "primary"
                  : "outline-secondary"
              }
              onClick={() => setSelectedCategory(productCategoriesItem.value)}
            >
              {productCategoriesItem.label}
            </Button>
          );
        })}
      </div>
      {visibleProducts.length === 0 ? (
        <h5>Продуктів не знайдено</h5>
      ) : (
        <ProductsList products={visibleProducts} />
      )}
    </div>
  );
}
