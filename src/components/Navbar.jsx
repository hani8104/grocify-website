import React, { useState } from "react";

function Navbar({
  isDark,
  setIsDark,
  cartCount,
  onCartClick,
  onLogoClick,
  isLoggedIn,
  onLoginClick,
  onProfileClick,
  user,
  onLogout,
  onAdminClick,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navBg = "glass sticky top-0 z-50 transition-all duration-300";
  const text = isDark ? "text-slate-100" : "text-slate-900";

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className={`${navBg} ${text} rounded-3xl max-w-6xl mx-auto px-6 py-4`}>
        <div className="flex items-center justify-between">
          {/* LOGO */}
          <button
            onClick={onLogoClick}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
              G
            </div>

            <h1 className="text-2xl font-black tracking-tighter">
              <span className="opacity-90">Gr</span>
              <span className="text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">O</span>
              <span className="opacity-90">cify</span>
            </h1>
          </button>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-6 text-sm font-bold opacity-70">
              <li><a href="#home" className="hover:text-emerald-500 hover:opacity-100 transition">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-500 hover:opacity-100 transition">About</a></li>
              <li><a href="#process" className="hover:text-emerald-500 hover:opacity-100 transition">Process</a></li>
              <li><a href="#contact" className="hover:text-emerald-500 hover:opacity-100 transition">Contact</a></li>
            </ul>

            <div className="h-6 w-[1px] bg-slate-500/20"></div>

            <div className="flex items-center gap-5">
              <button onClick={onCartClick} className="relative group">
                <span className="text-2xl group-hover:scale-125 block transition-transform">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] px-2 py-[2px] rounded-full font-black animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              <button onClick={() => setIsDark((prev) => !prev)} className="text-xl hover:scale-110 transition-transform">
                {isDark ? "☀️" : "🌙"}
              </button>

              <a 
                href="https://github.com/hani8104/grocify-website" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-emerald-500/10 hover:scale-110 transition-all shadow-sm"
                title="View on GitHub"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {!isLoggedIn ? (
                <button onClick={onLoginClick} className="btn-premium py-2 px-8">
                  Login
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <button onClick={onProfileClick} className="font-bold text-sm hover:text-emerald-500 transition">
                    Hi, {user?.name?.split(' ')[0] || "User"}
                  </button>
                  <button onClick={onLogout} className="text-red-500 font-black text-sm hover:opacity-70 transition">
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE BUTTONS */}
          <div className="flex md:hidden items-center gap-4">
            <div className="relative">
              <button onClick={onCartClick} className="text-2xl">
                🛒
              </button>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] px-2 py-[2px] rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </div>

            <button onClick={() => setIsDark((prev) => !prev)} className="text-xl">
              {isDark ? "☀️" : "🌙"}
            </button>

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="text-3xl"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 border-t border-slate-700 pt-4">
            <ul className="flex flex-col gap-4 text-sm font-semibold">
              <li>
                <a href="#home" className="hover:text-emerald-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-emerald-400">
                  About
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-emerald-400">
                  Process
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400">
                  Contact
                </a>
              </li>
            </ul>

            <div className="mt-4 flex flex-col gap-3">

              {!isLoggedIn ? (
                <button
                  onClick={onLoginClick}
                  className="w-full px-4 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition font-semibold"
                >
                  Login
                </button>
              ) : (
                <>
                  <button
                    onClick={onProfileClick}
                    className="w-full px-4 py-2 rounded-xl border border-slate-500 hover:border-emerald-400 hover:text-emerald-400 transition font-semibold"
                  >
                    Profile
                  </button>

                  <button
                    onClick={onLogout}
                    className="w-full px-4 py-2 rounded-xl border border-red-400 text-red-400 hover:bg-red-500 hover:text-white transition font-semibold"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
