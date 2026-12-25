"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Transaction = { _id: string; provider: string; transactionId: string; amount: number; currency: string; status: string; createdAt: string; order?: { _id: string; amount: number; status: string } | string };

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Transaction[]>("/admin/transactions").then(setTransactions).catch(() => setTransactions([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Transactions</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : transactions.length === 0 ? <div className="mt-4"><EmptyState title="No transactions" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Provider</th><th className="py-2">Transaction ID</th><th className="py-2">Amount</th><th className="py-2">Status</th><th className="py-2">Created</th></tr></thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t._id} className="border-b">
                    <td className="py-2">{t.provider}</td>
                    <td className="py-2">{t.transactionId}</td>
                    <td className="py-2">${t.amount} {t.currency}</td>
                    <td className="py-2"><span className={`badge ${t.status === "completed" ? "emerald" : t.status === "failed" ? "rose" : "amber"}`}>{t.status}</span></td>
                    <td className="py-2">{new Date(t.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}
