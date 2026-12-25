"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Seller = { _id: string; name?: string; email: string; sellerStatus: string; rating?: number; reviewCount?: number };

export default function AdminSellers() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Seller[]>("/admin/sellers").then(setSellers).catch(() => setSellers([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Sellers</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : sellers.length === 0 ? <div className="mt-4"><EmptyState title="No sellers" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Name</th><th className="py-2">Email</th><th className="py-2">Status</th><th className="py-2">Rating</th><th className="py-2">Reviews</th></tr></thead>
              <tbody>
                {sellers.map((s) => (
                  <tr key={s._id} className="border-b">
                    <td className="py-2">{s.name ?? "—"}</td>
                    <td className="py-2">{s.email}</td>
                    <td className="py-2"><span className={`badge ${s.sellerStatus === "approved" ? "emerald" : s.sellerStatus === "rejected" ? "rose" : "amber"}`}>{s.sellerStatus}</span></td>
                    <td className="py-2">{s.rating ?? 0}</td>
                    <td className="py-2">{s.reviewCount ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}
