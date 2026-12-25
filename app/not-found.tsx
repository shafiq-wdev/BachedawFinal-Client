import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="inline-block mb-4 rounded-full bg-pink-100 p-3">
        <p className="text-5xl font-extrabold text-pink-600">404</p>
      </div>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-white font-semibold shadow-lg transform hover:-translate-y-0.5 active:scale-95">
          Go home
        </Link>
      </div>
    </main>
  );
}
