import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import Toast from "../components/Toast";

import "./Products.css";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Products() {

  const [products, setProducts] =
    useState([]);

  const [toast, setToast] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [price, setPrice] =
    useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, [search]);

  const loadProducts = async () => {

    let url = "";

    if (search) {
      url =
        `${BASE_URL}/products?name=${search}`;
    } else {
      url =
        `${BASE_URL}/products`;
    }

    const res =
      await fetch(url);

    const data =
      await res.json();

    setProducts(
      data.sort(
        (a, b) =>
          Number(a.id) -
          Number(b.id)
        )
      );
  };

  const addToCart = async (product) => {

    const token =
      localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {

      await fetch(
        `${BASE_URL}/cart`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${token}`
          },
          body: JSON.stringify({
            productId: product.id
          })
        }
      );

      setToast({
        message:
          `${product.name} added to cart`,
        type: "success"
      });

    } catch (error) {

      setToast({
        message:
          "Failed to add item",
        type: "error"
      });
    }
  };

  const filteredProducts =
    products.filter((p) => {

      const matchCategory =
        category === "All" ||
        p.category === category;

      const matchPrice =
        price === "All" ||
        (
          price === "low" &&
          p.price < 1000
        ) ||
        (
          price === "mid" &&
          p.price >= 1000 &&
          p.price <= 5000
        ) ||
        (
          price === "high" &&
          p.price > 5000
        );

      return (
        matchCategory &&
        matchPrice
      );
    });

  const formatName = (name) => {

    return name
      .split(" ")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");
  };

  return (
    <div className="container">

      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        className="search"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="filters">

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Fashion">
            Fashion
          </option>

          <option value="Home">
            Home
          </option>

          <option value="Books">
            Books
          </option>

          <option value="Fitness">
            Fitness
          </option>
        </select>

        <select
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        >
          <option value="All">
            All Prices
          </option>

          <option value="low">
            Below ₹1000
          </option>

          <option value="mid">
            ₹1000 - ₹5000
          </option>

          <option value="high">
            Above ₹5000
          </option>
        </select>

      </div>

      <div className="grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((p) => (

            <ProductCard
              key={p.id}
              product={{
                ...p,
                name:
                  formatName(p.name)
              }}
              addToCart={() =>
                addToCart(p)
              }
            />

          ))

        ) : (

          <p className="empty">
            No products found
          </p>

        )}

      </div>

      {toast && (

        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast(null)
          }
        />

      )}

    </div>
  );
}