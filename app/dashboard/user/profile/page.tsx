"use client";

import { useState } from "react";
import { useSession } from "@/lib/useSession";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";

export default function Profile() {
  const { data } = useSession();
  const user = data?.user as { name?: string; email?: string; role?: string; sellerStatus?: string } | undefined;
  const { toast } = useToast();
  const [name, setName] = useState(user?.name ?? "");
  const [loading, setLoading] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res: any = await authClient.updateUser({ name } as any);
      if (res?.error) throw new Error(res.error.message ?? "Update failed");
      toast("Profile updated", "success");
    } catch (e: any) {
      toast(e.message || "Could not update profile", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg">
      <div className="rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 border border-slate-100 shadow-sm mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-blue-900">Profile</h2>
      </div>
      <form onSubmit={save} className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Email" value={user?.email ?? ""} disabled />
        <p className="text-sm text-slate-600 flex items-center gap-2"><span className="text-blue-500 font-medium">Role:</span> {user?.role} · <span className="text-blue-500 font-medium">Seller status:</span> {user?.sellerStatus ?? "n/a"}</p>
        <button disabled={loading} className="btn-primary">{loading ? "Saving…" : "Save profile"}</button>
      </form>
    </div>
  );
}
