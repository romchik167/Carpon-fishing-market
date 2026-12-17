import { useCart } from "../hooks/useCart";
import { CartItemRow } from "./CartItemRow";

export function CartSummary() {
  const { cartItems, cartSum } = useCart();
  if (cartItems.length === 0) {
    return (
      <h6 className="card p-3 text-muted text-center mb-0">
        Наразі кошик порожній
      </h6>
    );
  }
  return (
    <div className="card p-3 d-flex flex-column gap-3">
      <h5 className="mb-0">Кошик</h5>
      <div className="d-flex flex-column gap-2">
        {cartItems.map((cartItem) => {
          return (
            <CartItemRow
              key={cartItem.product.productId}
              cartItem={cartItem}
            />
          );
        })}
      </div>
      <div className="border-top pt-2 text-end">
        <span className="fw-bold fs-5">До сплати {cartSum} грн</span>
      </div>
    </div>
  );
}