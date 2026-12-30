import type { Product } from "../products/types";

export interface CartItem {
  product: Product;
  count: number;
}
export interface CartContextValue {
  cartItems: CartItem[];
  cartSum: number;
  totalQuantity: number;
  changeCartItemQuantity: (
    productIdToChangeQuantity: number,
    delta: number,
  ) => void;
  addCartItem: (product: Product) => void;
  deleteCartItem: (productIdToDelete: number) => void;
  clearCart: () => void;
}
export interface CartItemRowProps {
  cartItem: CartItem;
}
