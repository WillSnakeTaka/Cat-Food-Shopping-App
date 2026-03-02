import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { clearCart, removeFromCart, selectCartTotal, setQuantity } from "../features/cart/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = useSelector(selectCartTotal);

  function onRemove(productId, size) {
    dispatch(removeFromCart({ productId, size }));
  }

  function onUpdateQty(productId, size, quantity) {
    dispatch(setQuantity({ productId, size, quantity }));
  }

  return (
    <section>
      <div className="row-between page-header">
        <h2>Your Cart</h2>
        {items.length > 0 && (
          <button className="ghost-btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
        )}
      </div>

      {!items.length ? (
        <p className="status-card">Your cart is empty. Add something from the shop page.</p>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <CartItem
                key={`${item.productId}-${item.size}`}
                item={item}
                onRemove={onRemove}
                onUpdateQty={onUpdateQty}
              />
            ))}
          </div>
          <div className="card total-card">
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>
        </>
      )}
    </section>
  );
}
