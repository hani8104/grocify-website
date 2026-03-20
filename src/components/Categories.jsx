import React from "react";
import { useData } from "../context/DataContext";
import CategoryCard from "./CategoryCard";

function Categories({ isDark, selectedCategory, onCategorySelect, onSeeAll }) {
  const { categories } = useData();
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  return (
    <div className={`${bg} py-10 px-4`}>
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className={`text-4xl sm:text-5xl font-black tracking-tighter ${text}`}>
              Shop by <span className="text-gradient">Category</span>
            </h2>
            <p className={`text-lg font-medium opacity-70 ${lightText}`}>
               Fresh hand-picked selection curated just for your kitchen.
            </p>
          </div>
          <button
            onClick={() => onSeeAll("all")}
            className="group px-8 py-3 rounded-2xl glass hover:bg-emerald-500/5 transition-all text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-tighter border border-emerald-500/20 shadow-lg"
          >
            View All <span className="inline-block group-hover:translate-x-1 transition-transform ml-1">→</span>
          </button>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isDark={isDark}
              isSelected={selectedCategory === cat.name}
              onSelect={() => onCategorySelect(cat.name)}
              onSeeAll={() => onSeeAll(cat.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Categories;
