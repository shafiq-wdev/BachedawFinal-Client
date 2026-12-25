"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import ConfirmModal from "@/components/ConfirmModal";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; status: string; featured?: boolean; seller?: { name?: string } | string; category?: { name?: string } | string };

type Action = { id: string; kind: "approve" | "reject" | "feature" | "unfeature"; label: string } | null;

export default function AdminListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState<Action>(null);
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  const load = () => api<Listing[]>("/admin/listings").then(setListings).catch(() => setListings([]));

  useEffect(() => { load().finally(() => setLoading(false)); }, []);

  const run = async () => {
    if (!action) return;
    setBusy(true);
    try {
      const body: any = {};
      if (action.kind === "approve" || action.kind === "reject") body.status = action.kind === "approve" ? "approved" : "rejected";
      if (action.kind === "feature" || action.kind === "unfeature") body.featured = action.kind === "feature";
      await api(`/admin/listings/${action.id}`, { method: "PATCH", body: JSON.stringify(body) });
      toast("Listing updated", "success");
      setAction(null);
      load();
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Listings</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : listings.length === 0 ? <div className="mt-4"><EmptyState title="No listings" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Title</th><th className="py-2">Seller</th><th className="py-2">Price</th><th className="py-2">Status</th><th className="py-2">Featured</th><th className="py-2">Actions</th></tr></thead>
              <tbody>
                {listings.map((l) => (
                  <tr key={l._id} className="border-b">
                    <td className="py-2">{l.title}</td>
                    <td className="py-2">{typeof l.seller === "object" ? l.seller?.name : "—"}</td>
                    <td className="py-2">${l.price}</td>
                    <td className="py-2"><span className={`badge ${l.status === "approved" ? "emerald" : l.status === "pending" ? "amber" : "rose"}`}>{l.status}</span></td>
                    <td className="py-2"><span className={`badge ${l.featured ? "pink" : "slate"}`}>{l.featured ? "Yes" : "No"}</span></td>
                    <td className="py-2">
                      {l.status !== "approved" && <button onClick={() => setAction({ id: l._id, kind: "approve", label: "Approve" })} className="mr-2 text-emerald-600 font-semibold hover:underline">Approve</button>}
                      {l.status === "approved" && <button onClick={() => setAction({ id: l._id, kind: "reject", label: "Reject" })} className="mr-2 text-rose-600 font-semibold hover:underline">Reject</button>}
                      <button onClick={() => setAction({ id: l._id, kind: l.featured ? "unfeature" : "feature", label: l.featured ? "Unfeature" : "Feature" })} className="text-blue-600 font-semibold hover:underline">{l.featured ? "Unfeature" : "Feature"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      <ConfirmModal
        open={!!action}
        title={action?.label ?? "Update listing"}
        message={`Apply this change to listing ${action?.id.slice(-8) ?? ""}?`}
        confirmText={action?.label ?? "Confirm"}
        loading={busy}
        onConfirm={run}
        onCancel={() => setAction(null)}
      />
    </div>
  );
}
