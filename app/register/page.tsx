"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useToast } from "@/components/ToastProvider";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

export default function Register() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [role, setRole] = useState<"user" | "seller">("user");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email address";
    if (!password) e.password = "Password is required";
    else if (!passwordRegex.test(password)) e.password = "Password must be at least 6 characters with one uppercase and one lowercase letter";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrors({});
    try {
      const res = await authClient.signUp.email({
        name,
        email,
        password,
        role,
        profileImage: profileImage || undefined,
      } as any);
      if (res.error) throw new Error(res.error.message ?? "Registration failed");
      toast("Account created successfully", "success");
      router.push(role === "seller" ? "/dashboard/user/become-seller" : "/dashboard/user");
    } catch (err: any) {
      const msg = err.message || "Registration failed";
      if (msg.includes("already exists") || msg.includes("unique")) {
        setErrors({ email: "Email address is already registered" });
        toast("Email already registered", "error");
      } else {
        toast(msg, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 mb-8 border border-slate-100 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-blue-900">Create Account</h1>
        <p className="mt-1 text-sm text-slate-600">Join Bechedaw.com and start buying or selling today.</p>
      </div>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Full Name</label>
          <input
            className={`w-full rounded-xl border px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.name ? "border-rose-500 ring-1 ring-rose-500" : "border-slate-300"}`}
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          {errors.name && <p className="text-xs text-rose-600">{errors.name}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            className={`w-full rounded-xl border px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.email ? "border-rose-500 ring-1 ring-rose-500" : "border-slate-300"}`}
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && <p className="text-xs text-rose-600">{errors.email}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            className={`w-full rounded-xl border px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.password ? "border-rose-500 ring-1 ring-rose-500" : "border-slate-300"}`}
            placeholder="••••••••"
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {errors.password && <p className="text-xs text-rose-600">{errors.password}</p>}
          <p className="text-xs text-slate-500">Min 6 characters, at least one uppercase and one lowercase letter.</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Profile Image URL (optional)</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-4 py-3 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="https://example.com/avatar.jpg"
            type="url"
            value={profileImage}
            onChange={(e) => setProfileImage(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">I want to</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("user")}
              className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${role === "user" ? "bg-blue-50 border-blue-200 text-blue-600" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
            >
              Buy
            </button>
            <button
              type="button"
              onClick={() => setRole("seller")}
              className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${role === "seller" ? "bg-blue-50 border-blue-200 text-blue-600" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
            >
              Sell
            </button>
          </div>
          <input type="hidden" />
          {role === "seller" && (
            <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-3">
              Seller accounts require admin approval before you can create listings. Your status will be "pending" until approved.
            </p>
          )}
        </div>
        <button
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white font-semibold shadow-lg transform hover:-translate-y-0.5 active:scale-95 transition disabled:opacity-50"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-sm text-center">
        Already have an account? <Link href="/login" className="text-blue-600 font-semibold hover:underline">Sign in</Link>
      </p>
    </main>
  );
}
