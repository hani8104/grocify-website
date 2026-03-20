import React from "react";

function OrderSuccess({ isDark, onBackHome }) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  const orderId = Math.floor(Math.random() * 1000000);

  return (
    <div className={`${bg} min-h-screen flex items-center justify-center px-4`}>
      <div
        className={`max-w-lg w-full p-8 rounded-2xl shadow-lg ${cardBg} text-center`}
      >
        <h2 className="text-4xl font-bold text-green-500">✔</h2>
        <h2 className={`text-3xl font-bold mt-4 ${text}`}>
          Order Placed Successfully!
        </h2>
        <p className={`mt-2 ${lightText}`}>
          Thank you for shopping with Grocify 🎉
        </p>
        <p className={`mt-4 font-semibold ${text}`}>
          Order ID: <span className="text-emerald-500">#{orderId}</span>
        </p>
        <p className={`mt-2 text-sm ${lightText}`}>
          Your order will be delivered soon.
        </p>
        <button
          onClick={onBackHome}
          className="mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
