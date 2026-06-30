import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import WishlistButton from "../components/WishlistButton";

import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

const ProductDetails = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {

    fetch(
      `https://fakestoreapi.com/products/${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });

  }, [id]);

  const handleCart = () => {
    addToCart(product);
    toast.success("Added to Cart");
  };

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />

      <div className="details-page">

        <img
          src={product.image}
          alt={product.title}
          className="details-image"
        />

        <div className="details-content">

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <h2>${product.price}</h2>

          <p>
            ⭐ {product.rating.rate}
          </p>

          <div className="details-actions">

            <button
              className="cart-btn"
              onClick={handleCart}
            >
              Add To Cart
            </button>

            <WishlistButton
              product={product}
            />

          </div>

        </div>

      </div>
    </>
  );
};

export default ProductDetails;