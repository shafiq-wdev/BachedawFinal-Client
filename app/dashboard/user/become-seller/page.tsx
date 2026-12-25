"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/lib/useSession";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";

export default function BecomeSeller() {
  const { data } = useSession();
  const user = data?.user as { sellerStatus?: string } | undefined;
  const { toast } = useToast();
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [nidOrDocument, setNidOrDocument] = useState("");
  const [note, setNote] = useState("");
  const [documents, setDocuments] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api("/applications", {
        method: "POST",
        body: JSON.stringify({
          businessName,
          businessDescription,
          nidOrDocument,
          note,
          documents: documents ? documents.split(",").map((d) => d.trim()) : [],
        }),
      });
      toast("Application submitted", "success");
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Become a seller</h2>
      </div>
      <p className="mt-1 text-sm text-slate-600 mb-4">Current seller status: {user?.sellerStatus ?? "not applied"}</p>

      {user?.sellerStatus === "approved" ? (
        <p className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm">You are an approved seller. Manage listings from the seller dashboard.</p>
      ) : (
        <form onSubmit={submit} className="mt-6 max-w-lg space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Business name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} required />
          <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Business description" value={businessDescription} onChange={(e) => setBusinessDescription(e.target.value)} required />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="NID / document number" value={nidOrDocument} onChange={(e) => setNidOrDocument(e.target.value)} required />
          <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Why do you want to sell?" value={note} onChange={(e) => setNote(e.target.value)} />
          <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Document URLs (comma separated)" value={documents} onChange={(e) => setDocuments(e.target.value)} />
          <button disabled={loading} className="btn-primary">{loading ? "Submitting…" : "Submit application"}</button>
        </form>
      )}

      <Link href="/dashboard/seller" className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline">Go to seller dashboard</Link>
    </div>
  );
}
