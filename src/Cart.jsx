import { useReducer } from "react";

const Products = [
  {
    id: 1,
    emoji: "📦",
    name: "Wireless Headphones",
    description: "High quality sound and long battery life.",
    status: "In stock",
    statusClass: "badge-success",
    price: 120,
    quantity: 0,
  },
  {
    id: 2,
    emoji: "👟",
    name: "Running Shoes",
    description: "Lightweight shoes for daily training.",
    status: "Low stock",
    statusClass: "badge-warning",
    price: 85,
    quantity: 0,
  },
  {
    id: 3,
    emoji: "🎧",
    name: "Bluetooth Speaker",
    description: "Portable sound for home and travel.",
    status: "In stock",
    statusClass: "badge-success",
    price: 60,
    quantity: 0,
  },
];

const cartReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "DECREMENT":
      return state.map((item) =>
        item.id === action.payload
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 0,
            }
          : item
      );

    case "REMOVE":
      return state.filter(
        (item) => item.id !== action.payload
      );

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};

const Cart = () => {
  const [cart, dispatch] = useReducer(
    cartReducer,
    Products
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-5xl mx-auto mt-10 p-8 border border-gray-200 rounded-4xl bg-base-100 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-semibold">
            Cart Items
          </h1>

          <p className="text-gray-500 mt-2">
            {cart.length} items in your cart
          </p>
        </div>

        <button
          onClick={() =>
            dispatch({ type: "CLEAR_CART" })
          }
          className="btn rounded-xl bg-base-100 border border-gray-300"
        >
          Clear Cart
        </button>
      </div>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-3xl font-bold">
            Cart is Empty
          </h2>
        </div>
      ) : (
        <>
          {/* Products */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="mt-5 border border-gray-200 rounded-4xl p-6 flex justify-between items-center"
            >
              <div className="flex gap-5 items-center">
                <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center text-4xl">
                  {item.emoji}
                </div>

                <div>
                  <h2 className="text-2xl font-medium">
                    {item.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <span
                      className={`badge ${item.statusClass} badge-outline rounded-full px-4 py-4`}
                    >
                      {item.status}
                    </span>

                    <p className="font-semibold text-lg">
                      ${item.price}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-right">
                {/* Quantity */}
                <div className="join border mr-2 rounded-full overflow-hidden">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DECREMENT",
                        payload: item.id,
                      })
                    }
                    className="btn join-item border-0 text-xl"
                  >
                    −
                  </button>

                  <button className="join-item px-5">
                    {item.quantity}
                  </button>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "INCREMENT",
                        payload: item.id,
                      })
                    }
                    className="btn join-item border-0 text-xl"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    dispatch({
                      type: "REMOVE",
                      payload: item.id,
                    })
                  }
                  className="text-red-500 mt-4 font-medium"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="mt-8 flex justify-between items-center border-t pt-6">
            <h2 className="text-2xl font-bold">
              Total:
            </h2>

            <h2 className="text-3xl font-bold text-primary">
              ${totalPrice}
            </h2>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;