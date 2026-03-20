import React, { useState } from "react";

function AdminLayout({ isDark, setIsDark, children, currentTab, setCurrentTab, onExitAdmin }) {
  const bg = isDark ? "bg-mesh-dark" : "bg-mesh-light";
  const sidebarWidth = "w-72";

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "orders", label: "Orders", icon: "📦" },
    { id: "products", label: "Products", icon: "🛍️" },
    { id: "categories", label: "Categories", icon: "🏷️" },
    { id: "users", label: "Users", icon: "👥" },
    { id: "reviews", label: "Reviews", icon: "⭐" },
  ];

  return (
    <div className={`flex min-h-screen ${bg} ${isDark ? "text-slate-100" : "text-slate-900"} transition-colors duration-500 font-['Outfit']`}>
      {/* SIDEBAR */}
      <aside className={`fixed top-4 left-4 bottom-4 ${sidebarWidth} glass rounded-[2.5rem] border border-white/20 dark:border-white/5 flex flex-col p-6 shadow-2xl z-50`}>
        {/* LOGO */}
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-emerald-500/30">
            G
          </div>
          <h1 className="text-2xl font-black tracking-tighter">
            Gr<span className="text-emerald-500">O</span>cify <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-md ml-1">ADMIN</span>
          </h1>
        </div>

        {/* NAV */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
             <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 group ${
                  currentTab === item.id 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-[1.02]" 
                  : "hover:bg-emerald-500/10 text-slate-500 dark:text-slate-400 hover:text-emerald-500"
                }`}
             >
                <span className={`text-xl transition-transform group-hover:scale-110 ${currentTab === item.id ? "scale-110" : ""}`}>{item.icon}</span>
                <span className="tracking-tight">{item.label}</span>
             </button>
          ))}
        </nav>

        {/* BOTTOM ACTION */}
        <div className="pt-6 border-t border-slate-500/10 space-y-3">
           <button 
             onClick={() => setIsDark(!isDark)}
             className="w-full flex items-center gap-4 px-5 py-3 rounded-2xl font-bold glass-card border-none hover:bg-emerald-500/5 shadow-none"
           >
              <span>{isDark ? "☀️" : "🌙"}</span>
              <span className="text-sm">{isDark ? "Light Mode" : "Dark Mode"}</span>
           </button>
           <button 
             onClick={onExitAdmin} 
             className="w-full flex items-center gap-4 px-5 py-3 rounded-2xl font-bold text-red-500 hover:bg-red-500/10 transition-colors"
           >
              <span>🚪</span>
              <span className="text-sm">Log Out</span>
           </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className={`flex-1 ml-80 p-8 pb-16`}>
        {/* TOP BAR */}
        <header className="flex justify-between items-center mb-10">
           <div className="space-y-1">
              <p className="text-xs font-black text-emerald-500 uppercase tracking-[0.3em]">Management Portal</p>
              <h2 className="text-4xl font-black tracking-tighter capitalize">
                {currentTab.replace('-', ' ')}
              </h2>
           </div>

           <div className="flex items-center gap-4 px-6 py-3 glass rounded-2xl shadow-lg border-white/20">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center font-black text-xs">
                AD
              </div>
              <div className="hidden sm:block">
                 <p className="text-xs font-black dark:text-slate-100">Super Admin</p>
                 <p className="text-[10px] text-slate-500 font-bold">admin@grocify.com</p>
              </div>
           </div>
        </header>

        {/* CONTENT */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
           {children}
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
