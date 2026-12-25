import Link from "next/link";

export default function Unauthorized() {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="inline-block mb-4 rounded-full bg-amber-100 p-3">
        <p className="text-5xl font-extrabold text-amber-600">🔒</p>
      </div>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Unauthorized</h1>
      <p className="mt-2 text-slate-600">You do not have permission to view this page.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/login" className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-white font-semibold shadow-lg transform hover:-translate-y-0.5 active:scale-95">
          Login
        </Link>
        <Link href="/" className="rounded-xl border border-slate-300 px-5 py-2.5 font-semibold hover:bg-slate-100 transition">Home</Link>
      </div>
    </main>
  );
}
