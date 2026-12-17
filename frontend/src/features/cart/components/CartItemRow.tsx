import { Button } from "../../../components/ui/Button";
import { useCart } from "../hooks/useCart";
import type { CartItemRowProps } from "../types";

export function CartItemRow({ cartItem }: CartItemRowProps) {
  const { deleteCartItem, changeCartItemQuantity } = useCart();
  const { price, stock, title } = cartItem.product;
  const count = cartItem.count;
  const cartItemSum = count * price;
  return (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 p-3 border rounded">
      <div>
        <span className="fw-semibold d-block">{title}</span>
        <div className="text-muted small d-flex gap-1">
          <span>Ціна за штуку:</span>
          <span>{price}</span>
        </div>
      </div>
      <div className="d-flex flex-wrap align-items-center gap-3">
        <div className="d-flex align-items-center gap-2">
          <Button
            size="sm"
            variant="danger"
            onClick={() =>
              changeCartItemQuantity(cartItem.product.productId, -1)
            }
          >
            -
          </Button>
          <span>Кількість:</span>
          <span className="fw-semibold">{count}</span>
          <Button
            size="sm"
            variant="success"
            onClick={() =>
              changeCartItemQuantity(cartItem.product.productId, 1)
            }
            disabled={count >= stock}
          >
            +
          </Button>
        </div>
        <div className="fw-semibold">Сума: {cartItemSum}</div>
        <Button
          size="sm"
          variant="danger"
          onClick={() => deleteCartItem(cartItem.product.productId)}
        >
          Видалити
        </Button>
      </div>
    </div>
  );
}