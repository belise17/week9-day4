
export default function ProductGrid({ products = [] }) {
  if (!products.length) {
    return <p className="empty-state">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-image">
            <img
              src={product.thumbnail}
              alt={product.title}
              loading="lazy"
            />
          </div>

          <div className="product-info">
            <span className="product-category">
              {product.category}
            </span>

            <h3>{product.title}</h3>

            <p className="product-description">
              {product.description}
            </p>

            <div className="product-bottom">
              <strong>${product.price}</strong>
              <span>★ {product.rating}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProductSkeletons() {
  return (
    <div className="product-grid">
      {Array.from({ length: 8 }, (_, index) => (
        <div className="skeleton" key={index}>
          <div className="skeleton-image" />
          <div className="skeleton-line" />
          <div className="skeleton-line short" />
        </div>
      ))}
    </div>
  );
}
