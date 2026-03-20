import React from "react";

function CartDrawer({ isOpen, items, onClose }) {
  if (!isOpen) return null;

  const itemCount = items.length;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-300">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* drawer */}
      <div className="w-96 max-w-[90vw] h-full glass backdrop-blur-3xl border-l border-white/20 dark:border-white/5 p-8 shadow-2xl relative animate-in slide-in-from-right duration-500 overflow-hidden flex flex-col">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -z-10"></div>
        
        <div className="flex items-center justify-between mb-10">
          <div className="space-y-1">
             <h2 className="text-3xl font-black tracking-tighter">Your Haul</h2>
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 uppercase">Selected Luxuries</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full glass flex items-center justify-center font-bold hover:bg-red-500/10 hover:text-red-500 transition-all active:scale-90"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          {itemCount === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
               <span className="text-6xl">🛒</span>
               <p className="font-black tracking-tight text-xl">Your cart is silent.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-5 p-4 rounded-3xl glass-card border-none hover:bg-white/10 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 p-2 shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-lg tracking-tight line-clamp-1">{item.name}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">{item.category}</p>
                    <p className="font-black text-emerald-500 mt-1">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom summary */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-black uppercase tracking-widest text-slate-500">Cumulative items:</span>
            <span className="text-2xl font-black tracking-tighter">{itemCount}</span>
          </div>
          <button className="btn-premium w-full py-5 text-lg shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
