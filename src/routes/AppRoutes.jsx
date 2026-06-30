import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import ProductDetails from "../pages/ProductDetails";
import CartPage from "../pages/CartPage";
import WishlistPage from "../pages/WishlistPage";

const AppRoutes = () => {

  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* Product Details Page */}
      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />

      {/* Cart Page */}
      <Route
        path="/cart"
        element={<CartPage />}
      />

      {/* Wishlist Page */}
      <Route
        path="/wishlist"
        element={<WishlistPage />}
      />

      {/* Page Not Found */}
      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
          </div>
        }
      />

    </Routes>
  );
};

export default AppRoutes;