import React from "react";
import heroBasket from "../assets/basket.png";

function Hero({ isDark }) {
  const headingColor = isDark ? "text-white" : "text-slate-900";
  const paraColor = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <section className="relative w-full overflow-hidden py-16 px-6 sm:px-12 mt-8 lg:mt-16 rounded-[2.5rem] max-w-7xl mx-auto shadow-2xl">
      {/* Background Graphic Effects */}
      <div className={`absolute inset-0 ${isDark ? "bg-mesh-dark" : "bg-mesh-light"} -z-20`}></div>
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-emerald-500/15 blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-orange-400/10 blur-3xl -z-10 animate-pulse" style={{ animationDelay: "3s" }}></div>

      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 z-10 glass p-10 sm:p-16 rounded-[2.5rem] border border-white/40 dark:border-white/5 shadow-2xl shadow-emerald-500/5">
        
        {/* LEFT TEXT SECTION */}
        <div className="space-y-8 max-w-2xl text-center lg:text-left transition-all duration-700">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-black tracking-widest uppercase shadow-sm">
            <span className="animate-ping w-2 h-2 rounded-full bg-emerald-500"></span>
            100% Organic Quality
          </div>
          
          <h1 className={`text-5xl sm:text-6xl lg:text-8xl font-black leading-[1.1] tracking-tighter ${headingColor}`}>
            Freshly <span className="text-gradient drop-shadow-[0_0_20px_rgba(16,185,129,0.2)]">Organic</span> <br />
            Goods for You
          </h1>
          
          <p className={`${paraColor} text-lg sm:text-xl font-medium max-w-xl mx-auto lg:mx-0 opacity-80 leading-relaxed`}>
            Experience farm-to-door delivery. We bring the highest <br className="hidden sm:block" />
            quality nature has to offer straight to your modern kitchen.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start pt-4">
            <button className="btn-premium flex items-center gap-2 px-10 py-5 text-xl">
              Shop Now <span className="text-2xl">🛍️</span>
            </button>
            <button className="group px-8 py-5 glass hover:bg-emerald-500/5 transition-all text-emerald-600 dark:text-emerald-400 rounded-2xl text-lg font-bold shadow-md hover:-translate-y-1 border border-emerald-500/20">
              View Categories <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Mini Stats Line */}
          <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start pt-8 opacity-60 text-xs font-black tracking-widest uppercase">
             <div className="flex items-center gap-2">⭐ 4.9/5 RATING</div>
             <div className="h-4 w-[1px] bg-slate-500/30 hidden sm:block"></div>
             <div className="flex items-center gap-2">🚀 FREE DELIVERY</div>
             <div className="h-4 w-[1px] bg-slate-500/30 hidden sm:block"></div>
             <div className="flex items-center gap-2">🥬 FRESH DAILY</div>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative w-full max-w-md lg:max-w-xl flex justify-center floating">
           <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent rounded-full blur-[100px] transform scale-90 translate-y-10"></div>
           <img
             src={heroBasket}
             alt="Fresh Organic Basket"
             className="relative z-10 w-full drop-shadow-[0_35px_60px_rgba(16,185,129,0.5)] transform hover:scale-105 transition-transform duration-700"
           />
        </div>

      </div>
    </section>
  );
}

export default Hero;
