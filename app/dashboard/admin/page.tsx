"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import BarChart from "@/components/BarChart";
import { Skeleton } from "@/components/Skeleton";

type AdminData = {
  totals: { orders: number; revenue: number };
  pendingSellers: number;
  sellers: number;
  trends: { _id: string; orders: number; revenue: number }[];
  topCategories: { _id: string; categoryName: string; revenue: number; orders: number }[];
};

export default function AdminOverview() {
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<AdminData>("/analytics/admin").then(setData).catch(() => setData(null)).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold">Admin Overview</h2>
      {loading || !data ? (
        <div className="mt-6 space-y-3"><Skeleton className="h-24 w-full" /><Skeleton className="h-48 w-full" /></div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Orders</p><p className="text-2xl font-bold">{data.totals.orders}</p></div>
            <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Revenue</p><p className="text-2xl font-bold">${data.totals.revenue}</p></div>
            <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Sellers</p><p className="text-2xl font-bold">{data.sellers}</p></div>
            <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Pending sellers</p><p className="text-2xl font-bold">{data.pendingSellers}</p></div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-xl border p-4">
              <h3 className="font-semibold">Monthly revenue</h3>
              <div className="mt-4"><BarChart data={data.trends.map((t) => ({ label: t._id, value: t.revenue }))} /></div>
            </section>
            <section className="rounded-xl border p-4">
              <h3 className="font-semibold">Top categories</h3>
              <table className="mt-3 w-full text-left text-sm">
                <thead><tr className="border-b"><th className="py-2">Category</th><th className="py-2">Orders</th><th className="py-2">Revenue</th></tr></thead>
                <tbody>
                  {data.topCategories.map((c) => (
                    <tr key={c._id} className="border-b"><td className="py-2">{c.categoryName}</td><td className="py-2">{c.orders}</td><td className="py-2">${c.revenue}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          <div className="mt-8 flex gap-3">
            <Link href="/dashboard/admin/users" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Manage users</Link>
            <Link href="/dashboard/admin/listings" className="rounded-lg border px-4 py-2">Moderate listings</Link>
          </div>
        </>
      )}
    </div>
  );
}
