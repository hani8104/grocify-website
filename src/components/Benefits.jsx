import React from "react";

const benefits = [
  {
    id: 1,
    title: "Ultra-fast Delivery",
    desc: "Get fresh groceries delivered to your doorstep in minutes.",
    icon: "⏱️",
  },
  {
    id: 2,
    title: "Best Quality Products",
    desc: "Handpicked fruits, veggies, dairy and meat from trusted partners.",
    icon: "✅",
  },
  {
    id: 3,
    title: "Everyday Low Prices",
    desc: "Save more with offers, deals and budget-friendly combos.",
    icon: "💰",
  },
];

function Benefits({ isDark }) {
  const textMuted = isDark ? "text-slate-500" : "text-slate-400";

  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      {/* Heading */}
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
          Why Grocify <span className="text-emerald-500">?</span>
        </h2>
        <p className={`text-lg font-bold max-w-2xl ${textMuted}`}>
          Discover a new standard in organic freshness. Handpicked quality, 
          lightning speed, and unbeatable value across every category.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10">
        {benefits.map((item) => (
          <div
            key={item.id}
            className="group glass-card p-10 rounded-[3rem] shadow-2xl hover:shadow-emerald-500/10 transition-all hover:-translate-y-2 border-white/20 dark:border-white/5 flex flex-col gap-6 relative overflow-hidden"
          >
            {/* Decoration */}
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all"></div>
            
            <div className="text-5xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black tracking-tight">{item.title}</h3>
              <p className={`text-sm font-bold leading-relaxed ${textMuted}`}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benefits;
