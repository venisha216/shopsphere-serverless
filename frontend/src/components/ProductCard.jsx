import "./ProductCard.css";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p className="category">{product.category}</p>

      <p className="price">₹{product.price}</p>

      <button
        className="add-cart-btn"
        onClick={() => addToCart(product.id)}
      >
        Add to Cart
      </button>
    </div>
  );
}