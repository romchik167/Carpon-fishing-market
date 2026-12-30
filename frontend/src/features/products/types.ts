export type ProductCategory = "rods" | "reels" | "other";
export type ProductsCategoryFilter = ProductCategory | "all";
export interface ProductsCategoryOptions {
  value: ProductsCategoryFilter;
  label: string;
}
export type ProductsSortOption =  "default" | "nameAsc" | "nameDesc" | "priceAsc" | "priceDesc";

export interface Product {
  productId: number;
  title: string;
  imageUrl: string;
  category: ProductCategory;
  price: number;
  stock: number; // залишок на складі
  specs: string; //короткі характеристики
}
export interface ProductSearchProps {
  onSearch: (query: string) => void;
}
export interface ProductCardProps {
  product: Product;
}
export interface ProductListProps {
  products: Product[];
}
