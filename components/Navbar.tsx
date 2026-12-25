"use client";

import Link from "next/link";
import { useSession } from "@/lib/useSession";
import { useToast } from "./ToastProvider";

export default function Navbar() {
  const { data } = useSession();
  const user = data?.user as { role?: string } | undefined;
  const { toast } = useToast();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          Bechedaw
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/browse" className="hover:text-blue-600">
            Browse
          </Link>
          {user ? (
            <>
              <Link href="/dashboard/user" className="hover:text-blue-600">
                Dashboard
              </Link>
              <button
                onClick={() => toast(`Signed in as ${user.role}`, "success")}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-white"
              >
                Account
              </button>
            </>
          ) : (
            <Link href="/login" className="rounded-lg bg-blue-600 px-3 py-1.5 text-white">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
