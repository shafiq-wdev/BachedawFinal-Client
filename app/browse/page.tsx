"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { api } from "@/lib/api";
import { ListingSkeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; category?: { name: string }; condition: string; location?: string };
type Category = { _id: string; name: string };

function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);

  const params = new URLSearchParams(searchParams.toString());
  const q = {
    search: params.get("search") || "",
    category: params.get("category") || "",
    minPrice: params.get("minPrice") || "",
    maxPrice: params.get("maxPrice") || "",
    condition: params.get("condition") || "",
    location: params.get("location") || "",
    sort: params.get("sort") || "newest",
    page: params.get("page") || "1",
    limit: params.get("limit") || "12",
  };

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.set("page", "1");
    router.replace(`/browse?${next.toString()}`);
  };

  useEffect(() => {
    api<Category[]>("/categories").then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (q.search) qs.set("search", q.search);
    if (q.category) qs.set("category", q.category);
    if (q.minPrice) qs.set("minPrice", q.minPrice);
    if (q.maxPrice) qs.set("maxPrice", q.maxPrice);
    if (q.condition) qs.set("condition", q.condition);
    if (q.location) qs.set("location", q.location);
    qs.set("sort", q.sort);
    qs.set("page", q.page);
    qs.set("limit", q.limit);

    setLoading(true);
    api<{ items: Listing[]; page: number; pages: number }>(`/listings?${qs}`)
      .then((r) => {
        setListings(r.items);
        setMeta({ page: r.page, pages: r.pages });
      })
      .catch(() => {
        setListings([]);
        setMeta({ page: 1, pages: 1 });
      })
      .finally(() => setLoading(false));
  }, [q.search, q.category, q.minPrice, q.maxPrice, q.condition, q.location, q.sort, q.page, q.limit]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Browse listings</h1>

      <div className="mt-6 grid gap-3 md:grid-cols-6">
        <input
          placeholder="Search title/description"
          className="rounded-lg border px-3 py-2 md:col-span-2"
          value={q.search}
          onChange={(e) => update("search", e.target.value)}
        />
        <select className="rounded-lg border px-3 py-2" value={q.category} onChange={(e) => update("category", e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <input placeholder="Min price" className="rounded-lg border px-3 py-2" value={q.minPrice} onChange={(e) => update("minPrice", e.target.value)} />
        <input placeholder="Max price" className="rounded-lg border px-3 py-2" value={q.maxPrice} onChange={(e) => update("maxPrice", e.target.value)} />
        <select className="rounded-lg border px-3 py-2" value={q.condition} onChange={(e) => update("condition", e.target.value)}>
          <option value="">Any condition</option>
          <option value="new">New</option>
          <option value="used">Used</option>
        </select>
        <input placeholder="Location" className="rounded-lg border px-3 py-2 md:col-span-2" value={q.location} onChange={(e) => update("location", e.target.value)} />
        <select className="rounded-lg border px-3 py-2" value={q.sort} onChange={(e) => update("sort", e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price low to high</option>
          <option value="price_desc">Price high to low</option>
          <option value="views">Most viewed</option>
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <ListingSkeleton key={i} />)
          : listings.length === 0
            ? <div className="md:col-span-3"><EmptyState title="No listings found" message="Adjust your filters or try a different search." /></div>
            : listings.map((l, i) => (
                <Link key={l._id} href={`/listings/${l._id}`} className={`colorful-card ${["pink","purple","blue","emerald","amber"][i % 5]}`}>
                  <div className="aspect-video w-full rounded-xl bg-slate-100 mb-3 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-medium">Image</div>
                  </div>
                  <h2 className="mt-3 font-semibold">{l.title}</h2>
                  <p className="text-sm text-slate-500">{l.category?.name} · {l.condition}{l.location ? ` · ${l.location}` : ""}</p>
                  <p className="mt-1 font-bold text-blue-600">${l.price}</p>
                </Link>
              ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button disabled={meta.page <= 1} onClick={() => update("page", String(meta.page - 1))} className="rounded-lg border px-3 py-1 disabled:opacity-40">
          Previous
        </button>
        <span className="text-sm">
          Page {meta.page} of {meta.pages}
        </span>
        <button disabled={meta.page >= meta.pages} onClick={() => update("page", String(meta.page + 1))} className="rounded-lg border px-3 py-1 disabled:opacity-40">
          Next
        </button>
      </div>
    </main>
  );
}

export default function Browse() {
  return (
    <Suspense fallback={<div className="p-8">Loading…</div>}>
      <BrowseContent />
    </Suspense>
  );
}
