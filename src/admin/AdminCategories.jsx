import React, { useState } from "react";
import { useData } from "../context/DataContext";

function AdminCategories({ isDark }) {
  const { categories, addCategory, updateCategory, deleteCategory } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "",
    items: "",
    badge: "",
    filterKey: "",
  });

  const textMuted = isDark ? "text-slate-500" : "text-slate-400";

  const handleDelete = (id) => {
    if (window.confirm("Are you sure? Deleting a category might affect product filtering.")) {
      deleteCategory(id);
    }
  };

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setFormData({ name: "", items: "0+ Items", badge: "", filterKey: "" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCategory(cat);
    setFormData({ ...cat });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCategory) {
      updateCategory(editingCategory.id, formData);
    } else {
      addCategory(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* HEADER ACTIONS */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
           <h2 className="text-3xl font-black tracking-tighter">Collections</h2>
           <p className={`text-sm font-bold ${textMuted}`}>Organize your products with ease</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="btn-premium px-8 py-3 whitespace-nowrap shadow-lg shadow-emerald-500/20"
        >
          + Add Category
        </button>
      </div>

      {/* TABLE SECTION */}
      <div className="glass-card p-8 rounded-[2.5rem] shadow-2xl overflow-hidden border-white/20 dark:border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-separate border-spacing-y-4">
            <thead className={`text-[10px] font-black uppercase tracking-[0.2em] ${textMuted}`}>
              <tr>
                <th className="pb-2 px-6">Identity</th>
                <th className="pb-2 px-6">Filter Handle</th>
                <th className="pb-2 px-6">Highlights</th>
                <th className="pb-2 px-6">Availability</th>
                <th className="pb-2 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} className="group cursor-pointer">
                  <td className="py-5 px-6 bg-slate-500/5 first:rounded-l-2xl group-hover:bg-emerald-500/10 transition-colors">
                     <span className="font-black text-lg tracking-tight">{cat.name}</span>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 font-mono text-[10px] font-black group-hover:bg-emerald-500/10 transition-colors uppercase tracking-widest text-emerald-500/80">{cat.filterKey}</td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                     <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                       {cat.badge || "Standard"}
                     </span>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                     <div className="flex items-center gap-2 font-black text-xs opacity-60">
                         {cat.items}
                     </div>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 last:rounded-r-2xl text-right group-hover:bg-emerald-500/10 transition-colors">
                     <div className="flex justify-end gap-3 text-lg">
                        <button 
                          onClick={() => handleOpenEdit(cat)} 
                          className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-md hover:bg-emerald-500 hover:text-white transition-all active:scale-90"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleDelete(cat.id)} 
                          className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-md hover:bg-red-500 hover:text-white transition-all active:scale-90"
                        >
                          🗑️
                        </button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass-card rounded-[3rem] p-10 w-full max-w-xl shadow-2xl border-white/20 dark:border-white/5 animate-in zoom-in slide-in-from-bottom-8 duration-500">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-3xl font-black tracking-tighter">{editingCategory ? "Update Group" : "New Collection"}</h3>
               <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-full glass flex items-center justify-center font-bold hover:bg-red-500/10 hover:text-red-500 transition-colors">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Display Name</label>
                <input required type="text" placeholder="e.g. Exotic Fruits" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-6 py-4 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">System Handle (Filter Key)</label>
                <input required type="text" placeholder="e.g. exotic-fruits" value={formData.filterKey} onChange={(e) => setFormData({...formData, filterKey: e.target.value})} className="w-full px-6 py-4 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold font-mono text-emerald-500" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Promo Badge</label>
                  <input type="text" placeholder="HOT, NEW, etc." value={formData.badge} onChange={(e) => setFormData({...formData, badge: e.target.value})} className="w-full px-6 py-4 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Item Count Label</label>
                  <input type="text" placeholder="e.g. 50+ Items" value={formData.items} onChange={(e) => setFormData({...formData, items: e.target.value})} className="w-full px-6 py-4 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold" />
                </div>
              </div>
              
              <div className="flex gap-4 pt-6">
                 <button type="submit" className="flex-1 btn-premium py-5 text-lg shadow-xl shadow-emerald-500/20">
                   {editingCategory ? "Apply Changes" : "Confirm Category"}
                 </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
