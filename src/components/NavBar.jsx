import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../features/cart/cartSlice";

export default function NavBar() {
  const count = useSelector(selectCartCount);

  return (
    <header className="top-nav">
      <div className="brand">CatMart</div>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
        <NavLink to="/api">API</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}
