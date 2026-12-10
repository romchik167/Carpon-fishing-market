import { createContext, useState, type ReactNode } from "react";
import type { CartContextValue, CartItem } from "../types";
import type { Product } from "../../products/types";
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addCartItem = (product: Product) => {
    setCartItems((prev) => [...prev, { product, count: 1 }]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartSum: 0,
        cartItemQuantity: 0,
        changeCartItemQuantity: () => {},
        addCartItem,
        deleteCartItem: () => {},
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
