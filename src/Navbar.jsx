const Navbar = () => {
  return (
    <div className="navbar p-6 border border-blue-500 rounded-2xl">
      <div className="flex-1">
        <h3 className="btn btn-ghost text-xl text-blue-600">
          E - C O M M E R C E
        </h3>

        <h1 className="text-3xl md:text-4xl pl-3">
          Shopping cart
        </h1>

        <p className="mt-3 pl-3 text-gray-500">
          Use this as the UI template for your useReducer assignment.
        </p>
      </div>

      <div className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Search products..."
          className="input input-bordered w-40 md:w-auto"
        />

        <button className="btn btn-neutral rounded-2xl">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Navbar;