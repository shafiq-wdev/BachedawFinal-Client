"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type User = { _id: string; name?: string; email: string; role: string; sellerStatus?: string; createdAt: string };

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<User[]>("/admin/users").then(setUsers).catch(() => setUsers([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Users</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : users.length === 0 ? <div className="mt-4"><EmptyState title="No users" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Name</th><th className="py-2">Email</th><th className="py-2">Role</th><th className="py-2">Seller status</th><th className="py-2">Joined</th></tr></thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b">
                    <td className="py-2">{u.name ?? "—"}</td>
                    <td className="py-2">{u.email}</td>
                    <td className="py-2"><span className={`badge ${u.role === "admin" ? "rose" : u.role === "seller" ? "blue" : "emerald"}`}>{u.role}</span></td>
                    <td className="py-2"><span className={`badge ${u.sellerStatus === "approved" ? "emerald" : u.sellerStatus === "rejected" ? "rose" : "amber"}`}>{u.sellerStatus ?? "—"}</span></td>
                    <td className="py-2">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}
