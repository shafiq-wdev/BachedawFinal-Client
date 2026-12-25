"use client";

import Link from "next/link";
import ProtectedLayout from "@/components/ProtectedLayout";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedLayout>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-4">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <nav className="flex gap-4 text-sm">
            <Link href="/dashboard/user" className="hover:text-blue-600">Buyer</Link>
            <Link href="/dashboard/seller" className="hover:text-blue-600">Seller</Link>
            <Link href="/dashboard/admin" className="hover:text-blue-600">Admin</Link>
          </nav>
        </div>
        {children}
      </div>
    </ProtectedLayout>
  );
}
