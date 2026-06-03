import { useEffect, useState } from "react";
import Toast from "../components/Toast";
import "./Orders.css";
import { useNavigate } from "react-router-dom";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [toast, setToast] = useState(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
    loadProducts();
  }, []);

  const loadOrders = async () => {
    const res = await fetch(`${BASE_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setOrders(data);
  };

  const loadProducts = async () => {
    const res = await fetch(`${BASE_URL}/products`);
    const data = await res.json();
    setProducts(data);
  };

  const cancelOrder = async (orderId) => {
    await fetch(`${BASE_URL}/orders/${orderId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    setToast({
      message: "Order cancelled",
      type: "error"
    });

    loadOrders();
  };

  const getProductName = (id) => {
    return products.find((p) => p.id === id)?.name || id;
  };

  return (
    <div className="container">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            📦
          </div>
          <h3>No Orders Yet</h3>
          <p>Start shopping and place your first order.</p>
          <button className="empty-btn" 
          onClick={() =>
            navigate("/")
          }>Browse Products
          </button>
        </div>
        )  : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div
              className="order-card"
              key={order.orderId}
            >
              <div className="order-items">
                {order.items.map((item, i) => (
                  <p
                    key={i}
                    className="order-item"
                  >
                    {getProductName(item)}
                  </p>
                ))}
              </div>

              <span className="order-status">
                Processing
              </span>

              <div className="order-footer">
                <p className="order-total">
                  ₹{order.totalAmount}
                </p>

                <button
                  className="cancel-btn"
                  onClick={() =>
                    cancelOrder(order.orderId)
                  }
                >
                  Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {toast && (
        <Toast
          {...toast}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}