import Link from "next/link";

export default function Unauthorized() {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Unauthorized</h1>
      <p className="mt-2 text-slate-600">You do not have permission to view this page.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/login" className="rounded-lg bg-blue-600 px-4 py-2 text-white">Login</Link>
        <Link href="/" className="rounded-lg border px-4 py-2">Home</Link>
      </div>
    </main>
  );
}
