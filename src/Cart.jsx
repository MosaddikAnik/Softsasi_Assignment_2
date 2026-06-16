const Cart = () => {
  return (
    <div className="max-w-5xl mx-auto mt-10 p-8 border border-gray-200 rounded-[2rem] bg-base-100 shadow-sm">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-semibold">Cart Items</h1>
          <p className="text-gray-500 mt-2">
            3 items in your cart
          </p>
        </div>

        <button className="btn rounded-2xl bg-base-100 border border-gray-300 hover:bg-gray-100">
          Clear Cart
        </button>
      </div>

      {/* Product Card 1 */}
      <div className="mt-8 border border-gray-200 rounded-[2rem] p-6 flex justify-between items-center">
        
        <div className="flex gap-5 items-center">
          <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center text-4xl">
            📦
          </div>

          <div>
            <h2 className="text-2xl font-medium">
              Wireless Headphones
            </h2>

            <p className="text-gray-500 mt-1">
              High quality sound and long battery life.
            </p>

            <div className="flex items-center gap-3 mt-3">
              <span className="badge badge-success badge-outline rounded-full px-4 py-4">
                In stock
              </span>

              <p className="font-semibold text-lg">
                $120.00
              </p>
            </div>
          </div>
        </div>

        <div className="text-right">
          {/* Quantity */}
          <div className="join border rounded-4xl ml-3 overflow-hidden">
            <button className="btn join-item border-0 text-xl">
              −
            </button>

            <button className="btn join-item border-0">
              1
            </button>

            <button className="btn join-item  border-0 text-xl">
              +
            </button>
          </div>

          <button className="text-red-500 mt-4 ml-3 font-medium">
            Remove
          </button>
        </div>
      </div>

      {/* Product Card 2 */}
      <div className="mt-5 border border-gray-200 rounded-[2rem] p-6 flex justify-between items-center">
        
        <div className="flex gap-5 items-center">
          <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center text-4xl">
            👟
          </div>

          <div>
            <h2 className="text-2xl font-medium">
              Running Shoes
            </h2>

            <p className="text-gray-500 mt-1">
              Lightweight shoes for daily training.
            </p>

            <div className="flex items-center gap-3 mt-3">
              <span className="badge badge-warning badge-outline rounded-full px-4 py-4">
                Low stock
              </span>

              <p className="font-semibold text-lg">
                $85.00
              </p>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="join border rounded-4xl ml-3 overflow-hidden">
            <button className="btn join-item  border-0">
              −
            </button>

            <button className="btn join-item border-0">
              1
            </button>

            <button className="btn join-item  border-0">
              +
            </button>
          </div>

          <button className="text-red-500 mt-4 ml-3 font-medium">
            Remove
          </button>
        </div>
      </div>

      {/* Product Card 3 */}
      <div className="mt-5 border border-gray-200 rounded-[2rem] p-6 flex justify-between items-center">
        
        <div className="flex gap-5 items-center">
          <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center text-4xl">
            🎧
          </div>

          <div>
            <h2 className="text-2xl font-medium">
              Bluetooth Speaker
            </h2>

            <p className="text-gray-500 mt-1">
              Portable sound for home and travel.
            </p>

            <div className="flex items-center gap-3 mt-3">
              <span className="badge badge-success badge-outline rounded-full px-4 py-4">
                In stock
              </span>

              <p className="font-semibold text-lg">
                $60.00
              </p>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="join border rounded-full ml-3 overflow-hidden">
            <button className="btn join-item border-0">
              −
            </button>

            <button className="btn join-item border-0">
              1
            </button>

            <button className="btn join-item border-0">
              +
            </button>
          </div>

          <button className="text-red-500 ml-3 mt-4 font-medium">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;