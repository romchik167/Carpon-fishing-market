import type { Product } from "../products/types";

export interface CartItem {
  product: Product;
  count: number;
}
export interface CartContextValue {
  cartItems: CartItem[];
  cartSum: number;
  cartItemQuantity: number;
  changeCartItemQuantity: (productId: number, delta: number) => void;
  addCartItem: (product: Product) => void;
  deleteCartItem: (productId: number) => void;
}
