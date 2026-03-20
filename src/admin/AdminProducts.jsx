import React, { useState } from "react";
import { useData } from "../context/DataContext";

function AdminProducts({ isDark }) {
  const { products, addProduct, updateProduct, deleteProduct, categories } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "Fruits",
    priceValue: "",
    stock: "",
    price: "", // e.g., "₹40 / kg"
  });

  const cardBg = isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const trHover = isDark ? "hover:bg-slate-800/50" : "hover:bg-slate-50";

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({ name: "", category: "Fruits", priceValue: "", stock: "", price: "" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      priceValue: Number(formData.priceValue),
      stock: Number(formData.stock),
      price: formData.price || `₹${formData.priceValue} / unit`
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className={`p-6 rounded-2xl border ${cardBg} shadow-sm relative`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Inventory</h2>
        <div className="flex gap-3">
           <input 
             type="text" 
             placeholder="Search products..." 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className={`px-4 py-2 rounded-lg border outline-none w-full md:w-64 ${isDark ? "bg-slate-950 border-slate-700 focus:border-emerald-500" : "bg-slate-100 border-slate-300 focus:border-emerald-500"}`}
           />
           <button 
             onClick={handleOpenAdd}
             className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg font-bold shadow-md transition whitespace-nowrap"
           >
             + Add Product
           </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className={`border-b ${isDark ? "border-slate-800 text-slate-400" : "border-slate-200 text-slate-500"}`}>
            <tr>
              <th className="pb-3 px-4 font-semibold">ID</th>
              <th className="pb-3 px-4 font-semibold">Product Name</th>
              <th className="pb-3 px-4 font-semibold">Category</th>
              <th className="pb-3 px-4 font-semibold">Price</th>
              <th className="pb-3 px-4 font-semibold">Stock</th>
              <th className="pb-3 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className={`border-b transition-colors ${isDark ? "border-slate-800" : "border-slate-100"} ${trHover}`}>
                <td className="py-4 px-4 font-mono text-slate-500">#{product.id.toString().slice(-4)}</td>
                <td className="py-4 px-4 font-bold">{product.name}</td>
                <td className="py-4 px-4">
                   <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-500/10 text-slate-500 dark:text-slate-300">
                     {product.category}
                   </span>
                </td>
                <td className="py-4 px-4 font-bold text-emerald-500">₹{product.priceValue}</td>
                <td className="py-4 px-4">
                   {product.stock > 10 ? (
                      <span className="text-emerald-500 font-bold">{product.stock} in stock</span>
                   ) : product.stock > 0 ? (
                      <span className="text-amber-500 font-bold">Low stock ({product.stock})</span>
                   ) : (
                      <span className="text-red-500 font-bold">Out of stock</span>
                   )}
                </td>
                <td className="py-4 px-4 text-right">
                   <div className="flex justify-end gap-2 text-lg">
                      <button 
                        onClick={() => handleOpenEdit(product)}
                        className="p-2 rounded hover:bg-emerald-500/10 hover:text-emerald-500 transition cursor-pointer" title="Edit"
                      >
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="p-2 rounded hover:bg-red-500/10 hover:text-red-500 transition cursor-pointer" title="Delete">
                        🗑️
                      </button>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className={`${cardBg} rounded-2xl p-8 w-full max-w-md shadow-2xl transition-all border animate-in fade-in zoom-in duration-200`}>
            <h3 className="text-xl font-bold mb-6">{editingProduct ? "Edit Product" : "Add New Product"}</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Product Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border outline-none ${isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className={`w-full px-4 py-2 rounded-lg border outline-none ${isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.filterKey}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Price (₹)</label>
                  <input 
                    required
                    type="number" 
                    value={formData.priceValue}
                    onChange={(e) => setFormData({...formData, priceValue: e.target.value})}
                    className={`w-full px-4 py-2 rounded-lg border outline-none ${isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Stock</label>
                  <input 
                    required
                    type="number" 
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    className={`w-full px-4 py-2 rounded-lg border outline-none ${isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Price Unit</label>
                  <input 
                    placeholder="e.g. ₹50 / kg"
                    type="text" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className={`w-full px-4 py-2 rounded-lg border outline-none ${isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"}`}
                  />
                </div>
              </div>
              
              <div className="flex gap-4 mt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition"
                >
                  {editingProduct ? "Update" : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
