import "./ProductCard.css";

export default function ProductCard({
  product,
  addToCart
}) {

  return (
    <div className="card">

      <h3>{product.name}</h3>

      <p className="category">
        {product.category}
      </p>

      <p className="price">
        ₹{product.price}
      </p>

      <p
        className={
          product.stock === 0
            ? "stock-unavailable"
            : product.stock <= 5
            ? "stock-low"
            : "stock-available"
        }
      >
        {
          product.stock === 0
            ? "Out Of Stock"
            : product.stock <= 5
            ? `⚠ Low Stock (${product.stock} left)`
            : `In Stock (${product.stock})`
        }
      </p>

      {
        product.stock > 0 ? (

          <button
            className="add-cart-btn"
            onClick={() =>
              addToCart(product.id)
            }
          >
            Add To Cart
          </button>

        ) : (

          <button
            className="out-of-stock-btn"
            disabled
            title="This product is currently unavailable"
          >
            Out Of Stock
          </button>

        )
      }

    </div>
  );
}