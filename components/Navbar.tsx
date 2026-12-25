"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useSession } from "@/lib/useSession";
import { useToast } from "@/components/ToastProvider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse Listings" },
  { href: "/category/electronics", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { data } = useSession();
  const user = data?.user as {
    role?: string;
    sellerStatus?: string;
    profileImage?: string;
    name?: string;
  } | undefined;
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      setDropdownOpen(false);
      router.push("/login");
      toast("Logged out successfully", "success");
    } catch {
      toast("Logout failed", "error");
    }
  };

  const isSeller = user?.role === "seller";
  const dashboardHref =
    user?.role === "admin"
      ? "/dashboard/admin"
      : isSeller
        ? "/dashboard/seller"
        : "/dashboard/user";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    router.push(`/browse?search=${encodeURIComponent(search.trim())}`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const authLinks = user ? (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={(e) => {
          e.stopPropagation();
          setDropdownOpen((v) => !v);
        }}
        aria-label="Account menu"
        className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition"
      >
        {user.profileImage ? (
          <img
            src={user.profileImage}
            alt="Profile"
            className="h-8 w-8 rounded-full object-cover border border-slate-200"
          />
        ) : (
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
            {(user.name?.charAt(0) ?? "U").toUpperCase()}
          </div>
        )}
        <span className="text-sm font-semibold text-slate-700 hidden md:inline">
          {user.name?.split(" ")[0] ?? "Account"}
        </span>
        <span className="text-slate-400">▾</span>
      </button>
      {dropdownOpen && (
        <ul className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50">
          <li>
            <Link
              href={dashboardHref}
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              📊 Dashboard
            </Link>
          </li>
          {isSeller && (
            <li>
              <Link
                href="/dashboard/seller/listings"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
              >
                📦 My Listings
              </Link>
            </li>
          )}
          <li>
            <Link
              href="/dashboard/user/orders"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              🛒 My Orders
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/user/profile"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              ⚙️ Profile Settings
            </Link>
          </li>
          <li className="border-t border-slate-100 pt-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}
              className="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 transition"
            >
              🚪 Logout
            </button>
          </li>
        </ul>
      )}
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
      >
        Login
      </Link>
      <Link
        href="/register"
        className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-white font-semibold shadow-lg transform hover:-translate-y-0.5 active:scale-95 transition"
      >
        Register
      </Link>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold tracking-tight text-blue-900"
          onClick={closeMenus}
        >
          <span className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-2 py-1 text-xs font-bold text-white">
            B
          </span>
          <span>Bechedaw.com</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-3 text-sm font-medium">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`transition ${
                  pathname === l.href ? "text-blue-600 font-semibold" : "text-slate-600 hover:text-blue-600"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <form onSubmit={handleSearch} className="relative w-[260px] md:w-[320px]">
            <input
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600">
              🔍
            </button>
          </form>

          {authLinks}
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <div
        className={`fixed inset-0 z-50 md:hidden transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full w-full max-w-md bg-white shadow-2xl flex flex-col border-r border-slate-100">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 font-extrabold tracking-tight text-blue-900">
              <span className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-2 py-1 text-xs font-bold text-white">
                B
              </span>
              <span>Bechedaw.com</span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-slate-600">
              ✕
            </button>
          </div>
          <div className="px-6 py-6 space-y-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  pathname === l.href
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100">
              <form onSubmit={handleSearch} className="relative w-full mb-4">
                <input
                  placeholder="Search products…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
                <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600">
                  🔍
                </button>
              </form>
              {!user ? (
                <div className="space-y-2">
                  <Link
                    href="/login"
                    className="block rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-center text-slate-600 hover:bg-slate-50 transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="block rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white font-semibold text-center shadow-lg transform hover:-translate-y-0.5 active:scale-95 transition"
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    href={dashboardHref}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 transition"
                  >
                    Dashboard
                  </Link>
                  {isSeller && (
                    <Link
                      href="/dashboard/seller/listings"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 transition"
                    >
                      My Listings
                    </Link>
                  )}
                  <Link
                    href="/dashboard/user/orders"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 transition"
                  >
                    My Orders
                  </Link>
                  <Link
                    href="/dashboard/user/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 transition"
                  >
                    Profile Settings
                  </Link>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="block w-full rounded-xl px-4 py-3 text-sm font-medium text-center text-rose-600 hover:bg-rose-50 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
