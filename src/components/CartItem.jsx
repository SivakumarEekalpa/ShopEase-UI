import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {

  const {
    increaseQty,
    decreaseQty,
    removeFromCart
  } = useCart();

  return (
    <div className="cart-item">

      <img
        src={item.image}
        alt={item.title}
      />

      <div className="cart-info">

        <h3>{item.title}</h3>

        <p>${item.price}</p>

        <p>Quantity : {item.quantity}</p>

      </div>

      <div className="qty-controls">

        <button
          onClick={() => decreaseQty(item.id)}
        >
          -
        </button>

        <span className="qty">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQty(item.id)}
        >
          +
        </button>

      </div>

      <button
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>

    </div>
  );
};

export default CartItem;