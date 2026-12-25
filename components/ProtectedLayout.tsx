"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/useSession";

type Role = "admin" | "seller" | "user";

export default function ProtectedLayout({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: Role[];
}) {
  const router = useRouter();
  const { data, isPending } = useSession();
  const user = data?.user as { role?: Role; sellerStatus?: string } | undefined;

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (allowedRoles && !allowedRoles.includes(user.role ?? "user")) {
      router.replace("/unauthorized");
    }
  }, [isPending, user, allowedRoles, router]);

  if (isPending) return <div className="p-8 text-center">Loading…</div>;
  if (!user) return null;
  if (allowedRoles && !allowedRoles.includes(user.role ?? "user")) return null;

  return <>{children}</>;
}

export function useCurrentUser() {
  const { data } = useSession();
  return data?.user ?? null;
}

export { Link };
