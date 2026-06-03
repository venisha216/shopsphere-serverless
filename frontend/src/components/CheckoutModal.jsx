import "./CheckoutModal.css";

export default function CheckoutModal({
  address,
  items,
  total,
  onClose,
  onConfirm
}) {
  return (
    <div className="modal-overlay">

      <div className="checkout-modal">

        <h2>Confirm Delivery Address</h2>

        <div className="address-preview">

          <p><strong>{address.fullName}</strong></p>

          <p>{address.phone}</p>

          <p>{address.line1}</p>

          <p>
            {address.city}, {address.state}
          </p>

          <p>{address.pincode}</p>

        </div>

        <div className="checkout-items">

          <h3>Items</h3>

          {items.map(item => (
            <div
              key={item.id}
              className="checkout-item"
            >
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

        </div>

        <div className="checkout-total">
          Total ₹{total}
        </div>

        <div className="modal-actions">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={onConfirm}
          >
            Place Order
          </button>

        </div>

      </div>

    </div>
  );
}