import React, { useState } from "react";
import { useData } from "../context/DataContext";

function AdminReviews({ isDark }) {
  const { reviews, deleteReview, updateReview } = useData();
  const [editingReview, setEditingReview] = useState(null);

  const textMuted = isDark ? "text-slate-500" : "text-slate-400";

  const handleDelete = (id) => {
    if (window.confirm("Remove this review?")) {
      deleteReview(id);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateReview(editingReview.id, editingReview);
    setEditingReview(null);
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="space-y-1">
         <h2 className="text-3xl font-black tracking-tighter">Site Reputation</h2>
         <p className={`text-sm font-bold ${textMuted}`}>Customer testimonials and service ratings</p>
      </div>

      {/* TABLE SECTION */}
      <div className="glass-card p-8 rounded-[2.5rem] shadow-2xl overflow-hidden border-white/20 dark:border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-separate border-spacing-y-4">
            <thead className={`text-[10px] font-black uppercase tracking-[0.2em] ${textMuted}`}>
              <tr>
                <th className="pb-2 px-6">Reviewer</th>
                <th className="pb-2 px-6">Rating Score</th>
                <th className="pb-2 px-6">Customer Feedback</th>
                <th className="pb-2 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((rev) => (
                <tr key={rev.id} className="group cursor-pointer">
                  <td className="py-5 px-6 bg-slate-500/5 first:rounded-l-2xl group-hover:bg-emerald-500/10 transition-colors">
                     <span className="font-black text-lg tracking-tight">{rev.name}</span>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                     <div className="flex text-amber-500 drop-shadow-sm">
                        {"★".repeat(rev.rating)}{"☆".repeat(5-rev.rating)}
                     </div>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 group-hover:bg-emerald-500/10 transition-colors">
                     <p className="text-sm font-bold opacity-60 line-clamp-1 max-w-md">{rev.text}</p>
                  </td>
                  <td className="py-5 px-6 bg-slate-500/5 last:rounded-r-2xl text-right group-hover:bg-emerald-500/10 transition-colors">
                     <div className="flex justify-end gap-3">
                        <button 
                          onClick={() => setEditingReview(rev)} 
                          className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-sm shadow-md hover:bg-emerald-500 hover:text-white transition-all active:scale-90"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleDelete(rev.id)} 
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

      {editingReview && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
           <div className="glass-card rounded-[3rem] p-10 w-full max-w-xl shadow-2xl border-white/20 dark:border-white/5 animate-in zoom-in slide-in-from-bottom-8 duration-500">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-black tracking-tighter">Edit Feedback</h3>
                <button onClick={() => setEditingReview(null)} className="w-10 h-10 rounded-full glass flex items-center justify-center font-bold hover:bg-red-500/10 hover:text-red-500 transition-colors">✕</button>
             </div>

             <form onSubmit={handleUpdate} className="space-y-6">
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">Review Text</label>
                 <textarea required rows="4" value={editingReview.text} onChange={(e) => setEditingReview({...editingReview, text: e.target.value})} className="w-full px-6 py-4 rounded-2xl glass border-none outline-none focus:ring-2 ring-emerald-500/50 transition-all font-bold leading-relaxed" />
               </div>
               <div className="flex gap-4 pt-6">
                  <button type="submit" className="flex-1 btn-premium py-5 text-lg shadow-xl shadow-emerald-500/20">
                    Apply Refinement
                  </button>
               </div>
             </form>
           </div>
         </div>
      )}
    </div>
  );
}

export default AdminReviews;
