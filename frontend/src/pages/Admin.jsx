import { useEffect, useState } from "react";

import ConfirmModal from "../components/ConfirmModal";
import Toast from "../components/Toast";
import EditProductModal from "../components/EditProductModal";

import "./Admin.css";

const BASE_URL =
  "https://kammj2qk94.execute-api.ap-southeast-1.amazonaws.com";

export default function Admin() {

  const [products, setProducts] =
    useState([]);

  const [toast, setToast] =
    useState(null);

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [editingProduct, setEditingProduct] =
    useState(null);

  const [deleteProductId, setDeleteProductId] =
    useState(null);

  const [deleteProductName, setDeleteProductName] =
    useState("");

  const [newProduct, setNewProduct] =
    useState({
      id: "",
      name: "",
      category: "",
      price: "",
      stock: "",
      image: ""
    });

  const token =
    localStorage.getItem("token");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {

    try {

      const res = await fetch(
        `${BASE_URL}/products`
      );

      const data =
        await res.json();

      setProducts(
        data.sort(
          (a, b) =>
            Number(a.id) -
            Number(b.id)
        )
      );

    } catch {

      setToast({
        message:
          "Failed to load products",
        type: "error"
      });

    }
  };

  const handleInputChange = (
    e
  ) => {

    setNewProduct({
      ...newProduct,
      [e.target.name]:
        e.target.value
    });

  };

  const createProduct = async (
    e
  ) => {

    e.preventDefault();

    try {

      const res = await fetch(
        `${BASE_URL}/products`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`
          },

          body: JSON.stringify({
            ...newProduct,
            price: Number(
              newProduct.price
            ),
            stock: Number(
              newProduct.stock
            )
          })
        }
      );

      const data =
        await res.json();

      if (!res.ok) {

        setToast({
          message:
            data.message,
          type: "error"
        });

        return;
      }

      setToast({
        message:
          "Product created",
        type: "success"
      });

      setNewProduct({
        id: "",
        name: "",
        category: "",
        price: "",
        stock: "",
        image: ""
      });

      setShowAddForm(false);

      loadProducts();

    } catch {

      setToast({
        message:
          "Failed to create product",
        type: "error"
      });

    }
  };

  const deleteProduct = async () => {

    try {

      await fetch(
        `${BASE_URL}/products/${deleteProductId}`,
        {
          method: "DELETE",

          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      setToast({
        message:
          "Product deleted",
        type: "success"
      });

      setDeleteProductId(
        null
      );

      setDeleteProductName(
        ""
      );

      setEditingProduct(
        null
      );

      loadProducts();

    } catch {

      setToast({
        message:
          "Delete failed",
        type: "error"
      });

    }
  };

  const saveProduct = async (
    product
  ) => {

    try {

      const res = await fetch(
        `${BASE_URL}/products/${product.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`
          },

          body: JSON.stringify({
            name:
              product.name,

            category:
              product.category,

            price:
              product.price,

            stock:
              product.stock,

            image:
              product.image
          })
        }
      );

      if (!res.ok) {

        setToast({
          message:
            "Update failed",
          type: "error"
        });

        return;
      }

      setEditingProduct(
        null
      );

      setToast({
        message:
          "Product updated",
        type: "success"
      });

      loadProducts();

    } catch {

      setToast({
        message:
          "Update failed",
        type: "error"
      });

    }
  };

  const getStockClass = (
    stock
  ) => {

    if (stock < 5) {
      return "critical-stock";
    }

    if (stock <= 10) {
      return "low-stock";
    }

    return "healthy-stock";
  };

  const totalProducts =
    products.length;

  const totalInventory =
    products.reduce(
      (sum, product) =>
        sum + (product.stock || 0),
      0
    );

  const lowStockProducts =
    products.filter(
      product =>
        product.stock > 0 &&
        product.stock <= 10
    ).length;

  const criticalStockProducts =
    products.filter(
      product =>
        product.stock > 0 &&
        product.stock < 5
    ).length;

  return (

    <div className="admin-page">

      <div className="analytics-grid">

        <div className="analytics-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="analytics-card">
          <h3>Total Inventory</h3>
          <p>{totalInventory}</p>
        </div>

        <div className="analytics-card">
          <h3>Low Stock</h3>
          <p>{lowStockProducts}</p>
        </div>

        <div className="analytics-card">
          <h3>Critical Stock</h3>
          <p>{criticalStockProducts}</p>
        </div>

      </div>

      <div className="admin-header">

        <h1>
          Admin Dashboard
        </h1>

        <button
          className="add-product-btn"
          onClick={() =>
            setShowAddForm(
              !showAddForm
            )
          }
        >
          {showAddForm
            ? "Close Form"
            : "+ Add Product"}
        </button>

      </div>

      {showAddForm && (

        <form
          className="add-form"
          onSubmit={createProduct}
        >

          <input
            name="id"
            placeholder="Product ID"
            value={newProduct.id}
            onChange={
              handleInputChange
            }
            required
          />

          <input
            name="name"
            placeholder="Name"
            value={newProduct.name}
            onChange={
              handleInputChange
            }
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={
              newProduct.category
            }
            onChange={
              handleInputChange
            }
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={
              handleInputChange
            }
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={
              handleInputChange
            }
            required
          />

          <input
            name="image"
            placeholder="Image URL (Optional)"
            value={newProduct.image}
            onChange={
              handleInputChange
            }
          />

          <button
            type="submit"
            className="create-btn"
          >
            Create Product
          </button>

        </form>

      )}

      <div className="inventory-card">

        <h2>
          Product Inventory
        </h2>

        <table className="inventory-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {products.map(
              (product) => (

                <tr key={product.id}>

                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>₹{product.price}</td>

                  <td>

                    <span
                      className={
                        getStockClass(
                          product.stock
                        )
                      }
                    >
                      {product.stock}
                    </span>

                  </td>

                  <td>

                    <div className="action-buttons">

                      <button
                        className="edit-btn"
                        onClick={() =>
                          setEditingProduct(
                            product
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => {

                          setDeleteProductId(
                            product.id
                          );

                          setDeleteProductName(
                            product.name
                          );

                        }}
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

      <EditProductModal
        product={
          editingProduct
        }
        onClose={() =>
          setEditingProduct(
            null
          )
        }
        onSave={saveProduct}
      />

      {deleteProductId && (

        <ConfirmModal
          title="Confirm Delete"
          message={`Are you sure you want to delete "${deleteProductName}"?`}
          onConfirm={deleteProduct}
          onCancel={() => {

            setDeleteProductId(
              null
            );

            setDeleteProductName(
              ""
            );

          }}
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