"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Order = { _id: string; amount: number; status: string; paymentStatus: string; createdAt: string; listing?: { title: string } | string; buyer?: { name?: string; email?: string } | string; seller?: { name?: string } | string };

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Order[]>("/admin/orders").then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Orders</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : orders.length === 0 ? <div className="mt-4"><EmptyState title="No orders" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Order</th><th className="py-2">Listing</th><th className="py-2">Buyer</th><th className="py-2">Seller</th><th className="py-2">Amount</th><th className="py-2">Status</th><th className="py-2">Payment</th></tr></thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id} className="border-b">
                    <td className="py-2">{o._id.slice(-8)}</td>
                    <td className="py-2">{typeof o.listing === "object" ? o.listing?.title : "—"}</td>
                    <td className="py-2">{typeof o.buyer === "object" ? o.buyer?.name ?? o.buyer?.email : "—"}</td>
                    <td className="py-2">{typeof o.seller === "object" ? o.seller?.name : "—"}</td>
                    <td className="py-2">${o.amount}</td>
                    <td className="py-2"><span className={`badge ${o.status === "delivered" ? "emerald" : o.status === "pending" ? "amber" : "blue"}`}>{o.status}</span></td>
                    <td className="py-2"><span className={`badge ${o.paymentStatus === "paid" ? "emerald" : o.paymentStatus === "failed" ? "rose" : "amber"}`}>{o.paymentStatus}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}
