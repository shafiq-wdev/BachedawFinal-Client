"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { ListingSkeleton, EmptyState } from "@/components/Skeleton";

type Listing = { _id: string; title: string; price: number; description?: string; images?: string[]; category?: { name: string }; condition: string; location?: string; seller?: { name?: string } };
type Category = { _id: string; name: string; slug: string };

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ items: Listing[] }>("/listings?limit=8&featured=true")
      .then((r) => (r.items?.length ? setListings(r.items) : api<{ items: Listing[] }>("/listings?limit=8&sort=newest").then((r2) => setListings(r2.items))))
      .catch(() => setListings([]))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
    api<Category[]>("/categories")
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500" />
        <div className="absolute inset-0 bg-[url('/images/hero.svg')] bg-cover bg-center opacity-60 mix-blend-overlay" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white tracking-wide mb-4 block">
                New arrivals added daily
              </span>
              <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
                Buy and sell <span className="text-pink-200">with confidence</span>
              </h1>
              <p className="text-lg text-white/90 max-w-lg mb-8 leading-relaxed">
                Discover real, verified listings from trusted sellers. Browse by category, price, and location.
              </p>
              <div className="flex gap-3">
                <Link href="/browse" className="rounded-xl bg-white px-6 py-3 text-blue-600 font-semibold hover:bg-blue-50 transition shadow-lg">
                  Browse listings
                </Link>
                <Link href="/register" className="rounded-xl border border-white px-6 py-3 text-white font-semibold hover:bg-white/10 transition">
                  Start selling
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <div className="relative rounded-2xl overflow-hidden border border-white/30 shadow-2xl">
                <img src="/images/hero.svg" alt="Bechedaw marketplace hero" className="w-full h-auto block" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold tracking-tight">Featured listings</h2>
          <Link href="/browse" className="text-sm font-semibold text-blue-600 hover:underline">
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
            {listings.map((l, i) => (
              <Link key={l._id} href={`/listings/${l._id}`} className={`colorful-card ${["pink","purple","blue","emerald","amber"][i % 5]}`}>
                <div className="aspect-square w-full rounded-xl bg-slate-100 mb-3 relative overflow-hidden">
                  {l.images?.[0] ? (
                    <img src={l.images[0]} alt={l.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm font-medium">No image</div>
                  )}
                </div>
                <h3 className="font-semibold">{l.title}</h3>
                {l.description && <p className="mt-1 text-xs text-slate-500 line-clamp-2">{l.description}</p>}
                <p className="mt-1 text-xs text-slate-500">{l.category?.name} · {l.seller?.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="font-bold text-blue-600">${l.price}</p>
                  <span className="text-xs rounded-full bg-slate-200 px-2 py-0.5">{l.condition}</span>
                </div>
                {l.location && <p className="mt-1 text-xs text-slate-400">{l.location}</p>}
                <span className="mt-3 inline-block text-xs font-semibold text-blue-600">View Details →</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="section-head">
            <h2 className="text-2xl font-extrabold tracking-tight">How it works</h2>
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["1", "Create account", "Choose buyer or seller and complete your profile.", "blue"],
              ["2", "Browse or list", "Find real listings or publish yours for review.", "pink"],
              ["3", "Secure checkout", "Pay through a verified payment provider.", "purple"],
              ["4", "Receive & review", "Track your order and leave a feedback review.", "emerald"],
            ].map(([n, title, text, color]) => (
              <li key={n} className={`colorful-card ${color}`}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold">{n}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="section-head">
          <h2 className="text-2xl font-extrabold tracking-tight">Popular Categories</h2>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link key={c._id} href={`/browse?category=${c._id}`} className={`rounded-full border px-4 py-2 font-medium transition hover:-translate-y-0.5 ${["border-pink-200 bg-pink-50 text-pink-700 hover:border-pink-400 hover:bg-pink-100","border-purple-200 bg-purple-50 text-purple-700 hover:border-purple-400 hover:bg-purple-100","border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400 hover:bg-blue-100","border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-100","border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-400 hover:bg-amber-100"][c.name.length % 5]}`}>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-8 lg:p-12 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
              <svg width="100%" height="100%" preserveAspectRatio="none">
                <path d="M0 0 C 200 0 400 200 600 0 C 800 0 1000 200 1200 0 V 400 H 0 Z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight mb-2 relative z-10">Why choose Bechedaw</h2>
            <p className="text-blue-100 mb-8 max-w-xl relative z-10">
              Trusted processes from listing to delivery, built for buyers and sellers who value safety.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 relative z-10">
              {["Verified sellers", "Secure payments", "Buyer protection"].map((f) => (
                <div key={f} className="rounded-xl bg-white/15 p-5 backdrop-blur-sm border border-white/20">
                  <h3 className="font-semibold">{f}</h3>
                  <p className="mt-1 text-sm text-blue-200">Trusted processes from listing to delivery.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="section-head">
          <h2 className="text-2xl font-extrabold tracking-tight">Testimonials</h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {["Great marketplace, fast checkout.", "Sold my item quickly.", "Buyer support was helpful."].map((t, i) => (
            <blockquote key={i} className={`colorful-card ${["pink","purple","blue"][i % 3]}`}>
              <p className="text-sm italic text-slate-600">“{t}”</p>
              <footer className="mt-2 text-xs text-slate-500 font-medium">Verified user</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-orange-500 p-10 md:p-16 text-center shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%25%22 height=%22100%25%22 viewBox=%220 0 1200 400%22><path d=%22M0 0 C 200 0 400 200 600 0 C 800 0 1000 200 1200 0 V 400 H 0 Z%22 fill=%22%23ffffff%22 opacity=%220.15%22/%3E</svg>')] bg-cover opacity-30" />
            <h2 className="text-3xl font-extrabold text-white mb-3 relative z-10">Ready to buy or sell?</h2>
            <p className="text-white/90 text-lg mb-8 relative z-10 max-w-md mx-auto">
              Explore listings or create your seller profile today.
            </p>
            <div className="mt-6 flex justify-center gap-3 relative z-10">
              <Link href="/browse" className="btn-primary">Browse listings</Link>
              <Link href="/register" className="btn-outline text-white border-white">Start selling</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
