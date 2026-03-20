import React, { useState } from "react";

function AuthPage({ isDark, onLoginSuccess }) {
  const [isSignup, setIsSignup] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const bg = isDark ? "bg-slate-950" : "bg-slate-100";
  const rightBg = isDark ? "bg-slate-950 text-white" : "bg-white text-slate-900";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email && !mobile) {
      alert("Enter email or mobile number!");
      return;
    }

    if (!password) {
      alert("Enter password!");
      return;
    }

    const userData = {
      name: name || "User",
      email,
      mobile,
    };

    alert(isSignup ? "Signup successful!" : "Login successful!");
    onLoginSuccess(userData);
  };

  return (
    <div className={`${bg} min-h-screen flex items-center justify-center px-4`}>
      <div className="w-full max-w-5xl h-[550px] rounded-3xl shadow-2xl overflow-hidden flex">

        {/* LEFT PANEL */}
        <div
          className={`w-1/2 flex flex-col justify-center items-center px-10 text-white transition-all duration-500 ${
            isSignup ? "bg-emerald-500" : "bg-emerald-500"
          }`}
        >
          <h2 className="text-4xl font-bold mb-4">
            {isSignup ? "Welcome Back!" : "Hello, Friend!"}
          </h2>

          <p className="text-center text-sm opacity-90 mb-8">
            {isSignup
              ? "To keep connected with us please login with your personal info"
              : "Enter your details and start shopping with Grocify"}
          </p>

          <button
            onClick={() => setIsSignup(!isSignup)}
            className="border border-white px-10 py-2 rounded-full font-semibold hover:bg-white hover:text-black transition"
          >
            {isSignup ? "SIGN IN" : "SIGN UP"}
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className={`w-1/2 flex flex-col justify-center items-center px-10 ${rightBg}`}>
          <h2 className="text-3xl font-bold mb-3">
            {isSignup ? "Create Account" : "Sign In"}
          </h2>

          {/* Social Icons */}
          <div className="flex gap-3 mb-4">
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-emerald-500 hover:text-white transition">
              f
            </button>
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-emerald-500 hover:text-white transition">
              G+
            </button>
            <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-emerald-500 hover:text-white transition">
              in
            </button>
          </div>

          <p className="text-xs text-gray-400 mb-5">
            or use your email for registration:
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {isSignup && (
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg outline-none ${
                  isDark
                    ? "bg-slate-800 border border-slate-700"
                    : "bg-slate-100 border border-slate-200"
                }`}
              />
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg outline-none ${
                isDark
                  ? "bg-slate-800 border border-slate-700"
                  : "bg-slate-100 border border-slate-200"
              }`}
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg outline-none ${
                isDark
                  ? "bg-slate-800 border border-slate-700"
                  : "bg-slate-100 border border-slate-200"
              }`}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg outline-none ${
                isDark
                  ? "bg-slate-800 border border-slate-700"
                  : "bg-slate-100 border border-slate-200"
              }`}
            />

            <button
              type="submit"
              className={`w-full py-3 rounded-full font-bold text-white transition ${
                isSignup
                  ? "bg-emerald-500 hover:bg-emerald-600"
                  : "bg-emerald-500 hover:bg-emerald-600"
              }`}
            >
              {isSignup ? "SIGN UP" : "SIGN IN"}
            </button>
          </form>

          {/* Google Login */}
          <button
            onClick={() => {
              const userData = {
                name: "Google User",
                email: "googleuser@gmail.com",
              };
              onLoginSuccess(userData);
            }}
            className="mt-5 w-full py-3 rounded-full border font-semibold hover:bg-slate-200 hover:text-black transition"
          >
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
