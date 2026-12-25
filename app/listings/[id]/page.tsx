"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, EmptyState } from "@/components/Skeleton";

type Listing = {
  _id: string;
  title: string;
  description?: string;
  price: number;
  images?: string[];
  condition: string;
  location?: string;
  status: string;
  category?: { name: string };
  seller?: { name: string; email?: string };
};

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    api<Listing>(`/listings/${id}`)
      .then(setListing)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="mx-auto max-w-3xl px-4 py-10"><Skeleton className="h-80 w-full" /><Skeleton className="mt-4 h-24 w-full" /></main>;
  if (notFound || !listing) return <main className="mx-auto max-w-3xl px-4 py-10"><EmptyState title="Listing not found" message="It may have been removed or is not approved yet." /></main>;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/browse" className="text-sm text-blue-600">← Back to listings</Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="aspect-square rounded-xl bg-slate-100" />
        <div>
          <h1 className="text-2xl font-bold">{listing.title}</h1>
          <p className="mt-2 text-2xl font-extrabold">${listing.price}</p>
          <p className="mt-2 text-sm text-slate-600">{listing.category?.name} · {listing.condition}{listing.location ? ` · ${listing.location}` : ""}</p>
          <p className="mt-4 whitespace-pre-line">{listing.description || "No description provided."}</p>
          <p className="mt-4 text-sm text-slate-500">Sold by {listing.seller?.name}</p>
        </div>
      </div>
    </main>
  );
}
