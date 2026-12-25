"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/useSession";
import ProtectedLayout from "./ProtectedLayout";

const userLinks = [
  { href: "/dashboard/user", label: "Overview" },
  { href: "/dashboard/user/orders", label: "Orders" },
  { href: "/dashboard/user/reviews", label: "Reviews" },
  { href: "/dashboard/user/become-seller", label: "Become Seller" },
  { href: "/dashboard/user/profile", label: "Profile" },
];

const sellerLinks = [
  { href: "/dashboard/seller", label: "Overview" },
  { href: "/dashboard/seller/listings", label: "Listings" },
  { href: "/dashboard/seller/sales", label: "Sales" },
  { href: "/dashboard/seller/purchases", label: "Purchases" },
  { href: "/dashboard/seller/profile", label: "Profile" },
];

const adminLinks = [
  { href: "/dashboard/admin", label: "Overview" },
  { href: "/dashboard/admin/users", label: "Users" },
  { href: "/dashboard/admin/sellers", label: "Sellers" },
  { href: "/dashboard/admin/listings", label: "Listings" },
  { href: "/dashboard/admin/categories", label: "Categories" },
  { href: "/dashboard/admin/orders", label: "Orders" },
  { href: "/dashboard/admin/transactions", label: "Transactions" },
  { href: "/dashboard/admin/reviews", label: "Reviews" },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data } = useSession();
  const user = data?.user as { role?: string; sellerStatus?: string } | undefined;
  const links = user?.role === "admin" ? adminLinks : user?.role === "seller" ? sellerLinks : userLinks;

  return (
    <ProtectedLayout>
      <div className="flex min-h-screen">
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b p-4 text-lg font-bold">Bechedaw Dashboard</div>
          <nav className="flex-1 space-y-1 p-3 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2 ${
                  pathname === l.href ? "bg-blue-50 font-semibold text-blue-700" : "hover:bg-slate-100"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="border-t p-4 text-xs text-slate-500">
            {user?.role === "seller" && user?.sellerStatus !== "approved" && (
              <p className="mb-2 rounded-lg bg-amber-50 p-2 text-amber-800">Seller status: {user?.sellerStatus ?? "pending"}</p>
            )}
            <Link href="/" className="hover:text-blue-600">← Back to site</Link>
          </div>
        </div>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-white px-4 py-3 lg:hidden">
          <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="rounded border px-3 py-1">☰</button>
          <span className="font-semibold">Dashboard</span>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
    </ProtectedLayout>
  );
}
