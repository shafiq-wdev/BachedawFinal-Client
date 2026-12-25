"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Review = { _id: string; rating: number; comment?: string; createdAt: string; listing?: { title: string } | string; target?: { name?: string } };

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Review[]>("/reviews").then(setReviews).catch(() => setReviews([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Reviews</h2>
      </div>
      {loading ? (
        <div className="mt-4 space-y-2"><Skeleton className="h-16 w-full" /><Skeleton className="h-16 w-full" /></div>
      ) : reviews.length === 0 ? (
        <div className="mt-4"><EmptyState title="No reviews yet" message="Completed orders can be reviewed from order details." /></div>
      ) : (
        <div className="mt-4 space-y-3">
          {reviews.map((r) => (
            <div key={r._id} className={`colorful-card ${["pink","purple","blue","emerald","amber"][r._id.length % 5]}`}>
              <div className="flex items-center justify-between">
                <p className="font-semibold">{typeof r.listing === "object" ? r.listing?.title : "Order"}</p>
                <span className="text-sm text-amber-600">{"★".repeat(r.rating)}</span>
              </div>
              {r.comment && <p className="mt-1 text-sm text-slate-600">{r.comment}</p>}
              <p className="mt-1 text-xs text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
