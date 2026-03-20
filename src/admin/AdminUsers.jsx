import React from "react";
import { useData } from "../context/DataContext";

function AdminUsers({ isDark }) {
  const { users, deleteUser } = useData();

  const textMuted = isDark ? "text-slate-500" : "text-slate-400";

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this user?")) {
      deleteUser(id);
    }
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="space-y-1">
         <h2 className="text-3xl font-black tracking-tighter">User Directory</h2>
         <p className={`text-sm font-bold ${textMuted}`}>Overview of registered accounts and roles</p>
      </div>

      {/* TABLE SECTION */}
      <div className="glass-card p-8 rounded-[2.5rem] shadow-2xl overflow-hidden border-white/20 dark:border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-separate border-spacing-y-4">
            <thead className={`text-[10px] font-black uppercase tracking-[0.2em] ${textMuted}`}>
              <tr>
                <th className="pb-2 px-6">System ID</th>
                <th className="pb-2 px-6">User Details</th>
                <th className="pb-2 px-6">Email Address</th>
                <th className="pb-2 px-6 text-center">Security Role</th>
                <th className="pb-2 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="group cursor-pointer">
                  <td className="py-5 px-6 bg-slate-500/5 first:rounded-l-2xl font-mono font-black text-emerald-500 group-hover:bg-emerald-500/10 transition-colors uppercase tracking-widest text-[10px]">USR_{user.id.toString().padStart(4, '0')}</td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500/20 to-emerald-500/40 flex items-center justify-center font-black text-emerald-600 dark:text-emerald-400">
                           {user.name?.charAt(0) || "U"}
                        </div>
                        <span className="font-black text-lg tracking-tight">{user.name}</span>
                     </div>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 font-bold opacity-60 group-hover:bg-emerald-500/10 transition-colors">{user.email || "guest@grocify.com"}</td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors text-center">
                     <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-purple-500/10 text-purple-600 border border-purple-500/20' : 'bg-blue-500/10 text-blue-600 border border-blue-500/20'}`}>
                       {user.role || "Customer"}
                     </span>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 last:rounded-r-2xl text-right group-hover:bg-emerald-500/10 transition-colors">
                     {user.role !== 'admin' && (
                       <button 
                         onClick={() => handleDelete(user.id)} 
                         className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-md hover:bg-red-500 hover:text-white transition-all active:scale-90"
                       >
                         🗑️
                       </button>
                     )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
