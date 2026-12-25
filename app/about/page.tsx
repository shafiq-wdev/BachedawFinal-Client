import Link from "next/link";

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 lg:p-12 border border-slate-100 shadow-sm mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-blue-900 mb-3">About Bechedaw</h1>
        <p className="text-slate-700 leading-relaxed">
          Bechedaw is a marketplace that connects buyers and sellers through a safe, transparent experience.
          Every listing is reviewed before it goes live, and payments are handled through trusted providers.
        </p>
      </div>
      <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
        <p>
          We focus on verified sellers, clear listing details, and buyer protection so you can buy and sell with confidence.
        </p>
        <p>
          Join thousands of users trading everyday items, electronics, fashion, and more — all in one colorful place.
        </p>
      </div>
      <div className="mt-10 flex gap-3">
        <Link href="/browse" className="btn-primary">Browse listings</Link>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </div>
    </main>
  );
}
