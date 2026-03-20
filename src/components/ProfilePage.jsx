import React from "react";

function ProfilePage({ isDark, user, onBack, onViewBill }) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  const orders = JSON.parse(localStorage.getItem("grocifyOrders")) || [];

  return (
    <div className={`${bg} min-h-screen px-4 py-8`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-3xl font-bold ${text}`}>My Profile</h2>

          <button
            onClick={onBack}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        {/* User Details */}
        <div className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
          <h3 className={`text-xl font-bold ${text}`}>User Information</h3>

          <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
            <p className={lightText}>
              Name: <span className={`${text} font-semibold`}>{user?.name}</span>
            </p>

            <p className={lightText}>
              Email:{" "}
              <span className={`${text} font-semibold`}>
                {user?.email || "Not Available"}
              </span>
            </p>

            <p className={lightText}>
              Mobile:{" "}
              <span className={`${text} font-semibold`}>
                {user?.mobile || "Not Available"}
              </span>
            </p>

            <p className={lightText}>
              Total Orders:{" "}
              <span className="text-emerald-500 font-bold">{orders.length}</span>
            </p>
          </div>
        </div>

        {/* Orders */}
        <div className="mt-10">
          <h3 className={`text-2xl font-bold mb-5 ${text}`}>
            Order History
          </h3>

          {orders.length === 0 ? (
            <div className={`p-10 rounded-2xl shadow-lg ${cardBg} text-center`}>
              <h2 className={`text-xl font-bold ${text}`}>
                No Orders Found 😢
              </h2>
              <p className={`${lightText} mt-2`}>
                You haven’t placed any orders yet.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`p-6 rounded-2xl shadow-lg ${cardBg}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className={`${text} font-bold text-lg`}>
                        Order ID: <span className="text-emerald-500">#{order.id}</span>
                      </p>

                      <p className={`${lightText} text-sm mt-1`}>
                        Date: {order.date}
                      </p>

                      <p className={`${lightText} text-sm mt-1`}>
                        Items:{" "}
                        <span className="text-emerald-500 font-bold">
                          {order.items.length}
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-green-500 font-bold text-lg">
                        ₹{order.finalAmount || order.total}
                      </p>

                      <p className="text-xs mt-1 text-slate-300">
                        Status:{" "}
                        <span className="text-green-500 font-semibold">
                          {order.status}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Preview Items */}
                  <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 border border-slate-700/40 rounded-xl p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-contain"
                        />
                        <div>
                          <p className={`text-sm font-semibold ${text}`}>
                            {item.name}
                          </p>
                          <p className="text-xs text-emerald-500">
                            ₹{item.priceValue}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.items.length > 3 && (
                    <p className="text-xs text-slate-300 mt-2">
                      + {order.items.length - 3} more items...
                    </p>
                  )}

                  {/* Button */}
                  <button
                    onClick={() => onViewBill(order)}
                    className="mt-5 px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
                  >
                    View Bill / Invoice 🧾
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
