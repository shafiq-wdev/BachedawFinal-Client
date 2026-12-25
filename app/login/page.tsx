"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";

export default function Login() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "seller">("user");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authClient.signIn.email({ email, password });
      if (res.error) throw new Error(res.error.message ?? "Invalid email or password");
      toast("Welcome back", "success");
      router.push(role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    } catch (err: any) {
      toast(err?.message || "Invalid email or password", "error");
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    try {
      await authClient.signIn.social({ provider: "google", callbackURL: role === "seller" ? "/dashboard/seller" : "/dashboard/user" });
    } catch (err: any) {
      toast(err?.message || "Google login failed", "error");
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold">Login</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <select className="w-full rounded-lg border px-3 py-2" value={role} onChange={(e) => setRole(e.target.value as "user" | "seller")}>
          <option value="user">Buyer</option>
          <option value="seller">Seller</option>
        </select>
      <button disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <button onClick={googleLogin} disabled={loading} className="mt-3 w-full rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50">
          Continue with Google
        </button>
      <p className="mt-4 text-sm">
        New here? <Link href="/register" className="text-blue-600">Create an account</Link>
      </p>
    </main>
  );
}
