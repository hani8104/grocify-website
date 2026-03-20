import React from "react";

function Contact({ isDark }) {
  const headingColor = isDark ? "text-slate-100" : "text-slate-900";
  const subTextColor = isDark ? "text-slate-300" : "text-slate-600";
  const cardBg = isDark ? "bg-slate-950 border border-slate-700" : "bg-white";
  const labelColor = isDark ? "text-slate-200" : "text-slate-700";
  const inputBg = isDark ? "bg-slate-950 text-slate-100" : "bg-white";

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className={`text-3xl font-bold ${headingColor}`}>Contact Us</h2>
        <p className={`mt-2 text-sm ${subTextColor}`}>
          Have questions? We’re here to help you.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* LEFT INFO */}
        <div className="space-y-5">
          <div>
            <h3 className={`text-lg font-semibold ${headingColor}`}>
              📍 Our Location
            </h3>
            <p className={`text-sm ${subTextColor}`}>
              Jaipur, Rajasthan, India
            </p>
          </div>
          <div>
            <h3 className={`text-lg font-semibold ${headingColor}`}>
              📞 Phone
            </h3>
            <p className={`text-sm ${subTextColor}`}>+91 98765 43210</p>
          </div>
          <div>
            <h3 className={`text-lg font-semibold ${headingColor}`}>
              ✉️ Email
            </h3>
            <p className={`text-sm ${subTextColor}`}>support@grocify.com</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className={`${cardBg} rounded-2xl shadow p-6 space-y-4`}>
          <div>
            <label className={`block text-sm font-medium ${labelColor}`}>
              Your Name
            </label>
            <input
              type="text"
              className={
                "w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-400 " +
                (isDark ? "border-slate-700 " + inputBg : "border-slate-300")
              }
              placeholder="Enter name"
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${labelColor}`}>
              Your Email
            </label>
            <input
              type="email"
              className={
                "w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-400 " +
                (isDark ? "border-slate-700 " + inputBg : "border-slate-300")
              }
              placeholder="Enter email"
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${labelColor}`}>
              Message
            </label>
            <textarea
              className={
                "w-full mt-1 px-3 py-2 border rounded-lg h-28 outline-none focus:ring-2 focus:ring-emerald-400 resize-none " +
                (isDark ? "border-slate-700 " + inputBg : "border-slate-300")
              }
              placeholder="Write your message..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg transition text-sm font-medium"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
