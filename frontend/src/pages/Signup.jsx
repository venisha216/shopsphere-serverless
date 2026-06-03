import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toast from "../components/Toast";
import "./Signup.css";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Signup() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [toast, setToast] =
    useState(null);

  const emailValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const passwordChecks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password)
  };

  const passwordValid =
    Object.values(passwordChecks).every(Boolean);

  const handleSignup = async (e) => {

    e.preventDefault();

    setError("");

    if (!emailValid) {

      setError(
        "Please enter a valid email address."
      );

      setToast({
        message:
          "Invalid email address",
        type: "error"
      });

      return;
    }

    if (!passwordValid) {

      setError(
        "Please satisfy all password requirements."
      );

      setToast({
        message:
          "Password requirements not met",
        type: "error"
      });

      return;
    }

    setLoading(true);

    setToast({
      message:
        "📝 Creating your account...",
      type: "info"
    });

    try {

      const res = await fetch(
        `${BASE_URL}/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            username,
            email,
            password
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setLoading(false);

        setError(data.message);

        setToast({
          message: data.message,
          type: "error"
        });

        return;
      }

      setLoading(false);

      setToast({
        message:
          "✅ Account created successfully",
        type: "success"
      });

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {

      setLoading(false);

      setError(
        "Unable to create account. Please try again."
      );

      setToast({
        message:
          "Unable to create account",
        type: "error"
      });
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-card">

        <h1>Create Account</h1>

        <p>
          Join ShopSphere today
        </p>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />

          <div className="email-wrapper">

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            {email.length > 0 && (
              <span
                className={
                  emailValid
                    ? "email-valid"
                    : "email-invalid"
                }
              >
                {emailValid ? "✓" : "✗"}
              </span>
            )}

          </div>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          {password.length > 0 && (

            <div className="password-rules">

              <div className={
                passwordChecks.length
                  ? "valid"
                  : "invalid"
              }>
                {passwordChecks.length ? "✓" : "✗"}
                At least 8 characters
              </div>

              <div className={
                passwordChecks.uppercase
                  ? "valid"
                  : "invalid"
              }>
                {passwordChecks.uppercase ? "✓" : "✗"}
                One uppercase letter
              </div>

              <div className={
                passwordChecks.lowercase
                  ? "valid"
                  : "invalid"
              }>
                {passwordChecks.lowercase ? "✓" : "✗"}
                One lowercase letter
              </div>

              <div className={
                passwordChecks.number
                  ? "valid"
                  : "invalid"
              }>
                {passwordChecks.number ? "✓" : "✗"}
                One number
              </div>

              <div className={
                passwordChecks.special
                  ? "valid"
                  : "invalid"
              }>
                {passwordChecks.special ? "✓" : "✗"}
                One special character
              </div>

            </div>

          )}

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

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
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        <span>
          Already have an account?

          <Link to="/login">
            Login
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