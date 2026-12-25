"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Verified = {
  transactionId: string;
  status: string;
  amount: number;
  currency: string;
  order?: { _id: string; amount: number; status: string; paymentStatus: string; paidAt?: string };
};

export default function PaymentStatus({ mode }: { mode: "success" | "fail" | "cancel" }) {
  const params = useSearchParams();
  const transactionId = params.get("transactionId");
  const orderId = params.get("orderId");
  const callbackStatus = params.get("status");
  const [data, setData] = useState<Verified | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!transactionId && !orderId) {
      setLoading(false);
      setError("Missing payment reference.");
      return;
    }
    api<Verified>(transactionId ? `/payments/verify/${transactionId}` : `/orders/${orderId}`)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [transactionId, orderId]);

  const paid = data?.status === "paid" || data?.order?.paymentStatus === "paid";
  const failed = data?.status === "failed" || callbackStatus === "failed" || data?.order?.status === "cancelled";

  return (
    <main className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">
        {mode === "success" ? "Payment successful" : mode === "fail" ? "Payment failed" : "Payment cancelled"}
      </h1>

      {loading && <p className="mt-6 text-slate-500">Verifying payment status…</p>}
      {!loading && error && <p className="mt-6 text-rose-600">{error}</p>}

      {!loading && !error && data && (
        <div className="mt-6 rounded-xl border p-4 text-left text-sm">
          <p>Transaction: {data.transactionId}</p>
          <p>Amount: ${data.amount} {data.currency}</p>
          {data.order && <p>Order: {data.order._id.slice(-8)} · {data.order.status} · {data.order.paymentStatus}</p>}
          {paid && <p className="mt-2 font-semibold text-emerald-700">Verified as paid.</p>}
          {failed && <p className="mt-2 font-semibold text-rose-700">Verified as not completed.</p>}
        </div>
      )}

      {!loading && !error && !data && <p className="mt-6 text-slate-500">No payment record found.</p>}

      <div className="mt-6 flex justify-center gap-3">
        {paid ? (
          <Link href="/dashboard/user/orders" className="rounded-lg bg-blue-600 px-4 py-2 text-white">View order</Link>
        ) : (
          <Link href="/browse" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Try again</Link>
        )}
        <Link href="/" className="rounded-lg border px-4 py-2">Home</Link>
      </div>
    </main>
  );
}
