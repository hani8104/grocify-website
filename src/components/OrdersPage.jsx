import React, { useEffect, useState } from "react";

function OrdersPage({ isDark, onBack }) {
  const [orders, setOrders] = useState([]);

  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const cardBg = isDark ? "bg-slate-950" : "bg-white";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("grocifyOrders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div className={`${bg} min-h-screen px-4 py-8`}>
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-4xl font-bold ${text}`}>My Orders</h2>

          <button
            onClick={onBack}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        {orders.length === 0 ? (
          <div className={`p-10 rounded-2xl shadow-lg ${cardBg} text-center`}>
            <h3 className={`text-2xl font-bold ${text}`}>No Orders Found 😢</h3>
            <p className={`${lightText} mt-2`}>
              You have not placed any order yet.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div key={order.id} className={`p-6 rounded-2xl shadow-lg ${cardBg}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className={`text-lg font-bold ${text}`}>
                      Order ID: #{order.id}
                    </h3>
                    <p className={`${lightText} text-sm`}>{order.date}</p>
                  </div>

                  <span className="px-4 py-2 rounded-full bg-green-500 text-white text-sm font-semibold">
                    {order.status}
                  </span>
                </div>

                <hr className={`my-4 ${isDark ? "border-slate-700" : "border-slate-300"}`} />

                <p className={`${text} font-semibold mb-2`}>
                  Items: {order.items.length}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {order.items.slice(0, 4).map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
                      <div>
                        <p className={`${text} text-sm font-semibold`}>{item.name}</p>
                        <p className="text-emerald-500 text-xs">₹{item.priceValue}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className={`mt-4 text-xl font-bold text-emerald-500`}>
                  Total: ₹{order.total}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
