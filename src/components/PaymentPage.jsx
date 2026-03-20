import React, { useState } from "react";

function PaymentPage({
  isDark,
  cartItems,
  user,
  address,
  onBack,
  onEditAddress,
  onPaymentSuccess,
}) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  const [paymentMethod, setPaymentMethod] = useState("upi");

  // total
  const totalPrice = cartItems.reduce((sum, item) => sum + item.priceValue, 0);
  const discount = Math.floor(totalPrice * 0.1);
  const deliveryFee = totalPrice > 500 ? 0 : 40;
  const finalAmount = totalPrice - discount + deliveryFee;

  const handlePay = () => {
    alert(`Payment Successful via ${paymentMethod.toUpperCase()} 🎉`);
    onPaymentSuccess(paymentMethod);
  };

  return (
    <div className={`${bg} min-h-screen px-4 py-8`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-4xl font-bold ${text}`}>Payment</h2>

          <button
            onClick={onBack}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT */}
          <div className={`md:col-span-2 p-6 rounded-2xl shadow-lg ${cardBg}`}>
            {/* Address */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className={`text-xl font-bold ${text}`}>Deliver To:</h3>

                <button
                  onClick={onEditAddress}
                  className="text-sm font-semibold text-emerald-500 hover:underline"
                >
                  Edit Address
                </button>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  isDark ? "border-slate-700 bg-slate-800" : "border-slate-300"
                }`}
              >
                <p className={`font-semibold ${text}`}>
                  {user?.name || "User"}, {address?.pincode || "000000"}
                </p>

                <p className={`${lightText} text-sm mt-1`}>
                  {address?.fullAddress}, {address?.city}, {address?.state}
                </p>
              </div>
            </div>

            {/* Payment */}
            <h3 className={`text-xl font-bold mb-4 ${text}`}>
              Choose Payment Method
            </h3>

            <div className="space-y-4">
              {/* UPI */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${
                  paymentMethod === "upi"
                    ? "border-emerald-500"
                    : isDark
                    ? "border-slate-700"
                    : "border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <span className={`${text} font-semibold`}>UPI Payment</span>
              </label>

              {/* CARD */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${
                  paymentMethod === "card"
                    ? "border-emerald-500"
                    : isDark
                    ? "border-slate-700"
                    : "border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <span className={`${text} font-semibold`}>
                  Debit / Credit Card
                </span>
              </label>

              {/* COD */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${
                  paymentMethod === "cod"
                    ? "border-emerald-500"
                    : isDark
                    ? "border-slate-700"
                    : "border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span className={`${text} font-semibold`}>
                  Cash on Delivery
                </span>
              </label>
            </div>

            {/* PAY */}
            <button
              onClick={handlePay}
              className="w-full mt-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-xl"
            >
              Pay ₹{finalAmount}
            </button>
          </div>

          {/* RIGHT SUMMARY */}
          <div className={`p-6 rounded-2xl shadow-lg ${cardBg} h-fit`}>
            <h3 className={`text-xl font-bold mb-4 ${text}`}>
              Payment Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className={lightText}>Total Items</span>
                <span className={text}>{cartItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Price</span>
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

              <hr
                className={`my-3 ${
                  isDark ? "border-slate-700" : "border-slate-300"
                }`}
              />

              <div className="flex justify-between font-bold text-lg">
                <span className={text}>Total Pay</span>
                <span className={text}>₹{finalAmount}</span>
              </div>

              <p className="text-green-500 text-sm mt-3 font-semibold">
                You will save ₹{discount} on this order 🎉
              </p>
            </div>

            <p className={`${lightText} text-xs mt-5`}>
              Safe and Secure Payments • Easy returns • 100% authentic products
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
