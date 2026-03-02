export default function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <article className="card cart-item">
      <img className="cart-image" src={item.image} alt={item.name} />
      <div>
        <h3>{item.name}</h3>
        <p className="muted">{item.brand}</p>
        <p>Size: {item.size}</p>
        <p>${item.price.toFixed(2)} each</p>
      </div>
      <div className="cart-actions">
        <label>
          Qty
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => onUpdateQty(item.productId, item.size, Number(e.target.value))}
          />
        </label>
        <button className="danger-btn" onClick={() => onRemove(item.productId, item.size)}>
          Delete
        </button>
      </div>
    </article>
  );
}
