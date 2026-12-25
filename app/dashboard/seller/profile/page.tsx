"use client";

import Link from "next/link";
import { useSession } from "@/lib/useSession";

export default function SellerProfile() {
  const { data } = useSession();
  const user = data?.user as { name?: string; email?: string; sellerStatus?: string; role?: string } | undefined;

  return (
    <div className="max-w-lg">
      <div className="rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 border border-slate-100 shadow-sm mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-blue-900">Seller Profile</h2>
      </div>
      <div className="mt-6 space-y-2 rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
        <p className="flex items-center gap-2"><span className="text-blue-500 font-medium">Name:</span> {user?.name ?? "—"}</p>
        <p className="flex items-center gap-2"><span className="text-blue-500 font-medium">Email:</span> {user?.email ?? "—"}</p>
        <p className="flex items-center gap-2"><span className="text-blue-500 font-medium">Role:</span> {user?.role}</p>
        <p className="flex items-center gap-2"><span className="text-blue-500 font-medium">Seller status:</span> <span className={`badge ${user?.sellerStatus === "approved" ? "emerald" : user?.sellerStatus === "rejected" ? "rose" : "amber"}`}>{user?.sellerStatus ?? "pending"}</span></p>
      </div>
      {user?.sellerStatus !== "approved" && (
        <Link href="/dashboard/user/become-seller" className="mt-4 inline-block btn-primary">Update application</Link>
      )}
    </div>
  );
}
