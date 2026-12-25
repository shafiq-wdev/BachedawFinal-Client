import Link from "next/link";
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/useSession";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Order = { _id: string; amount: number; status: string; paymentStatus: string; createdAt: string; listing?: { title: string } };

export default function UserDashboard() {
  const { data } = useSession();
  const user = data?.user as { name?: string; role?: string; sellerStatus?: string } | undefined;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Order[]>("/orders").then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold">Buyer dashboard</h2>
      <p className="mt-1 text-sm text-slate-600">Welcome back{user?.name ? `, ${user.name}` : ""}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4"><Skeleton className="h-4 w-1/2" /><Skeleton className="mt-2 h-6 w-2/3" /></div>
        <div className="rounded-xl border p-4"><Skeleton className="h-4 w-1/2" /><Skeleton className="mt-2 h-6 w-2/3" /></div>
        <div className="rounded-xl border p-4"><Skeleton className="h-4 w-1/2" /><Skeleton className="mt-2 h-6 w-2/3" /></div>
      </div>

      <div className="mt-8">
        <h3 className="font-semibold">My orders</h3>
        {loading ? (
          <div className="mt-3 space-y-2"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div>
        ) : orders.length === 0 ? (
          <div className="mt-3"><EmptyState title="No orders yet" message="Browse listings to get started." /></div>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Listing</th><th className="py-2">Amount</th><th className="py-2">Status</th><th className="py-2">Payment</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-b">
                  <td className="py-2">{o.listing?.title ?? "Listing"}</td>
                  <td className="py-2">${o.amount}</td>
                  <td className="py-2">{o.status}</td>
                  <td className="py-2">{o.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
