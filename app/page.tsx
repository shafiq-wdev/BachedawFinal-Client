"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { ListingSkeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; category?: { name: string }; condition: string; location?: string };
type Category = { _id: string; name: string; slug: string };

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ items: Listing[] }>("/listings?limit=8&sort=newest")
      .then((r) => setListings(r.items))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
    api<Category[]>("/categories")
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl font-extrabold sm:text-5xl">Buy and sell with confidence</h1>
            <p className="mt-4 max-w-xl text-slate-600">
              Discover real, verified listings from trusted sellers. Browse by category, price, and location.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/browse" className="rounded-lg bg-blue-600 px-5 py-2.5 text-white">
                Browse listings
              </Link>
              <Link href="/register" className="rounded-lg border border-slate-300 px-5 py-2.5">
                Start selling
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured listings</h2>
          <Link href="/browse" className="text-sm text-blue-600">
            View all
          </Link>
        </div>
        {loading ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ListingSkeleton key={i} />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No listings yet" message="Check back soon or list your item." />
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((l) => (
              <Link key={l._id} href={`/listings/${l._id}`} className="rounded-xl border border-slate-200 p-4 hover:shadow">
                <div className="aspect-square w-full rounded-lg bg-slate-100" />
                <h3 className="mt-3 font-semibold">{l.title}</h3>
                <p className="text-sm text-slate-500">
                  {l.category?.name} · {l.condition}
                </p>
                <p className="mt-1 font-bold">${l.price}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Create account", "Choose buyer or seller and complete your profile."],
              ["2", "Browse or list", "Find real listings or publish yours for review."],
              ["3", "Secure checkout", "Pay through a verified payment provider."],
              ["4", "Receive & review", "Track your order and leave a feedback review."],
            ].map(([n, title, text]) => (
              <li key={n} className="rounded-xl bg-white p-5 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">{n}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Categories</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link key={c._id} href={`/browse?category=${c._id}`} className="rounded-full border border-slate-300 px-4 py-2 hover:border-blue-500">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold">Why choose Bechedaw</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Verified sellers", "Secure payments", "Buyer protection"].map((f) => (
              <div key={f} className="rounded-xl bg-white/10 p-5">
                <h3 className="font-semibold">{f}</h3>
                <p className="mt-1 text-sm text-slate-300">Trusted processes from listing to delivery.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Testimonials</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {["Great marketplace, fast checkout.", "Sold my item quickly.", "Buyer support was helpful."].map((t, i) => (
            <blockquote key={i} className="rounded-xl border border-slate-200 p-5">
              “{t}”
              <footer className="mt-2 text-sm text-slate-500">Verified user</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
}
