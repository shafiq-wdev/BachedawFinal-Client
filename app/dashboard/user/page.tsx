"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Order = { _id: string; amount: number; status: string; paymentStatus: string; createdAt: string; listing?: { _id: string; title: string } | string };

export default function UserOverview() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Order[]>("/orders").then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  const spent = orders.filter((o) => o.paymentStatus === "paid").reduce((s, o) => s + o.amount, 0);

  return (
    <div>
      <h2 className="text-xl font-bold">Overview</h2>
      <p className="mt-1 text-sm text-slate-600">Track your purchases and seller journey.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Total orders</p><p className="text-2xl font-bold">{loading ? "…" : orders.length}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Total spent</p><p className="text-2xl font-bold">${spent}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Reviews</p><p className="text-2xl font-bold">–</p></div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Recent orders</h3>
          <Link href="/dashboard/user/orders" className="text-sm text-blue-600">All orders</Link>
        </div>
        {loading ? (
          <div className="mt-3 space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : orders.length === 0 ? (
          <div className="mt-3"><EmptyState title="No orders yet" message="Browse listings to make your first purchase." /></div>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Order</th><th className="py-2">Amount</th><th className="py-2">Status</th><th className="py-2">Payment</th></tr></thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o._id} className="border-b">
                  <td className="py-2"><Link href={`/dashboard/user/orders/${o._id}`} className="text-blue-600">{typeof o.listing === "object" ? o.listing?.title : "Order"}</Link></td>
                  <td className="py-2">${o.amount}</td>
                  <td className="py-2">{o.status}</td>
                  <td className="py-2">{o.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/dashboard/user/become-seller" className="rounded-xl border p-4 hover:bg-slate-50">
          <h3 className="font-semibold">Become a seller</h3>
          <p className="mt-1 text-sm text-slate-600">Apply to list items and earn from sales.</p>
        </Link>
        <Link href="/dashboard/user/profile" className="rounded-xl border p-4 hover:bg-slate-50">
          <h3 className="font-semibold">Profile</h3>
          <p className="mt-1 text-sm text-slate-600">Manage your account details.</p>
        </Link>
      </div>
    </div>
  );
}
