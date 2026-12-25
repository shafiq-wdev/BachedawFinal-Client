"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import Modal from "@/components/Modal";
import ConfirmModal from "@/components/ConfirmModal";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Category = { _id: string; name: string; slug: string; description?: string; isActive?: boolean };

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", isActive: true });
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  const load = () => api<Category[]>("/admin/categories").then(setCategories).catch(() => setCategories([]));

  useEffect(() => { load().finally(() => setLoading(false)); }, []);

  const openCreate = () => { setEditing(null); setForm({ name: "", slug: "", description: "", isActive: true }); setOpen(true); };
  const openEdit = (c: Category) => {
    setEditing(c._id);
    setForm({ name: c.name, slug: c.slug, description: c.description ?? "", isActive: c.isActive ?? true });
    setOpen(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editing) await api(`/admin/categories/${editing}`, { method: "PUT", body: JSON.stringify(form) });
      else await api("/admin/categories", { method: "POST", body: JSON.stringify(form) });
      toast("Category saved", "success");
      setOpen(false);
      load();
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!deleteId) return;
    setBusy(true);
    try {
      await api(`/admin/categories/${deleteId}`, { method: "DELETE" });
      toast("Category deleted", "success");
      setDeleteId(null);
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
        <h2 className="text-2xl font-extrabold tracking-tight">Categories</h2>
        <button onClick={openCreate} className="btn-primary">New category</button>
      </div>

      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : categories.length === 0 ? <div className="mt-4"><EmptyState title="No categories" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Name</th><th className="py-2">Slug</th><th className="py-2">Active</th><th className="py-2">Actions</th></tr></thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c._id} className="border-b">
                    <td className="py-2">{c.name}</td>
                    <td className="py-2">{c.slug}</td>
                    <td className="py-2"><span className={`badge ${c.isActive === false ? "rose" : "emerald"}`}>{c.isActive === false ? "No" : "Yes"}</span></td>
                    <td className="py-2">
                      <button onClick={() => openEdit(c)} className="mr-2 text-blue-600 font-semibold hover:underline">Edit</button>
                      <button onClick={() => setDeleteId(c._id)} className="text-rose-600 font-semibold hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit category" : "New category"}>
        <form onSubmit={submit} className="space-y-3">
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required />
          <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 text-slate-600 font-semibold hover:bg-slate-100 transition">Cancel</button>
            <button disabled={busy} className="btn-primary">{busy ? "Saving…" : "Save"}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal open={!!deleteId} title="Delete category" message="This cannot be undone." confirmText="Delete" loading={busy} onConfirm={remove} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
