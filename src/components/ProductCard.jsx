import { useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [size, setSize] = useState(product.sizes[0]);

  return (
    <article className="card product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="muted">{product.brand}</p>
      <p className="muted">{product.category}</p>
      <p>{product.description}</p>
      <p className="price">${product.price.toFixed(2)}</p>

      <label className="size-label">
        Size
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          {product.sizes.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <button onClick={() => onAdd(product, size)}>Add to Cart</button>
    </article>
  );
}
