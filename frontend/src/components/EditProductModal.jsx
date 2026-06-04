import { useState, useEffect } from "react";
import "./EditProductModal.css";

export default function EditProductModal({
  product,
  onClose,
  onSave
}) {

  const [formData, setFormData] =
    useState({
      name: "",
      category: "",
      price: "",
      stock: "",
      image: ""
    });

  useEffect(() => {

    if (product) {

      setFormData({
        name: product.name || "",
        category:
          product.category || "",
        price:
          product.price || "",
        stock:
          product.stock || "",
        image:
          product.image || ""
      });

    }

  }, [product]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onSave({
      ...product,
      ...formData,
      price: Number(
        formData.price
      ),
      stock: Number(
        formData.stock
      )
    });

  };

  if (!product) {
    return null;
  }

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <h2>
          Edit Product
        </h2>

        <form
          onSubmit={handleSubmit}
          className="modal-form"
        >

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <div className="modal-actions">

            <button
              type="submit"
              className="save-btn"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}