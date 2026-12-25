"use client";

import { useEffect, useState } from "react";
import { authClient } from "./auth-client";

export function useSession() {
  const [data, setData] = useState<any>(null);
  const [isPending, setIsPending] = useState(true);

  useEffect(() => {
    let mounted = true;
    authClient
      .getSession()
      .then((res: any) => {
        if (mounted) setData(res?.data ?? null);
      })
      .catch(() => {
        if (mounted) setData(null);
      })
      .finally(() => {
        if (mounted) setIsPending(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { data, isPending };
}
