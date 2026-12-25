"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = {
  _id: string;
  title: string;
  description?: string;
  price: number;
  images?: string[];
  condition: string;
  location?: string;
  status: string;
  category?: { name: string };
  seller?: { name: string; email?: string };
};

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [open, setOpen] = useState(false);
  const [shipping, setShipping] = useState({ name: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!id) return;
    api<Listing>(`/listings/${id}`)
      .then(setListing)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const checkout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listing) return;
    setSubmitting(true);
    try {
      const order = await api<{ _id: string }>("/orders", {
        method: "POST",
        body: JSON.stringify({ listing: listing._id, shippingAddress: `${shipping.name}, ${shipping.phone}, ${shipping.address}` }),
      });
      const payment = await api<{ gatewayUrl?: string; GatewayPageURL?: string; transactionId?: string }>("/payments", {
        method: "POST",
        body: JSON.stringify({ orderId: order._id, provider: "sslcommerz" }),
      });
      const gatewayUrl = payment.gatewayUrl || payment.GatewayPageURL || process.env.NEXT_PUBLIC_SSLCOMMERZ_GATEWAY_URL;
      if (gatewayUrl) {
        window.location.href = gatewayUrl;
        return;
      }
      toast("Payment gateway is not configured yet", "error");
    } catch (e: any) {
      toast(e.message || "Checkout failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <main className="mx-auto max-w-3xl px-4 py-10"><Skeleton className="h-80 w-full" /><Skeleton className="mt-4 h-24 w-full" /></main>;
  if (notFound || !listing) return <main className="mx-auto max-w-3xl px-4 py-10"><EmptyState title="Listing not found" message="It may have been removed or is not approved yet." /></main>;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/browse" className="text-sm text-blue-600">← Back to listings</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="aspect-square rounded-2xl bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 relative overflow-hidden flex items-center justify-center">
          <div className="text-slate-400 text-xs font-medium">Listing image</div>
        </div>
        <div>
          <div className="flex gap-2 mb-2">
            <span className="badge pink">{listing.condition}</span>
            {listing.location && <span className="badge blue">{listing.location}</span>}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">{listing.title}</h1>
          <p className="mt-2 text-3xl font-extrabold text-blue-600">${listing.price}</p>
          <p className="mt-2 text-sm text-slate-600">{listing.category?.name}</p>
          <p className="mt-4 whitespace-pre-line">{listing.description || "No description provided."}</p>
          <p className="mt-4 text-sm text-slate-500">Sold by {listing.seller?.name}</p>
          <button onClick={() => setOpen(true)} className="mt-6 btn-primary w-full">
            Buy Now
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={checkout} className="w-full max-w-md rounded-xl bg-white p-6">
            <h2 className="text-lg font-bold">Confirm shipping</h2>
            <p className="mt-1 text-sm text-slate-500">{listing.title} — ${listing.price}</p>
            <div className="mt-4 space-y-3">
              <input className="w-full rounded-lg border px-3 py-2" placeholder="Full name" value={shipping.name} onChange={(e) => setShipping({ ...shipping, name: e.target.value })} required />
              <input className="w-full rounded-lg border px-3 py-2" placeholder="Phone" value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} required />
              <textarea className="w-full rounded-lg border px-3 py-2" placeholder="Shipping address" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} required />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-3 py-1.5 text-slate-600 hover:bg-slate-100 transition">
                Cancel
              </button>
              <button disabled={submitting} className="rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-1.5 text-white font-semibold disabled:opacity-50 transition shadow-lg">
                {submitting ? "Redirecting…" : "Continue to payment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
