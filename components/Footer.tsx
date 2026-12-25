"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-2.5 py-1 text-xs font-bold text-white">
                B
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">Bechedaw.com</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Community marketplace for pre-owned goods — buy and sell with confidence, verified sellers, secure payments.
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Navigation</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-slate-400 hover:text-white transition">Home</a></li>
              <li><a href="/browse" className="text-slate-400 hover:text-white transition">Browse Listings</a></li>
              <li><a href="/category/electronics" className="text-slate-400 hover:text-white transition">Categories</a></li>
              <li><a href="/about" className="text-slate-400 hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="text-slate-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Important pages */}
          <div>
            <h3 className="text-white font-semibold mb-4">Important Pages</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-slate-400 hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="text-slate-400 hover:text-white transition">Contact</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition">Seller Guidelines</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-slate-400">📍</span>
                <span className="text-slate-300">Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-slate-400">✉️</span>
                <a href="mailto:support@bechedaw.com" className="text-slate-300 hover:text-white transition">support@bechedaw.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-slate-400">📞</span>
                <span className="text-slate-300">+880 1xxx xxxxxx</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Social + Newsletter */}
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-3">
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l6.654 8.165H4.237l1.343-1.62H12.67l-2.357 3.043 1.995 2.438zm12.352-11.24L19.433 20.25h-3.07l-5.728-6.835L5.29 20.25H2.213l6.362-7.27L2.466 2.25h3.116l6.203 8.375 6.203-8.375H20.595z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.42 4.89 2.18 4.49 2.18 4.49c3.429 0 6.453 2.47 6.453 2.47 2.24 3.86 5.886 2.75 5.886 2.75 4.302 5.836 11.314 2.61 12.837 2.01.787-1.58 1.54-2.666 2.15-3.283-4.08-2.1-7.075-2.73-8.67-3.42-2.17-4.12-3.52-4.88-6.54-2.32-1.58-.4-3.64-.02-3.64-.02-2.95 1.43-.58 3.02-.58 3.02.94 2.49 3.73 3.39 5.69 2.86 1.76-.69 3.68-.89 5.69-1.08-2.14-.87-3.83-1.7-4.5-3.14-1.65-1.42-2.74-3.03-2.74-4.87 0-1.07.37-2.01.98-2.72-.1-.25-.45-1.25.39-2.58 1.06-.56 2.23-.85 3.46-.85 3.17 0 4.47 2.69 4.47 5.99 0 3.35-1.83 6.11-4.47 6.11-.51 0-1.01-.02-1.51-.05-.34-.06-.67-.17-1-.3" />
                  </svg>
                </a>
              </div>

              <form className="flex w-full md:w-[320px] gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  placeholder="Enter your email"
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition placeholder-slate-500"
                />
                <button className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-white font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500">
              <p>© {year} Bechedaw.com. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
