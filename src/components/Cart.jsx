import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Add some products to see them here.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="cart-details">
              <h4>{item.title}</h4>
              <p className="price">₹ {item.price}</p>

              <div className="qty-controls">
                <button onClick={() => dispatch(decreaseQty(item.id))}>
                  −
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item.id))}>
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Remove
              </button>
            </div>

            <div className="item-total">
              ₹ {(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Total Items:</span>
          <span>
            {cart.reduce((acc, item) => acc + item.quantity, 0)}
          </span>
        </div>

        <div className="summary-row total-row">
          <span>Total Price:</span>
          <span>₹ {total.toFixed(2)}</span>
        </div>

        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
