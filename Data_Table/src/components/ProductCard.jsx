export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="img-box">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="category">{product.category.toUpperCase()}</p>

        <div className="price-row">
          <span className="price">₹{product.price}</span>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
