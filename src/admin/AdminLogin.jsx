import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin({ isDark, onAdminLogin }) {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "admin123") {
      onAdminLogin(); // App.jsx will trigger redirect
    } else {
      alert("Invalid password! (hint: admin123)");
    }
  };

  const bgTheme = isDark ? "bg-mesh-dark text-slate-100" : "bg-mesh-light text-slate-900";

  return (
    <div className={`min-h-screen flex items-center justify-center ${bgTheme}`}>
       <div className="absolute inset-0 bg-black/10 dark:bg-black/40 backdrop-blur-sm z-0"></div>
       
       <div className="z-10 w-full max-w-md p-8 glass rounded-3xl text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl text-white shadow-emerald-500/50 shadow-lg mb-4">
             G
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Admin Gateway</h2>
          <p className={`${isDark ? "text-slate-300" : "text-slate-600"}`}>Secure access required to manage the store.</p>
          
          <form onSubmit={handleLogin} className="space-y-4 pt-4">
            <input 
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-5 py-4 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-mono text-center tracking-widest ${isDark ? "bg-slate-900/80 text-white" : "bg-white/80 text-slate-900"}`}
            />
            <button
               type="submit"
               className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-emerald-500/20"
            >
              Authenticate →
            </button>
          </form>

          <div className="pt-6">
             <button onClick={() => navigate("/")} className="text-sm font-semibold hover:text-emerald-500 transition underline underline-offset-4">
               ← Return to Main Store
             </button>
          </div>
       </div>
    </div>
  );
}

export default AdminLogin;
