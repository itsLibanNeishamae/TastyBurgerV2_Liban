import { formatPrice } from "../App";
import "./Receipt.css";

function Receipt({ order, onFinishOrder }) {
  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="receipt" id="receipt">
      <div className="receipt-heading">
        <span className="receipt-logo">🍔</span>
        <h2>Tasty Burger</h2>
        <p className="receipt-thank-you">Thank you for your order!</p>
      </div>

      <div className="receipt-meta">
        <p>
          <span>Receipt No.:</span>
          <strong>{order.orderNumber}</strong>
        </p>
        <p>
          <span>Customer:</span>
          <strong>{order.customerName}</strong>
        </p>
        <p>
          <span>Date:</span>
          <strong>{order.date}</strong>
        </p>
      </div>

      <div className="receipt-items">
        <div className="receipt-items-header">
          <span>ITEM</span>
          <span>AMOUNT</span>
        </div>

        {order.items.map((item) => (
          <div className="receipt-item" key={item.burger.id}>
            <span className="receipt-item-name">
              {item.burger.name} × {item.quantity}
            </span>
            <strong className="receipt-item-price">
              {formatPrice(item.burger.price * item.quantity)}
            </strong>
          </div>
        ))}
      </div>

      <div className="receipt-total">
        <span>TOTAL</span>
        <strong>{formatPrice(order.total)}</strong>
      </div>
      
      <div className="receipt-actions no-print">
        <button className="primary-button" onClick={printReceipt}>
          Print Receipt
        </button>
        <button className="secondary-button" onClick={onFinishOrder}>
          Back to Menu
        </button>
      </div>
    </div>
  );
}

export default Receipt;