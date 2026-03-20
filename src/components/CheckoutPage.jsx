import React, { useState, useEffect } from "react";

function CheckoutPage({
  isDark,
  cartItems,
  user,
  address,
  setAddress,
  onBack,
  onProceed,
}) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    city: "",
    state: "",
    pincode: "",
    addressLine: "",
  });

  useEffect(() => {
    if (address) {
      setForm(address);
    }
  }, [address]);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.priceValue || 0),
    0
  );

  const handleSave = () => {
    if (!form.fullName || !form.mobile || !form.city || !form.pincode || !form.addressLine) {
      alert("Please fill all required fields!");
      return;
    }

    setAddress(form);
    setIsEditing(false);
    alert("Address Saved Successfully!");
  };

  return (
    <div className={`${bg} min-h-screen px-4 py-8`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-3xl font-bold ${text}`}>Checkout</h2>

          <button
            onClick={onBack}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Address */}
          <div className={`md:col-span-2 p-6 rounded-2xl shadow-lg ${cardBg}`}>
            <h3 className={`text-xl font-bold mb-4 ${text}`}>Delivery Address</h3>

            {/* If address exists and not editing */}
            {address && !isEditing ? (
              <div className="space-y-2">
                <p className={`${text} font-semibold`}>
                  {address.fullName} ({address.mobile})
                </p>

                <p className={`${lightText}`}>
                  {address.addressLine}, {address.city}, {address.state} -{" "}
                  {address.pincode}
                </p>

                <button
                  onClick={() => setIsEditing(true)}
                  className="mt-4 px-5 py-2 rounded-xl border border-emerald-400 text-emerald-400 hover:bg-emerald-500 hover:text-white transition font-semibold"
                >
                  ✏ Edit Address
                </button>
              </div>
            ) : (
              <>
                {/* Form */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900"
                  />

                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900"
                  />

                  <input
                    type="text"
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900"
                  />

                  <input
                    type="text"
                    placeholder="State"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900"
                  />

                  <input
                    type="text"
                    placeholder="Pincode"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900"
                  />

                  <input
                    type="text"
                    placeholder="Address Line"
                    value={form.addressLine}
                    onChange={(e) =>
                      setForm({ ...form, addressLine: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg outline-none border bg-slate-100 text-slate-900 sm:col-span-2"
                  />
                </div>

                <div className="flex gap-3 mt-5">
                  <button
                    onClick={handleSave}
                    className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold"
                  >
                    Save Address
                  </button>

                  {address && (
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-3 rounded-xl border border-slate-400 text-slate-500 hover:bg-slate-200 font-bold"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className={`p-6 rounded-2xl shadow-lg ${cardBg} h-fit`}>
            <h3 className={`text-xl font-bold mb-4 ${text}`}>Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className={lightText}>Items</span>
                <span className={text}>{cartItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span className={lightText}>Total Price</span>
                <span className={text}>₹{totalPrice}</span>
              </div>

              <hr className="border-slate-400 my-3" />

              <button
                onClick={() => {
                  if (!address) {
                    alert("Please save your address first!");
                    return;
                  }
                  onProceed();
                }}
                className="w-full mt-3 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl text-lg"
              >
                Proceed to Payment
              </button>

              <p className={`${lightText} text-xs mt-4`}>
                Safe checkout • Secure payments • Fast delivery
              </p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="mt-6 text-sm text-center text-slate-500">
          Logged in as: <span className="font-semibold">{user?.email || user?.mobile}</span>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
