"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/useSession";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; status: string };
type Order = { _id: string; amount: number; status: string; paymentStatus: string; createdAt: string };

export default function SellerOverview() {
  const { data } = useSession();
  const user = data?.user as { sellerStatus?: string } | undefined;
  const [listings, setListings] = useState<Listing[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.sellerStatus !== "approved") { setLoading(false); return; }
    api<Listing[]>("/seller/listings").then(setListings).catch(() => setListings([]))
      .finally(() => api<Order[]>("/orders").then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false)));
  }, [user?.sellerStatus]);

  if (user?.sellerStatus !== "approved") {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6">
        <h2 className="text-lg font-bold">Seller status: {user?.sellerStatus ?? "pending"}</h2>
        <p className="mt-2 text-sm">Your seller application is not approved yet. Listings and sales are blocked until review completes.</p>
        <Link href="/dashboard/user/become-seller" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white">Update application</Link>
      </div>
    );
  }

  const revenue = orders.filter((o) => o.paymentStatus === "paid").reduce((s, o) => s + o.amount, 0);

  return (
    <div>
      <h2 className="text-xl font-bold">Seller Overview</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Listings</p><p className="text-2xl font-bold">{loading ? "…" : listings.length}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Orders</p><p className="text-2xl font-bold">{orders.length}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Revenue</p><p className="text-2xl font-bold">${revenue}</p></div>
        <div className="rounded-xl border p-4"><p className="text-sm text-slate-500">Pending review</p><p className="text-2xl font-bold">{listings.filter((l) => l.status === "pending").length}</p></div>
      </div>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard/seller/listings" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Manage listings</Link>
        <Link href="/dashboard/seller/sales" className="rounded-lg border px-4 py-2">View sales</Link>
      </div>
      {loading ? <div className="mt-6 space-y-2"><Skeleton className="h-12 w-full" /></div> : null}
    </div>
  );
}
