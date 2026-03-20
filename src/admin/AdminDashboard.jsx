import React from "react";
import { useData } from "../context/DataContext";

function AdminDashboard({ isDark }) {
  const { orders, products, users, reviews } = useData();

  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const recentOrders = orders.slice(0, 5);

  const cardBg = isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const textMuted = isDark ? "text-slate-400" : "text-slate-500";

  const statCards = [
    { title: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: "💰", color: "text-emerald-500", bgIcon: "bg-emerald-500/10" },
    { title: "Total Orders", value: orders.length, icon: "📦", color: "text-blue-500", bgIcon: "bg-blue-500/10" },
    { title: "Products", value: products.length, icon: "🍎", color: "text-orange-500", bgIcon: "bg-orange-500/10" },
    { title: "Active Users", value: users.length, icon: "👥", color: "text-purple-500", bgIcon: "bg-purple-500/10" },
  ];

  return (
    <div className="space-y-10">
      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statCards.map((stat, i) => (
          <div key={i} className={`p-8 rounded-[2rem] glass-card flex items-center justify-between group transition-all duration-300 hover:scale-[1.02]`}>
            <div>
              <p className={`text-xs font-black uppercase tracking-[0.2em] mb-2 ${textMuted}`}>{stat.title}</p>
              <h3 className="text-4xl font-black tracking-tighter">{stat.value}</h3>
            </div>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg transition-transform group-hover:rotate-12 ${stat.bgIcon} ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* RECENT ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* RECENT ORDERS TABLE */}
        <div className={`col-span-2 p-8 rounded-[2.5rem] glass-card shadow-2xl`}>
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
               <h3 className="text-2xl font-black tracking-tighter">Recent Orders</h3>
               <p className="text-xs text-slate-500 font-bold">Latest transactions across your store</p>
            </div>
            <button className="px-5 py-2 glass rounded-xl text-sm font-black text-emerald-500 uppercase tracking-tighter hover:bg-emerald-500/5">View All</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-separate border-spacing-y-4">
              <thead className={`text-xs font-black uppercase tracking-[0.2em] ${textMuted}`}>
                <tr>
                  <th className="pb-2 px-4 uppercase">Order ID</th>
                  <th className="pb-2 px-4 uppercase">Customer</th>
                  <th className="pb-2 px-4 uppercase text-center">Amount</th>
                  <th className="pb-2 px-4 uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-12 text-center text-slate-500 font-bold italic">No orders yet... but magic is coming! 🍎</td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="group cursor-pointer">
                      <td className="py-5 px-5 bg-slate-500/5 first:rounded-l-2xl font-mono font-black text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">#{order.id.toString().slice(-6)}</td>
                      <td className="py-5 px-5 bg-slate-500/5 font-black group-hover:bg-emerald-500/10 transition-colors">{order.user?.name || "Guest"}</td>
                      <td className="py-5 px-5 bg-slate-500/5 text-center font-black text-lg group-hover:bg-emerald-500/10 transition-colors">₹{order.total}</td>
                      <td className="py-5 px-5 bg-slate-500/5 last:rounded-r-2xl text-right group-hover:bg-emerald-500/10 transition-colors">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          (order.status === "Delivered") ? 'text-emerald-500 bg-emerald-500/10 border border-emerald-500/20' : 
                          (order.status === "Shipped") ? 'text-blue-500 bg-blue-500/10 border border-blue-500/20' : 
                          'text-amber-500 bg-amber-500/10 border border-amber-500/20'
                        }`}>
                          {order.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* TOP PRODUCTS / ANALYTICS */}
        <div className={`p-8 rounded-[2.5rem] glass-card shadow-2xl flex flex-col`}>
           <h3 className="text-2xl font-black tracking-tighter mb-2">Performance</h3>
           <p className="text-xs text-slate-500 font-bold mb-8">Site traffic and projections</p>
           
           <div className={`flex-1 rounded-3xl flex items-center justify-center border-2 border-dashed ${isDark ? "border-slate-800 bg-slate-900/40" : "border-slate-200 bg-slate-50/50"} `}>
              <div className="text-center p-6 grayscale opacity-40 group hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                 <span className="text-6xl block transform group-hover:scale-125 transition-transform">📊</span>
                 <p className={`mt-4 text-xs font-black uppercase tracking-[0.2em] ${textMuted}`}>Insights Arriving Soon</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
