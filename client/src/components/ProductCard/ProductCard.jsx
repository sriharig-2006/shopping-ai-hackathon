import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p>{product.category}</p>

      <h2>₹ {product.price}</h2>

      <button>View Details</button>
    </div>
  );
}