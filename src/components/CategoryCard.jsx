import React from "react";

function CategoryCard({ category, isDark, isSelected, onSelect, onSeeAll }) {
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  return (
    <div
      onClick={onSelect}
      className={`glass-card p-8 rounded-[2.5rem] cursor-pointer group flex flex-col sm:flex-row items-center justify-between gap-8 transition-all duration-500 ${
        isSelected ? "ring-4 ring-emerald-500/40 border-emerald-500/30 scale-[1.02]" : ""
      }`}
    >
      <div className="text-center sm:text-left flex-1">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[10px] rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-widest shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {category.tag || "Fresh"}
        </span>
        
        <h3 className={`text-3xl font-black mt-4 tracking-tighter ${text}`}>
          {category.name}
        </h3>
        
        <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
          <p className={`${lightText} text-sm font-bold opacity-70`}>{category.items}+ Items Available</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSeeAll();
            }}
            className="group/btn text-emerald-500 text-sm font-black uppercase tracking-tighter hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            Explore <span className="text-lg group-hover/btn:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>

      <div className="relative group-hover:scale-110 transition-transform duration-700">
         <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full scale-75 opacity-0 group-hover:opacity-100 transition-opacity"></div>
         <img
           src={category.image}
           alt={category.name}
           className="relative z-10 w-32 h-32 object-contain drop-shadow-2xl"
         />
      </div>
    </div>
  );
}

export default CategoryCard;
