"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ListingSkeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; category?: { name: string }; condition: string; location?: string };
type Category = { _id: string; name: string; slug: string };

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    api<Category[]>("/categories")
      .then((cats) => setCategory(cats.find((c) => c.slug === slug) ?? null))
      .catch(() => setCategory(null));
  }, [slug]);

  useEffect(() => {
    if (!category) return;
    setLoading(true);
    api<{ items: Listing[] }>(`/listings?category=${category._id}&limit=24`)
      .then((r) => setListings(r.items))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  }, [category?._id]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">{category?.name ?? "Category"}</h1>
      <p className="mt-1 text-sm text-slate-600">
        {category ? `Browse listings in ${category.name}.` : "Category not found."}
      </p>

      {loading ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <ListingSkeleton key={i} />)}
        </div>
      ) : listings.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="No listings in this category" message="Try another category or check back later." />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((l, i) => (
            <Link key={l._id} href={`/listings/${l._id}`} className={`colorful-card ${["pink","purple","blue","emerald","amber"][i % 5]}`}>
              <div className="aspect-video w-full rounded-xl bg-slate-100 mb-3 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-medium">Image</div>
              </div>
              <h2 className="mt-3 font-semibold">{l.title}</h2>
              <p className="text-sm text-slate-500">{l.condition}{l.location ? ` · ${l.location}` : ""}</p>
              <p className="mt-1 font-bold text-blue-600">${l.price}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
