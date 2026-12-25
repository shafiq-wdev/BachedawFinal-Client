"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import Modal from "@/components/Modal";
import ConfirmModal from "@/components/ConfirmModal";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; status: string; category?: { _id: string; name: string } | string };
type Category = { _id: string; name: string };

export default function SellerListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", price: "", category: "", condition: "used", location: "", description: "" });
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const load = () => api<Listing[]>("/seller/listings").then(setListings).catch(() => setListings([]));

  useEffect(() => {
    api<Category[]>("/categories").then(setCategories).catch(() => setCategories([]));
    load().finally(() => setLoading(false));
  }, []);

  const openCreate = () => { setEditing(null); setForm({ title: "", price: "", category: "", condition: "used", location: "", description: "" }); setOpen(true); };
  const openEdit = (l: Listing) => {
    setEditing(l._id);
    setForm({ title: l.title, price: String(l.price), category: typeof l.category === "object" ? l.category?._id : "", condition: "used", location: "", description: "" });
    setOpen(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = { ...form, price: Number(form.price) };
      if (editing) await api(`/seller/listings/${editing}`, { method: "PUT", body: JSON.stringify(body) });
      else await api("/seller/listings", { method: "POST", body: JSON.stringify(body) });
      toast("Listing submitted for review", "success");
      setOpen(false);
      load();
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async () => {
    if (!deleteId) return;
    setSubmitting(true);
    try {
      await api(`/seller/listings/${deleteId}`, { method: "DELETE" });
      toast("Listing updated", "success");
      setDeleteId(null);
      load();
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="section-head">
        <h2 className="text-2xl font-extrabold tracking-tight">Listings</h2>
        <button onClick={openCreate} className="btn-primary">New listing</button>
      </div>

      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : listings.length === 0 ? <div className="mt-4"><EmptyState title="No listings" message="Create your first listing." /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Title</th><th className="py-2">Price</th><th className="py-2">Status</th><th className="py-2">Actions</th></tr></thead>
              <tbody>
                {listings.map((l) => (
                  <tr key={l._id} className="border-b">
                    <td className="py-2">{l.title}</td>
                    <td className="py-2">${l.price}</td>
                    <td className="py-2"><span className={`badge ${l.status === "approved" ? "emerald" : l.status === "pending" ? "amber" : "rose"}`}>{l.status}</span></td>
                    <td className="py-2">
                      <button onClick={() => openEdit(l)} className="mr-2 text-blue-600 font-semibold hover:underline">Edit</button>
                      <button onClick={() => setDeleteId(l._id)} className="text-rose-600 font-semibold hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit listing" : "New listing"}>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" type="number" min="0" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <select className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <select className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>
            <option value="new">New</option><option value="used">Used</option>
          </select>
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 text-slate-600 font-semibold hover:bg-slate-100 transition">Cancel</button>
            <button disabled={submitting} className="btn-primary">{submitting ? "Saving…" : "Save"}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal open={!!deleteId} title="Delete listing" message="Listings with orders will be hidden to preserve order history." confirmText="Delete" loading={submitting} onConfirm={remove} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
