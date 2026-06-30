import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ShopEase
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/wishlist">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart">
          🛒 Cart ({cartCount})
        </Link>

        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;