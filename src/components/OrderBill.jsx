import React from "react";

function OrderBill({ isDark, order, onBack }) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  if (!order) {
    return (
      <div className={`${bg} min-h-screen flex items-center justify-center`}>
        <h2 className={`text-xl font-bold ${text}`}>No Order Selected</h2>
      </div>
    );
  }

  // Group items qty
  const groupedItems = order.items.reduce((acc, item) => {
    acc[item.id] = acc[item.id]
      ? { ...acc[item.id], qty: acc[item.id].qty + 1 }
      : { ...item, qty: 1 };
    return acc;
  }, {});

  const itemsArray = Object.values(groupedItems);

  const subTotal = itemsArray.reduce(
    (sum, item) => sum + item.priceValue * item.qty,
    0
  );

  const discount = Math.floor(subTotal * 0.1);
  const deliveryFee = subTotal > 500 ? 0 : 40;
  const finalAmount = subTotal - discount + deliveryFee;

  return (
    <div className={`${bg} min-h-screen px-4 py-10`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-3xl font-bold ${text}`}>Invoice / Bill</h2>

          <button
            onClick={onBack}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        {/* Invoice Card */}
        <div className={`p-8 rounded-2xl shadow-lg ${cardBg}`}>
          <div className="flex justify-between items-start border-b border-slate-700/40 pb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-emerald-500">
                Grocify
              </h2>
              <p className={`${lightText} text-sm mt-1`}>
                Fresh groceries delivered in minutes.
              </p>
            </div>

            <div className="text-right">
              <p className={`${text} font-bold`}>
                Order ID: <span className="text-emerald-500">#{order.id}</span>
              </p>

              <p className={`${lightText} text-sm`}>Date: {order.date}</p>

              {/* ✅ Payment Method show */}
              <p className="text-emerald-500 font-bold text-sm mt-1">
                Payment: {order.paymentMethod?.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Customer + Delivery Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
            {/* Customer Details */}
            <div>
              <h3 className={`font-bold text-lg ${text}`}>Customer Details</h3>
              <p className={`${lightText} mt-2`}>
                Name: <span className={text}>{order.user?.name || "N/A"}</span>
              </p>
              <p className={`${lightText}`}>
                Email:{" "}
                <span className={text}>{order.user?.email || "N/A"}</span>
              </p>
              <p className={`${lightText}`}>
                Mobile:{" "}
                <span className={text}>{order.user?.mobile || "N/A"}</span>
              </p>
            </div>

            {/* Delivery Address */}
            <div>
              <h3 className={`font-bold text-lg ${text}`}>Delivery Address</h3>
              <p className={`${lightText} mt-2`}>
                {order.address?.street || "N/A"}
              </p>
              <p className={lightText}>
                {order.address?.city || "N/A"} -{" "}
                {order.address?.pincode || "N/A"}
              </p>
              <p className={lightText}>
                Mobile: <span className={text}>{order.address?.mobile || "N/A"}</span>
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm border border-slate-700/30 rounded-xl overflow-hidden">
              <thead className="bg-emerald-500 text-white">
                <tr>
                  <th className="text-left p-3">Item</th>
                  <th className="text-center p-3">Qty</th>
                  <th className="text-center p-3">Price</th>
                  <th className="text-right p-3">Total</th>
                </tr>
              </thead>

              <tbody>
                {itemsArray.map((item) => (
                  <tr key={item.id} className="border-b border-slate-700/20">
                    <td className={`p-3 flex items-center gap-3 ${text}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 object-contain"
                      />
                      {item.name}
                    </td>

                    <td className={`p-3 text-center ${text}`}>{item.qty}</td>

                    <td className={`p-3 text-center ${text}`}>
                      ₹{item.priceValue}
                    </td>

                    <td className={`p-3 text-right font-semibold ${text}`}>
                      ₹{item.priceValue * item.qty}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-8 flex justify-end">
            <div className="w-full md:w-1/2 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className={lightText}>Subtotal</span>
                <span className={text}>₹{subTotal}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Discount (10%)</span>
                <span className="text-green-500">- ₹{discount}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Delivery Fee</span>
                <span className={text}>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>

              <hr className="border-slate-400 my-3" />

              <div className="flex justify-between font-bold text-lg">
                <span className={text}>Final Amount</span>
                <span className="text-emerald-500 font-extrabold">
                  ₹{finalAmount}
                </span>
              </div>

              <p className="text-xs text-slate-300 mt-2">
                Thank you for shopping with Grocify ❤️
              </p>
            </div>
          </div>

          {/* Print Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={() => window.print()}
              className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold"
            >
              Print Invoice 🖨️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderBill;
