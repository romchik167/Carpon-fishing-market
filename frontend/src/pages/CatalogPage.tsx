import { useState } from "react";
import { ProductSearch } from "../features/products/components/ProductSearch";
import { ProductsList } from "../features/products/components/ProductsList";
import { MOCK_PRODUCTS } from "../features/products/data/mockProducts";

export function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const cleanText = searchQuery.trim().toLowerCase();
  const visibleProducts = MOCK_PRODUCTS.filter((product) => {
    const byTitle = product.title.toLowerCase().includes(cleanText);
    const byCategory = product.category.toLowerCase().includes(cleanText);
    const bySpecs = product.specs.toLowerCase().includes(cleanText);
    return byTitle || byCategory || bySpecs;
  });
  return (
    <div className="mt-5 d-flex flex-column gap-2">
      <ProductSearch onSearch={setSearchQuery} />
      <ProductsList products={visibleProducts} />
    </div>
  );
}
