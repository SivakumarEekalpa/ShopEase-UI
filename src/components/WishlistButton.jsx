import { useWishlist } from "../context/WishlistContext";
import { toast } from "react-toastify";

const WishlistButton = ({ product }) => {

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const handleWishlist = () => {

    toggleWishlist(product);

    if (isInWishlist(product.id)) {
      toast.info("Removed from Wishlist");
    } else {
      toast.success("Added to Wishlist");
    }
  };

  return (
    <button
      className="wishlist-btn"
      onClick={handleWishlist}
    >
      {isInWishlist(product.id)
        ? "❤️"
        : "🤍"}
    </button>
  );
};

export default WishlistButton;