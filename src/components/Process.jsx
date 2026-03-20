import React from "react";

const steps = [
  {
    id: 1,
    title: "Choose Your Items",
    desc: "Browse fresh fruits, veggies, dairy, meat and more from Grocify categories.",
    icon: "🛒",
  },
  {
    id: 2,
    title: "Place Your Order",
    desc: "Add items to cart, select your address and secure payment method.",
    icon: "📦",
  },
  {
    id: 3,
    title: "Get Fast Delivery",
    desc: "Our delivery partner reaches your doorstep in just a few minutes.",
    icon: "🚚",
  },
];

function Process({ isDark }) {
  const headingColor = isDark ? "text-slate-100" : "text-slate-900";
  const subTextColor = isDark ? "text-slate-300" : "text-slate-600";

  return (
    <section id="process" className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      {/* Heading */}
      <div className="mb-8 text-center md:text-left">
        <h2 className={`text-2xl md:text-3xl font-bold ${headingColor}`}>
          How Grocify Works
        </h2>
        <p className={`text-sm mt-1 ${subTextColor}`}>
          Sirf 3 simple steps me aapke ghar tak fresh groceries.
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className={
              "rounded-2xl p-5 shadow-sm hover:shadow-lg transition flex flex-col gap-3 " +
              (isDark ? "bg-slate-950/70 border border-slate-700" : "bg-white")
            }
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">
                STEP {step.id}
              </span>
              <span className="text-3xl">{step.icon}</span>
            </div>
            <h3
              className={
                "text-lg font-semibold " +
                (isDark ? "text-slate-100" : "text-slate-900")
              }
            >
              {step.title}
            </h3>
            <p
              className={
                "text-sm " + (isDark ? "text-slate-300" : "text-slate-600")
              }
            >
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Process;
