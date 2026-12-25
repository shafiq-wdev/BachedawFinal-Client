"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";

export default function Register() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "seller">("user");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authClient.signUp.email({ name, email, password, role } as any);
      if (res.error) throw new Error(res.error.message ?? "Registration failed");
      toast("Account created", "success");
      router.push(role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    } catch (err: any) {
      toast(err.message || "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold">Register</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Password" type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
        <select className="w-full rounded-lg border px-3 py-2" value={role} onChange={(e) => setRole(e.target.value as "user" | "seller")}>
          <option value="user">Buyer</option>
          <option value="seller">Seller</option>
        </select>
        <button disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account? <Link href="/login" className="text-blue-600">Login</Link>
      </p>
    </main>
  );
}
