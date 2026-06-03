import { useEffect, useState } from "react";
import "./Profile.css";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Profile() {

  const [user, setUser] = useState(null);

  const [orderCount, setOrderCount] =
    useState(0);

  const [cartCount, setCartCount] =
    useState(0);

  const [message, setMessage] =
    useState("");

  const [address, setAddress] =
    useState({
      fullName: "",
      phone: "",
      line1: "",
      city: "",
      state: "",
      pincode: ""
    });

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (!token) return;

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    setUser(payload);

    loadStats(token);
    loadProfile(token);

  }, []);

  const loadStats = async (token) => {

    try {

      const orderRes = await fetch(
        `${BASE_URL}/orders`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const orders =
        await orderRes.json();

      setOrderCount(
        Array.isArray(orders)
          ? orders.length
          : 0
      );

      const cartRes = await fetch(
        `${BASE_URL}/cart`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const cart =
        await cartRes.json();

      setCartCount(
        Array.isArray(cart)
          ? cart.length
          : 0
      );

    } catch (error) {

      console.log(error);

    }
  };

  const loadProfile = async (
    token
  ) => {

    try {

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

      if (data.address) {

        setAddress({
          fullName:
            data.address.fullName || "",
          phone:
            data.address.phone || "",
          line1:
            data.address.line1 || "",
          city:
            data.address.city || "",
          state:
            data.address.state || "",
          pincode:
            data.address.pincode || ""
        });
      }

    } catch (error) {

      console.log(error);

    }
  };

  const saveAddress = async () => {

    const token =
      localStorage.getItem("token");

    try {

      const res = await fetch(
        `${BASE_URL}/profile`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${token}`
          },

          body: JSON.stringify({
            address
          })
        }
      );

      if (!res.ok) {
        throw new Error();
      }

      setMessage(
        "Address saved successfully."
      );

      setTimeout(() => {
        setMessage("");
      }, 3000);

    } catch {

      setMessage(
        "Unable to save address."
      );
    }
  };

  if (!user) {

    return (
      <div className="container">
        <p>Please login first.</p>
      </div>
    );
  }

  const joinedDate =
    new Date(user.iat * 1000)
      .toLocaleDateString(
        "en-US",
        {
          month: "long",
          year: "numeric"
        }
      );

  return (
    <div className="profile-page">

      <div className="profile-card">

        <div className="profile-header">

          <div className="profile-avatar">
            {user.username[0].toUpperCase()}
          </div>

          <h2>{user.username}</h2>

          <p className="profile-email">
            {user.email}
          </p>

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <span>Orders</span>
            <strong>{orderCount}</strong>
          </div>

          <div className="stat-card">
            <span>Cart Items</span>
            <strong>{cartCount}</strong>
          </div>

        </div>

        <div className="profile-info">

          <div>
            <span>Username</span>
            <strong>{user.username}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div>
            <span>Member Since</span>
            <strong>{joinedDate}</strong>
          </div>

        </div>

        <div className="address-section">

          <h3>
            Delivery Address
          </h3>

          <input
            type="text"
            placeholder="Full Name"
            value={address.fullName}
            onChange={(e) =>
              setAddress({
                ...address,
                fullName:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={address.phone}
            onChange={(e) =>
              setAddress({
                ...address,
                phone:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Address Line"
            value={address.line1}
            onChange={(e) =>
              setAddress({
                ...address,
                line1:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="City"
            value={address.city}
            onChange={(e) =>
              setAddress({
                ...address,
                city:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="State"
            value={address.state}
            onChange={(e) =>
              setAddress({
                ...address,
                state:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Pincode"
            value={address.pincode}
            onChange={(e) =>
              setAddress({
                ...address,
                pincode:
                  e.target.value
              })
            }
          />

          <button
            className="save-address-btn"
            onClick={saveAddress}
          >
            Save Address
          </button>

          {message && (
            <p className="address-message">
              {message}
            </p>
          )}

        </div>

      </div>

    </div>
  );
}