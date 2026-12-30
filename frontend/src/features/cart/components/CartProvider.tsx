import { createContext, type ReactNode } from "react";
import type { CartContextValue, CartItem } from "../types";
import type { Product } from "../../products/types";
import { useLocalStorage } from "../../../hooks/useLocalStorage";

export const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = "carpon_cart_items";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>(
    CART_STORAGE_KEY,
    [],
  );

  const addCartItem = (product: Product) => {
    if (product.stock <= 0) return;

    setCartItems((prev) => {
      const existingItem = prev.find(
        (cartItem) => cartItem.product.productId === product.productId,
      );

      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.product.productId === product.productId
            ? {
                ...cartItem,
                count: Math.min(product.stock, cartItem.count + 1),
              }
            : cartItem,
        );
      }
      return [...prev, { product, count: 1 }];
    });
  };
  const deleteCartItem = (productIdToDelete: number) => {
    setCartItems((prev) => {
      return prev.filter(
        (cartItem) => cartItem.product.productId !== productIdToDelete,
      );
    });
  };
  const changeCartItemQuantity = (
    productIdToChangeQuantity: number,
    delta: number,
  ) => {
    setCartItems((prev) => {
      return prev
        .map((cartItem) => {
          return cartItem.product.productId === productIdToChangeQuantity
            ? {
                ...cartItem,
                count: Math.min(cartItem.product.stock, cartItem.count + delta),
              }
            : cartItem;
        })
        .filter((cartItem) => cartItem.count > 0);
    });
  };

  const totalQuantity = cartItems.reduce(
    (acc, cartItem) => acc + cartItem.count,
    0,
  );
  const cartSum = cartItems.reduce(
    (acc, cartItem) => acc + cartItem.product.price * cartItem.count,
    0,
  );
  const clearCart = () => setCartItems([]);
  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartSum,
        totalQuantity,
        changeCartItemQuantity,
        addCartItem,
        deleteCartItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
