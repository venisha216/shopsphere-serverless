import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  useState,
  useEffect,
  useRef
} from "react";

import "./Navbar.css";

export default function Navbar() {

  const navigate = useNavigate();

  const [showMenu, setShowMenu] =
    useState(false);

  const menuRef = useRef(null);

  const token =
    localStorage.getItem("token");

  let user = null;

  if (token) {
    try {
      user = JSON.parse(
        atob(token.split(".")[1])
      );
    } catch {
      user = null;
    }
  }

  useEffect(() => {

    const handleClickOutside = (
      event
    ) => {

      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target
        )
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="logo">ShopSphere</Link>

      <div className="nav-links">

        <NavLink to="/products">Products</NavLink>

        {token && (
          <>
            <NavLink to="/cart">
              Cart
            </NavLink>

            <NavLink to="/orders">
              Orders
            </NavLink>

            <div
              className="profile-menu"
              ref={menuRef}
            >

              <button
                className="profile-btn"
                onClick={() =>
                  setShowMenu(
                    !showMenu
                  )
                }
              >
                👤 {user?.username}

                <span className="arrow">
                  ▼
                </span>
              </button>

              {showMenu && (

                <div className="dropdown">

                  <NavLink
                    to="/profile"
                    className="dropdown-link"
                    onClick={() =>
                      setShowMenu(false)
                    }
                  >
                    Profile
                  </NavLink>

                  <button
                    className="dropdown-logout"
                    onClick={logout}
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>
          </>
        )}

        {!token && (
          <>
            <NavLink to="/login">
              Login
            </NavLink>

            <NavLink to="/signup">
              Sign Up
            </NavLink>
          </>
        )}

      </div>

    </nav>
  );
}