import React from "react";
import { useData } from "../context/DataContext";
import ProductCard from "./ProductCard";

function Products({ isDark, onAddToCart, selectedCategory }) {
  const headingColor = isDark ? "text-slate-100" : "text-slate-900";
  const subTextColor = isDark ? "text-slate-300" : "text-slate-600";

  const { products } = useData();

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  // Heading subtitle me info
  const subtitleText = selectedCategory
    ? `Showing ${selectedCategory} products`
    : "Fresh fruits, veggies, dairy and meat delivered in minutes.";

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div className="space-y-2">
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tighter ${headingColor}`}>
            Our <span className="text-gradient">Featured</span> Items
          </h2>
          <p className={`text-lg font-medium opacity-70 ${subTextColor}`}>
            {subtitleText}
          </p>
        </div>
        <button className="hidden sm:inline-flex btn-premium items-center gap-2">
          View All Collection <span>→</span>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            category={item.category}
            price={item.price}
            image={item.image}
            onAddToCart={() => onAddToCart(item)}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;
