import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toast from "../components/Toast";
import "./Login.css";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [toast, setToast] =
    useState(null);

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    setToast({
      message: "🔐 Logging you in...",
      type: "info"
    });

    try {

      const res = await fetch(
        `${BASE_URL}/login`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setLoading(false);

        setToast({
          message: data.message,
          type: "error"
        });

        return;
      }

      localStorage.setItem(
        "token",
        data.token
      );

      setToast({
        message: "✅ Login Successful",
        type: "success"
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {

      setLoading(false);

      setToast({
        message: "Login failed",
        type: "error"
      });
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <p>
          Login to continue shopping
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={
              loading
                ? "loading-btn"
                : ""
            }
          >
            {loading
              ? "Logging In..."
              : "Login"}
          </button>

        </form>

        <span>
          Don't have an account?

          <Link to="/signup">
            Sign Up
          </Link>
        </span>

      </div>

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