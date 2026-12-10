export type ProductCategory = "rods" | "reels" | "other";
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
  onAddToBasket: (productId: number) => void;
}
export interface ProductListProps {
  products: Product[];
  onAddToBasket: (productId: number) => void;
}