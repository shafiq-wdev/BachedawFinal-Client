"use client";

import { Suspense } from "react";
import PaymentStatus from "@/components/PaymentStatus";

export default function PaymentSuccess() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Verifying…</div>}>
      <PaymentStatus mode="success" />
    </Suspense>
  );
}
