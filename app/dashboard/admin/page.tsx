"use client";

"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton } from "@/components/Skeleton";

type AdminData = {
  totals: { orders: number; revenue: number };
  pendingSellers: number;
  sellers: number;
  trends: { _id: string; orders: number; revenue: number }[];
  topCategories: { _id: string; categoryName: string; revenue: number; orders: number }[];
};

type Application = { _id: string; status: string; user?: { name?: string; email?: string } };

export default function AdminDashboard() {
  const [data, setData] = useState<AdminData | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selected, setSelected] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<AdminData>("/analytics/admin").then(setData).catch(() => setData(null));
    api<Application[]>("/applications").then(setApplications).catch(() => setApplications([]));
    setLoading(false);
  }, []);

  if (loading || !data) return <div className="space-y-3"><Skeleton className="h-8 w-48" /><Skeleton className="h-40 w-full" /></div>;

  const maxRevenue = Math.max(1, ...data.trends.map((t) => t.revenue));

  return (
    <div>
      <h2 className="text-xl font-bold">Admin overview</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Orders</p><p className="text-2xl font-bold">{data.totals.orders}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Revenue</p><p className="text-2xl font-bold">${data.totals.revenue}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Sellers</p><p className="text-2xl font-bold">{data.sellers}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Pending sellers</p><p className="text-2xl font-bold">{data.pendingSellers}</p></div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border p-4">
          <h3 className="font-semibold">Monthly revenue trend</h3>
          <div className="mt-4 flex h-40 items-end gap-2">
            {data.trends.map((t) => (
              <div key={t._id} className="flex-1 rounded-t bg-blue-500" style={{ height: `${Math.max(4, (t.revenue / maxRevenue) * 100)}%` }} title={`${t._id}: ${t.revenue}`} />
            ))}
          </div>
        </section>

        <section className="rounded-xl border p-4">
          <h3 className="font-semibold">Top categories</h3>
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Category</th><th className="py-2">Orders</th><th className="py-2">Revenue</th></tr></thead>
            <tbody>
              {data.topCategories.map((c) => (
                <tr key={c._id} className="border-b">
                  <td className="py-2">{c.categoryName}</td>
                  <td className="py-2">{c.orders}</td>
                  <td className="py-2">${c.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="mt-8 rounded-xl border p-4">
        <h3 className="font-semibold">Pending seller applications</h3>
        {applications.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">No pending applications.</p>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Applicant</th><th className="py-2">Status</th><th className="py-2">Actions</th></tr></thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a._id} className="border-b">
                  <td className="py-2">{a.user?.name ?? a.user?.email ?? a._id}</td>
                  <td className="py-2">{a.status}</td>
                  <td className="py-2"><button onClick={() => setSelected(a)} className="text-blue-600">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-xl bg-white p-6">
            <h3 className="text-lg font-bold">Application details</h3>
            <p className="mt-2 text-sm">Applicant: {selected.user?.name ?? selected.user?.email ?? selected._id}</p>
            <p className="text-sm">Status: {selected.status}</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setSelected(null)} className="rounded-lg border px-3 py-1.5">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
