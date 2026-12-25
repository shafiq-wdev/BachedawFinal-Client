"use client";

"use client";

import Link from "next/link";
import { useSession } from "@/lib/useSession";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; status: string };
type Category = { _id: string; name: string };

export default function SellerDashboard() {
  const { data, isPending } = useSession();
  const user = data?.user as { role?: string; sellerStatus?: string } | undefined;
  const { toast } = useToast();
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({ title: "", price: "", category: "", condition: "used", location: "", description: "" });
  const [loading, setLoading] = useState(true);

  const load = () => api<Listing[]>("/seller/listings").then(setListings).catch(() => setListings([]));

  useEffect(() => {
    if (user?.sellerStatus === "approved") {
      load();
      api<Category[]>("/categories").then(setCategories).catch(() => setCategories([]));
    }
    setLoading(false);
  }, [user?.sellerStatus]);

  if (isPending || loading) return <div className="space-y-3"><Skeleton className="h-8 w-48" /><Skeleton className="h-32 w-full" /></div>;

  if (user?.sellerStatus !== "approved") {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6">
        <h2 className="text-lg font-bold">Seller status: {user?.sellerStatus ?? "pending"}</h2>
        <p className="mt-2 text-sm">
          {user?.sellerStatus === "pending"
            ? "Your seller application is pending review. You can browse and buy, but listings will stay hidden until approved."
            : "Your seller application was rejected. Contact support to appeal."}
        </p>
        <Link href="/browse" className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white">Browse listings</Link>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api("/seller/listings", {
        method: "POST",
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });
      toast("Listing submitted for review", "success");
      setForm({ title: "", price: "", category: "", condition: "used", location: "", description: "" });
      load();
    } catch (e: any) {
      toast(e.message, "error");
    }
  };

  const remove = async (id: string) => {
    try {
      await api(`/seller/listings/${id}`, { method: "DELETE" });
      toast("Listing updated", "success");
      load();
    } catch (e: any) {
      toast(e.message, "error");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Seller dashboard</h2>
      <p className="mt-1 text-sm text-emerald-700">Approved seller</p>

      <form onSubmit={submit} className="mt-6 grid gap-3 rounded-xl border p-4 md:grid-cols-2">
        <input className="rounded-lg border px-3 py-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input className="rounded-lg border px-3 py-2" type="number" min="0" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <select className="rounded-lg border px-3 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
          <option value="">Select category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select className="rounded-lg border px-3 py-2" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>
          <option value="new">New</option>
          <option value="used">Used</option>
        </select>
        <input className="rounded-lg border px-3 py-2" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <textarea className="rounded-lg border px-3 py-2 md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white md:col-span-2">Submit for review</button>
      </form>

      <div className="mt-8">
        <h3 className="font-semibold">My listings</h3>
        {listings.length === 0 ? (
          <div className="mt-3"><EmptyState title="No listings" message="Submit your first listing above." /></div>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Title</th><th className="py-2">Price</th><th className="py-2">Status</th><th className="py-2">Actions</th></tr></thead>
            <tbody>
              {listings.map((l) => (
                <tr key={l._id} className="border-b">
                  <td className="py-2">{l.title}</td>
                  <td className="py-2">${l.price}</td>
                  <td className="py-2">{l.status}</td>
                  <td className="py-2"><button onClick={() => remove(l._id)} className="text-rose-600">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
