import type { Metadata } from "next";
import { Suspense } from "react";
import ManageBooking from "@/components/booking/ManageBooking";

export const metadata: Metadata = {
  title: "Manage your booking - Mercury CRM",
  robots: { index: false, follow: false },
};

export default function ManageBookingPage() {
  return (
    <section className="bg-mcd-surface py-14 sm:py-20">
      <div className="container-x max-w-2xl">
        <Suspense fallback={<p className="text-center text-sm text-mcd-muted">Loading your booking…</p>}>
          <ManageBooking />
        </Suspense>
      </div>
    </section>
  );
}
