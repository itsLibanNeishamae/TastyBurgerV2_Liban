
import { useState } from "react";
import Cart from "./Cart";
import Receipt from "./Receipt";
import "./Shop.css";

function Shop({
  cart,
  customerName,
  setCustomerName,
  onChangeQuantity,
  onRemove,
  onCheckout,
  order,
  onFinishOrder,
}) {
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const handleCheckout = () => {
    const result = onCheckout();

    if (result?.error) {
      setCheckoutMessage(result.error);
    } else {
      setCheckoutMessage("");
    }
  };

  return (
    <section className="content-section shop-page">
      <div className="section-heading">
        <p className="eyebrow">YOUR ORDER</p>
        <h1>{order ? "Order Receipt" : "Your Shopping Cart"}</h1>
        <p className="section-intro">
          {order
            ? "Your demo order has been placed. You can print your receipt below."
            : "Review your burgers and checkout when you’re ready."}
        </p>
      </div>

      {order ? (
        <Receipt order={order} onFinishOrder={onFinishOrder} />
      ) : (
        <Cart
          cart={cart}
          customerName={customerName}
          setCustomerName={setCustomerName}
          onChangeQuantity={onChangeQuantity}
          onRemove={onRemove}
          onCheckout={handleCheckout}
          checkoutMessage={checkoutMessage}
          onClearMessage={() => setCheckoutMessage("")}
        />
      )}
    </section>
  );
}

export default Shop;
