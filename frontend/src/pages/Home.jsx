import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {

  const token =
    localStorage.getItem("token");

  let username = "";

  if (token) {
    try {

      const payload = JSON.parse(
        atob(token.split(".")[1])
      );

      username = payload.username;

    } catch {
      username = "";
    }
  }

  return (
    <div className="home-page">

      <div className="hero">

        <h1 className="hero-title">
          {token
            ? `Welcome back, ${username}`
            : "Welcome to ShopSphere"}
        </h1>

        <p>
          Discover great products, manage your cart,
          place orders effortlessly and enjoy a
          seamless shopping experience.
        </p>

        <div className="hero-buttons">

          <Link
            to="/products"
            className="primary-btn"
          >
            Browse Products
          </Link>

          {token ? (

            <Link
              to="/profile"
              className="secondary-btn"
            >
              My Profile
            </Link>

          ) : (

            <>
              <Link
                to="/login"
                className="secondary-btn"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="secondary-btn"
              >
                Sign Up
              </Link>
            </>

          )}

        </div>

        <div className="features-grid">

          <div className="feature-card">
            🛍️ Discover Products
          </div>

          <div className="feature-card">
            🛒 Manage Your Cart
          </div>

          <div className="feature-card">
            📦 Place Orders Easily
          </div>

          <div className="feature-card">
            👤 Personal Profile
          </div>

        </div>

      </div>

    </div>
  );
}