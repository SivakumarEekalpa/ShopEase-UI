import Navbar from "../components/Navbar";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

const CartPage = () => {

  const {
    cartItems,
    cartTotal,
    clearCart
  } = useCart();

  return (
    <>
      <Navbar />

      <div className="cart-page">

        <h1>Your Cart 🛒</h1>

        {cartItems.length === 0 ? (

          <div className="empty-state">
            <h2>Cart is Empty 😔</h2>
          </div>

        ) : (

          <>
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

            <div className="cart-summary">

              <h2>
                Total : ${cartTotal.toFixed(2)}
              </h2>

              <button
                className="clear-btn"
                onClick={clearCart}
              >
                Clear Cart
              </button>

            </div>

          </>
        )}

      </div>
    </>
  );
};

export default CartPage;