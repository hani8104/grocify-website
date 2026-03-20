import React from "react";

function ProductCard({ name, category, price, image, onAddToCart }) {
  return (
    <div className="glass-card p-5 rounded-[2rem] group relative flex flex-col h-full bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/20 dark:border-white/5 shadow-xl hover:shadow-emerald-500/10 transition-all duration-500">
      {/* IMAGE CONTAINER */}
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100/50 dark:bg-slate-800/50 flex items-center justify-center p-6 mb-4 group-hover:bg-emerald-500/5 transition-colors">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-center shadow-lg hover:text-red-500 transition-colors">
              ❤️
           </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex flex-col">
        <span className="text-[10px] font-black tracking-[0.2em] uppercase text-emerald-500 mb-1 opacity-80">
          {category}
        </span>
        <h3 className="text-lg font-bold leading-tight line-clamp-2 dark:text-slate-100">
          {name}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter">Price per unit</span>
            <span className="text-2xl font-black text-emerald-500 tracking-tight">₹{price}</span>
          </div>
          <button
            onClick={onAddToCart}
            className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-110 hover:shadow-emerald-500/50 active:scale-90 transition-all duration-300"
          >
            <span className="text-2xl font-bold">+</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
