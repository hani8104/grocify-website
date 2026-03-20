import React from "react";
import basket from "../assets/basket.png"; // apna logo image use kar sakte ho

function Footer() {
  return (
    <footer id="footer" className="relative mt-24 pb-12 pt-24 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 relative z-10">
        {/* LOGO + DESCRIPTION */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img src={basket} className="w-12 drop-shadow-2xl" alt="logo" />
            <h2 className="text-3xl font-black tracking-tighter">
              <span className="text-slate-900 dark:text-white">Gr</span>
              <span className="text-emerald-500">O</span>
              <span className="text-slate-900 dark:text-white">Cify</span>
            </h2>
          </div>
          <p className="text-base font-bold text-slate-500 leading-relaxed">
            Revolutionizing the grocery experience with handpicked organic freshness 
            delivered at lightning speed.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500 mb-8">Navigation</h3>
          <ul className="space-y-4 font-bold text-slate-500 dark:text-slate-400">
            <li><a href="#home" className="hover:text-emerald-500 transition-colors">Home Base</a></li>
            <li><a href="#categories" className="hover:text-emerald-500 transition-colors">Fresh Categories</a></li>
            <li><a href="#products" className="hover:text-emerald-500 transition-colors">Curated Catalog</a></li>
            <li><a href="#process" className="hover:text-emerald-500 transition-colors">The Protocol</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500 mb-8">Client Service</h3>
          <ul className="space-y-4 font-bold text-slate-500 dark:text-slate-400">
            <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Direct Support</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Intelligence Hub (FAQ)</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Legal Framework</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Shield</a></li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500 mb-8">Connect</h3>
            <div className="space-y-3 font-bold text-slate-500 dark:text-slate-400">
              <p className="flex items-center gap-3">📍 <span className="text-slate-900 dark:text-white">Jaipur HQ, India</span></p>
              <p className="flex items-center gap-3">☎ <span className="text-slate-900 dark:text-white">+91 LUX-GROCIFY</span></p>
              <p className="flex items-center gap-3">✉ <span className="text-slate-900 dark:text-white">concierge@grocify.vip</span></p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/hani8104/grocify-website" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl glass flex items-center justify-center cursor-pointer hover:bg-emerald-500/10 hover:scale-110 transition-all text-lg shadow-sm"
              title="GitHub Repository"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
              <span key={i} className="w-10 h-10 rounded-xl glass flex items-center justify-center cursor-pointer hover:bg-emerald-500/10 hover:scale-110 transition-all text-lg shadow-sm">
                {icon}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          © {new Date().getFullYear()} Grocify ecosystem. All Rights Reserved.
        </p>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
          Designed for Excellence
        </p>
      </div>
    </footer>
  );
}

export default Footer;
