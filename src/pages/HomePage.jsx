import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="card hero">
      <p className="eyebrow">SBA 320H React Web Application</p>
      <h1>Amazon-Style Cat Food Shopping Demo</h1>
      <p>
        Browse cat foods, choose sizes (XS to XL), add to cart, delete from cart, and update
        quantities. Built with React + Redux Toolkit and external AJAX API integration.
      </p>
      <div className="row">
        <Link className="btn-link" to="/shop">Start Shopping</Link>
        <Link className="btn-link ghost" to="/cart">Open Cart</Link>
      </div>
    </section>
  );
}
