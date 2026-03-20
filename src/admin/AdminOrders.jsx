import React, { useState } from "react";
import { useData } from "../context/DataContext";

function AdminOrders({ isDark }) {
  const { orders, updateOrderStatus, deleteOrder } = useData();
  const [searchTerm, setSearchTerm] = useState("");

  const handleUpdateStatus = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      deleteOrder(id);
    }
  };

  const filteredOrders = orders.filter(order => 
    order.id.toString().includes(searchTerm) || 
    (order.user?.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const textMuted = isDark ? "text-slate-500" : "text-slate-400";

  return (
    <div className="space-y-8">
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
           <h2 className="text-3xl font-black tracking-tighter">Order Flow</h2>
           <p className={`text-sm font-bold ${textMuted}`}>Track and manage customer transactions</p>
        </div>
        
        <div className="relative w-full md:w-80">
           <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40">🔍</span>
           <input 
             type="text" 
             placeholder="Search orders..." 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full pl-12 pr-4 py-3 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold text-sm"
           />
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="glass-card p-8 rounded-[2.5rem] shadow-2xl overflow-hidden border-white/20 dark:border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-separate border-spacing-y-4">
            <thead className={`text-[10px] font-black uppercase tracking-[0.2em] ${textMuted}`}>
              <tr>
                <th className="pb-2 px-6">Order ID</th>
                <th className="pb-2 px-6">Timestamp</th>
                <th className="pb-2 px-6">Customer</th>
                <th className="pb-2 px-6">Amount</th>
                <th className="pb-2 px-6 text-center">Protocol</th>
                <th className="pb-2 px-6 text-center">Status</th>
                <th className="pb-2 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-500 font-bold italic">No matching orders found. 📦</td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="group cursor-pointer">
                    <td className="py-5 px-6 bg-slate-500/5 first:rounded-l-2xl font-mono font-black text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">#{order.id.toString().slice(-6)}</td>
                    <td className="py-5 px-6 bg-slate-500/5 font-bold opacity-60 group-hover:bg-emerald-500/10 transition-colors">{order.date?.split(',')[0] || "Today"}</td>
                    <td className="py-5 px-6 bg-slate-500/5 font-black group-hover:bg-emerald-500/10 transition-colors">{order.user?.name || "Guest"}</td>
                    <td className="py-5 px-6 bg-slate-500/5 font-black text-lg text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">₹{order.total}</td>
                    <td className="py-5 px-6 bg-slate-500/5 text-center group-hover:bg-emerald-500/10 transition-colors">
                       <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${order.paymentMethod === 'cod' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'}`}>
                         {order.paymentMethod?.toUpperCase() || "N/A"}
                       </span>
                    </td>
                    <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                      <select 
                        value={order.status || "Pending"}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className={`w-full px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer border transition-all ${
                          (order.status === "Delivered") ? 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10' : 
                          (order.status === "Shipped") ? 'text-blue-500 border-blue-500/30 bg-blue-500/10' : 
                          'text-amber-500 border-amber-500/30 bg-amber-500/10'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="py-5 px-6 bg-slate-500/5 last:rounded-r-2xl text-right group-hover:bg-emerald-500/10 transition-colors">
                      <button 
                        onClick={() => handleDelete(order.id)} 
                        className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-md hover:bg-red-500 hover:text-white transition-all active:scale-90"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminOrders;
