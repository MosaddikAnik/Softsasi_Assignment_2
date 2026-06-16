const Order = () => {
  return (
    <div className="max-w-md p-8 border border-gray-200 mt-10 rounded-3xl bg-base-100 shadow-sm">
      
      {/* Title */}
      <div>
        <h1 className="text-4xl font-semibold">
          Order Summary
        </h1>

        <p className="text-gray-500 mt-2">
          Derived values from the cart state
        </p>
      </div>

      {/* Price Details */}
      <div className="mt-10 space-y-5">
        <div className="flex justify-between text-lg">
          <span className="text-gray-500">
            Subtotal
          </span>
          <span>$0</span>
        </div>

        <div className="flex justify-between text-lg">
          <span className="text-gray-500">
            Tax (5%)
          </span>
          <span>$0</span>
        </div>

        <div className="flex justify-between text-lg">
          <span className="text-gray-500">
            Shipping
          </span>
          <span>$0</span>
        </div>
      </div>

      {/* Divider */}
      <div className="divider my-4"></div>

      {/* Total */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">
          Total
        </h2>

        <h1 className="text-5xl font-bold">
          $0
        </h1>
      </div>

      {/* Buttons */}
      <div className="mt-8 space-y-5">
        <button className="btn w-full rounded-3xl text-lg bg-indigo-600 hover:bg-indigo-700 text-white border-none h-16">
          Proceed to Checkout
        </button>

        <button className="btn w-full rounded-3xl border border-gray-300 bg-amber-900 text-lg h-16">
          Apply Coupon
        </button>
      </div>

      {/* Note Box */}
      <div className="bg-amber-600 rounded-2xl p-6 mt-8">
        <h3 className="font-semibold text-lg">
          Assignment note
        </h3>

        <p className="text-black mt-2 leading-7">
          Replace the static data with useReducer state and wire the buttons to actions.
        </p>
      </div>
    </div>
  );
};

export default Order;