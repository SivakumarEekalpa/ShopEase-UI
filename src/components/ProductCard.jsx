import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { useCart } from "../context/CartContext";

import WishlistButton from "./WishlistButton";

const ProductCard = ({ product }) => {

  const { addToCart } = useCart();

  const handleAddCart = () => {
    addToCart(product);

    // toast.success("Added to Cart");
  };

  return (
    <div className="product-card">

      <img
        className="product-img"
        src={product.image}
        alt={product.title}
      />

      <h3 className="product-title">
        {product.title.slice(0, 50)}
      </h3>

      <p className="product-price">
        ${product.price}
      </p>

      <p className="product-rating">
        ⭐ {product.rating.rate}
      </p>

      <div className="card-actions">

        <WishlistButton product={product} />

        <button
          className="cart-btn"
          onClick={handleAddCart}
        >
          Add Cart
        </button>

      </div>

      <Link
        to={`/product/${product.id}`}
        className="details-btn"
      >
        View Details
      </Link>

    </div>
  );
};

export default ProductCard;