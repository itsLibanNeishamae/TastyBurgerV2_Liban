import { formatPrice } from "../App";

function Cart({
  cart,
  customerName,
  setCustomerName,
  onChangeQuantity,
  onRemove,
  onCheckout,
  checkoutMessage,
  onClearMessage,
}) {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.burger.price * item.quantity,
    0
  );

  const handleNameChange = (event) => {
    setCustomerName(event.target.value);
    onClearMessage();
  };

  return (
    <div className="shop-layout">
      <div className="cart-panel">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <span aria-hidden="true">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Add something tasty from our menu.</p>
          </div>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.burger.id}>
              <div className="cart-item-emoji" aria-hidden="true">
                {item.burger.emoji}
              </div>

              <div className="cart-item-details">
                <h3>{item.burger.name}</h3>
                <p>{formatPrice(item.burger.price)} each</p>

                <div className="quantity-control">
                  <button
                    onClick={() => onChangeQuantity(item.burger.id, -1)}
                    aria-label={`Remove one ${item.burger.name}`}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => onChangeQuantity(item.burger.id, 1)}
                    aria-label={`Add one ${item.burger.name}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-end">
                <strong>
                  {formatPrice(item.burger.price * item.quantity)}
                </strong>
                <button
                  className="remove-button"
                  onClick={() => onRemove(item.burger.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <aside className="checkout-panel">
          <h2>Order Summary</h2>

          <div className="summary-line">
            <span>Items</span>
            <span>{cartCount}</span>
          </div>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="summary-line">
            <span>Delivery</span>
            <span>₱0.00</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>

          <label className="customer-label" htmlFor="customer-name">
            Customer name
          </label>
          <input
            id="customer-name"
            className="customer-input"
            value={customerName}
            onChange={handleNameChange}
            placeholder="Enter your name"
          />

          {checkoutMessage && (
            <p className="checkout-message">{checkoutMessage}</p>
          )}

          <button className="primary-button checkout-button" onClick={onCheckout}>
            Place Order
          </button>
          <p className="demo-note">
           checkout only. No real payment is collected.
          </p>
        </aside>
      )}
    </div>
  );
}

export default Cart;