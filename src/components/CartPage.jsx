import React from "react";

function CartPage({
  isDark,
  cartItems,
  onBack,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onPlaceOrder,
}) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-500";

  // group items (same id = qty++)
  const groupedItems = cartItems.reduce((acc, item) => {
    acc[item.id] = acc[item.id]
      ? { ...acc[item.id], qty: acc[item.id].qty + 1 }
      : { ...item, qty: 1 };
    return acc;
  }, {});

  const itemsArray = Object.values(groupedItems);

  // Total using priceValue
  const totalPrice = itemsArray.reduce(
    (sum, item) => sum + item.priceValue * item.qty,
    0
  );

  const discount = Math.floor(totalPrice * 0.1);
  const deliveryFee = totalPrice > 500 ? 0 : 40;
  const finalAmount = totalPrice - discount + deliveryFee;

  return (
    <div className={`min-h-screen ${bg} px-4 py-8`}>
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-6">
        <h2 className={`text-3xl font-bold ${text}`}>My Cart</h2>

        <button
          onClick={onBack}
          className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
        >
          ⬅ Back
        </button>
      </div>

      {/* Empty Cart */}
      {cartItems.length === 0 ? (
        <div
          className={`max-w-6xl mx-auto p-10 rounded-2xl shadow-lg ${cardBg} text-center`}
        >
          <h2 className={`text-2xl font-bold ${text}`}>Cart is Empty 😢</h2>
          <p className={`${lightText} mt-2`}>
            Add some products to continue shopping.
          </p>

          <button
            onClick={onBack}
            className="mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT: Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {itemsArray.map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-2xl shadow-lg flex gap-5 ${cardBg}`}
              >
                {/* Image */}
                <div className="w-28 h-28 flex items-center justify-center rounded-xl bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className={`text-lg font-bold ${text}`}>{item.name}</h3>

                  <p className={`${lightText} text-sm mt-1`}>
                    Category:{" "}
                    <span className="text-emerald-500 font-semibold">
                      {item.category}
                    </span>
                  </p>

                  {/* Price */}
                  <p className="mt-2 text-xl font-bold text-emerald-500">
                    {item.price}
                  </p>

                  {/* Qty Controls */}
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => onDecreaseQty(item.id)}
                      className="w-9 h-9 rounded-full bg-slate-200 hover:bg-slate-300 text-black font-bold"
                    >
                      -
                    </button>

                    <span className={`font-bold text-lg ${text}`}>
                      {item.qty}
                    </span>

                    <button
                      onClick={() => onIncreaseQty(item.id)}
                      className="w-9 h-9 rounded-full bg-slate-200 hover:bg-slate-300 text-black font-bold"
                    >
                      +
                    </button>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="ml-4 text-red-500 font-semibold hover:underline"
                    >
                      REMOVE
                    </button>
                  </div>

                  {/* Item Total */}
                  <p className={`mt-3 font-semibold ${lightText}`}>
                    Total:{" "}
                    <span className="text-emerald-500 font-bold">
                      ₹{item.priceValue * item.qty}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Price Details */}
          <div className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
            <h3 className={`text-xl font-bold mb-4 ${text}`}>
              PRICE DETAILS
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className={lightText}>
                  Price ({cartItems.length} items)
                </span>
                <span className={text}>₹{totalPrice}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Discount</span>
                <span className="text-green-500">- ₹{discount}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Delivery Fee</span>
                <span className={text}>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>

              <hr className="border-slate-300 my-3" />

              <div className="flex justify-between font-bold text-lg">
                <span className={text}>Total Amount</span>
                <span className={text}>₹{finalAmount}</span>
              </div>

              <p className="text-green-500 text-sm mt-2 font-semibold">
                You will save ₹{discount} on this order 🎉
              </p>
            </div>

            {/* Place Order */}
            <button
              onClick={onPlaceOrder}
              className="w-full mt-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-lg"
            >
              PLACE ORDER
            </button>

            <p className={`${lightText} text-xs mt-4`}>
              Safe and Secure Payments • Easy returns • 100% authentic products
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
