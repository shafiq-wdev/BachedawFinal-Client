"use client";

import Link from "next/link";
import { useSession } from "@/lib/useSession";
import { useToast } from "./ToastProvider";

export default function Navbar() {
  const { data } = useSession();
  const user = data?.user as { role?: string } | undefined;
  const { toast } = useToast();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-blue-900">
          Bechedaw
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/browse" className="font-medium hover:text-blue-600 transition">
            Browse
          </Link>
          <Link href="/about" className="font-medium hover:text-blue-600 transition">
            About
          </Link>
          <Link href="/contact" className="font-medium hover:text-blue-600 transition">
            Contact
          </Link>
          {user ? (
            <>
              <Link href="/dashboard/user" className="font-medium hover:text-blue-600 transition">
                Dashboard
              </Link>
              <button
                onClick={() => toast(`Signed in as ${user.role}`, "success")}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-white font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition transform hover:-translate-y-0.5 active:scale-95"
              >
                Account
              </button>
            </>
          ) : (
            <Link href="/login" className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-white font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition transform hover:-translate-y-0.5 active:scale-95">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
