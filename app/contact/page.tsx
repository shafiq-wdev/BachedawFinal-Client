"use client";

import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/ToastProvider";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Thanks! Your message has been sent.", "success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl bg-gradient-to-br from-pink-50 to-blue-50 p-8 border border-slate-100 shadow-sm mb-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-blue-900">Contact us</h1>
      </div>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        <button className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition transform hover:-translate-y-0.5 active:scale-95">
          Send message
        </button>
      </form>
      <p className="mt-6 text-sm text-center">
        New here? <Link href="/register" className="text-blue-600 font-semibold hover:underline">Create an account</Link>
      </p>
    </main>
  );
}
