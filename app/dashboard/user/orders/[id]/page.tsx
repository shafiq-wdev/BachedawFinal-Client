"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useToast } from "@/components/ToastProvider";
import Modal from "@/components/Modal";
import ConfirmModal from "@/components/ConfirmModal";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Order = {
  _id: string;
  listing: { _id: string; title: string; images?: string[]; category?: { name: string } } | string;
  seller: { _id: string; name: string } | string;
  amount: number;
  status: string;
  paymentStatus: string;
  shippingAddress?: string;
  createdAt: string;
  paidAt?: string;
};

export default function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [deliverOpen, setDeliverOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const load = () => api<Order>(`/orders/${id}`).then(setOrder).catch(() => setNotFound(true)).finally(() => setLoading(false));

  useEffect(() => {
    if (id) load();
  }, [id]);

  const markDelivered = async () => {
    setSubmitting(true);
    try {
      await api(`/orders/${id}`, { method: "PATCH", body: JSON.stringify({ status: "delivered" }) });
      toast("Order marked delivered", "success");
      setDeliverOpen(false);
      load();
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api("/reviews", { method: "POST", body: JSON.stringify({ order: id, rating, comment }) });
      toast("Review submitted", "success");
      setReviewOpen(false);
      setComment("");
    } catch (e: any) {
      toast(e.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="space-y-3"><Skeleton className="h-8 w-48" /><Skeleton className="h-40 w-full" /></div>;
  if (notFound || !order) return <EmptyState title="Order not found" message="Check the link or try again." />;

  const listing = typeof order.listing === "object" ? order.listing : null;
  const seller = typeof order.seller === "object" ? order.seller : null;

  return (
    <div>
      <Link href="/dashboard/user/orders" className="text-sm text-blue-600">← Orders</Link>
      <h2 className="mt-2 text-xl font-bold">Order {order._id.slice(-8)}</h2>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border p-4">
          <h3 className="font-semibold">Items</h3>
          <p className="mt-2">{listing?.title ?? "Listing"}</p>
          <p className="text-sm text-slate-600">{listing?.category?.name}</p>
          <p className="mt-1 font-bold">${order.amount}</p>
        </div>
        <div className="rounded-xl border p-4">
          <h3 className="font-semibold">Status</h3>
          <p className="mt-2">Order: {order.status}</p>
          <p>Payment: {order.paymentStatus}</p>
          <p className="text-sm text-slate-600">Seller: {seller?.name ?? "Seller"}</p>
          <p className="text-sm text-slate-600">Placed: {new Date(order.createdAt).toLocaleString()}</p>
          {order.paidAt && <p className="text-sm text-slate-600">Paid: {new Date(order.paidAt).toLocaleString()}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button onClick={() => setDeliverOpen(true)} className="rounded-lg bg-emerald-600 px-4 py-2 text-white">Mark Delivered</button>
        <button onClick={() => setReviewOpen(true)} className="rounded-lg border px-4 py-2">Review</button>
        <button onClick={() => setReceiptOpen(true)} className="rounded-lg border px-4 py-2">Receipt</button>
      </div>

      <ConfirmModal
        open={deliverOpen}
        title="Mark as delivered?"
        message="This will update the order status to delivered."
        confirmText="Mark Delivered"
        loading={submitting}
        onConfirm={markDelivered}
        onCancel={() => setDeliverOpen(false)}
      />

      <Modal open={reviewOpen} onClose={() => setReviewOpen(false)} title="Write a review">
        <form onSubmit={submitReview} className="space-y-3">
          <select className="w-full rounded-lg border px-3 py-2" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} star{r > 1 ? "s" : ""}</option>)}
          </select>
          <textarea className="w-full rounded-lg border px-3 py-2" placeholder="Your review" value={comment} onChange={(e) => setComment(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setReviewOpen(false)} className="rounded-lg border px-3 py-1.5">Cancel</button>
            <button disabled={submitting} className="rounded-lg bg-blue-600 px-3 py-1.5 text-white disabled:opacity-50">Submit</button>
          </div>
        </form>
      </Modal>

      <Modal open={receiptOpen} onClose={() => setReceiptOpen(false)} title="Receipt">
        <div className="space-y-1 text-sm">
          <p>Order: {order._id}</p>
          <p>Item: {listing?.title ?? "Listing"}</p>
          <p>Amount: ${order.amount}</p>
          <p>Payment: {order.paymentStatus}</p>
          <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <div className="mt-4 flex justify-end">
          <button onClick={() => window.print()} className="rounded-lg border px-3 py-1.5">Print</button>
        </div>
      </Modal>
    </div>
  );
}
