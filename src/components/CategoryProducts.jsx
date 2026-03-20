import React from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

function CategoryProducts({ isDark, categoryName, onBack, onAddToCart }) {
  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const text = isDark ? "text-slate-100" : "text-slate-900";
  const lightText = isDark ? "text-slate-300" : "text-slate-600";

  // Filter products by category
  const filteredProducts =
    categoryName === "all"
      ? products
      : products.filter(
        (item) => item.category.toLowerCase() === categoryName.toLowerCase()
      );

  return (
    <div className={`${bg} min-h-screen px-4 py-8`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className={`text-3xl font-bold ${text}`}>
              {categoryName === "all"
                ? "All Products"
                : `${categoryName} Products`}
            </h2>
            <p className={`text-sm mt-2 ${lightText}`}>
              Showing {filteredProducts.length} items
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold"
          >
            ⬅ Back
          </button>
        </div>

        {/* Products */}
        {filteredProducts.length === 0 ? (
          <div className="text-center mt-20">
            <h3 className={`text-xl font-bold ${text}`}>
              No products found 😢
            </h3>
            <p className={`${lightText} mt-2`}>
              This category has no products right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.category}
                price={product.price}
                image={product.image}
                onAddToCart={() => onAddToCart(product)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryProducts;
