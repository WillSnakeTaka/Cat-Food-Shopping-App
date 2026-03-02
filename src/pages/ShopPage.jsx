import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ShopPage() {
  const dispatch = useDispatch();

  function handleAdd(product, size) {
    dispatch(addToCart({ product, size }));
  }

  return (
    <section>
      <h2 className="section-title">Shop Cat Food</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </div>
    </section>
  );
}
