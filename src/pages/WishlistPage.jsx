import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";

import { useWishlist } from "../context/WishlistContext";

const WishlistPage = () => {

  const { wishlist } = useWishlist();

  return (
    <>
      <Navbar />

      <div className="wishlist-page">

        <h1>My Wishlist ❤️</h1>

        <ProductGrid
          products={wishlist}
        />

      </div>
    </>
  );
};

export default WishlistPage;