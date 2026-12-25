"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Review = { _id: string; rating: number; comment?: string; createdAt: string; reviewer?: { name?: string } | string; target?: { name?: string } | string; listing?: { title: string } | string };

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Review[]>("/admin/reviews").then(setReviews).catch(() => setReviews([])).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-head mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Reviews</h2>
      </div>
      {loading ? <div className="mt-4 space-y-2"><Skeleton className="h-12 w-full" /></div>
        : reviews.length === 0 ? <div className="mt-4"><EmptyState title="No reviews" /></div>
        : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b"><th className="py-2">Rating</th><th className="py-2">Reviewer</th><th className="py-2">Target</th><th className="py-2">Listing</th><th className="py-2">Comment</th></tr></thead>
              <tbody>
                {reviews.map((r) => (
                  <tr key={r._id} className="border-b align-top">
                    <td className="py-2"><span className="text-amber-600 font-semibold">{"★".repeat(r.rating)}</span></td>
                    <td className="py-2">{typeof r.reviewer === "object" ? r.reviewer?.name : "—"}</td>
                    <td className="py-2">{typeof r.target === "object" ? r.target?.name : "—"}</td>
                    <td className="py-2">{typeof r.listing === "object" ? r.listing?.title : "—"}</td>
                    <td className="py-2">{r.comment ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}
