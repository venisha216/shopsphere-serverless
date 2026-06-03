import { useEffect, useState } from "react";
import Toast from "../components/Toast";
import CheckoutModal from "../components/CheckoutModal";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Cart() {

  const [cart, setCart] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  const [toast, setToast] =
    useState(null);

  const [showModal, setShowModal] =
    useState(false);

  const [checkoutItems, setCheckoutItems] =
    useState([]);

  const [shippingAddress,
    setShippingAddress] =
    useState(null);

  const navigate = useNavigate();

  const token =
    localStorage.getItem("token");

  useEffect(() => {

    loadCart();
    loadProducts();

  }, []);

  const loadCart = async () => {

    const res = await fetch(
      `${BASE_URL}/cart`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

    const data =
      await res.json();

    setCart(data);
  };

  const loadProducts = async () => {

    const res = await fetch(
      `${BASE_URL}/products`
    );

    const data =
      await res.json();

    setProducts(data);
  };

  const loadProfile = async () => {

    const res = await fetch(
      `${BASE_URL}/profile`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

    const data =
      await res.json();

    return data.address;
  };

  const removeItem = async (
    productId
  ) => {

    await fetch(
      `${BASE_URL}/cart/${productId}`,
      {
        method: "DELETE",

        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

    setToast({
      message: "Item removed",
      type: "error"
    });

    loadCart();
  };

  const startCheckout =
    async (items) => {

    const address =
      await loadProfile();

    if (
      !address ||
      !address.fullName ||
      !address.phone ||
      !address.line1 ||
      !address.city ||
      !address.state ||
      !address.pincode
    ) {

      setToast({
        message:
          "Please complete your address first",
        type: "error"
      });

      setTimeout(() => {
        navigate("/profile");
      }, 1500);

      return;
    }

    setShippingAddress(
      address
    );

    setCheckoutItems(
      items
    );

    setShowModal(true);
  };

  const confirmOrder =
    async () => {

    try {

      await fetch(
        `${BASE_URL}/orders`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`
          },

          body: JSON.stringify({
            items:
              checkoutItems.map(
                item => item.id
              ),

            shippingAddress
          })
        }
      );

      setShowModal(false);

      setToast({
        message:
          "Order placed successfully",
        type: "success"
      });

      loadCart();

    } catch {

      setToast({
        message:
          "Order failed",
        type: "error"
      });
    }
  };

  const cartItems =
    products.filter(
      p => cart.includes(p.id)
    );

  const checkoutTotal =
    checkoutItems.reduce(
      (sum, item) =>
        sum + item.price,
      0
    );

  return (
    <div className="container">

      <h2>Your Cart</h2>

      {cartItems.length > 0 && (

        <button
          className="order-all-btn"
          onClick={() =>
            startCheckout(
              cartItems
            )
          }
        >
          Order All
        </button>

      )}

      {cartItems.length === 0 ? (

        <div className="empty-state">

          <div className="empty-icon">
            🛒
          </div>

          <h3>
            Your Cart Is Empty
          </h3>

          <p>
            Looks like you haven't
            added anything yet.
          </p>

          <button
            className="empty-btn"
            onClick={() =>
              navigate("/")
            }
          >
            Continue Shopping
          </button>

        </div>

      ) : (

        <div className="grid">

          {cartItems.map(item => (

            <div
              className="card"
              key={item.id}
            >

              <h3>
                {item.name}
              </h3>

              <p className="price">
                ₹{item.price}
              </p>

              <div className="cart-actions">

                <button
                  className="order-btn"
                  onClick={() =>
                    startCheckout(
                      [item]
                    )
                  }
                >
                  Order
                </button>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(
                      item.id
                    )
                  }
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {showModal && (

        <CheckoutModal
          address={
            shippingAddress
          }
          items={
            checkoutItems
          }
          total={
            checkoutTotal
          }
          onClose={() =>
            setShowModal(false)
          }
          onConfirm={
            confirmOrder
          }
        />

      )}

      {toast && (

        <Toast
          {...toast}
          onClose={() =>
            setToast(null)
          }
        />

      )}

    </div>
  );
}