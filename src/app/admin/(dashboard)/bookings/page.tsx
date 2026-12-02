import type { Metadata } from "next";
import { Suspense } from "react";
import BookingsScreen from "@/admin/bookings/BookingsScreen";

export const metadata: Metadata = { title: "Booking requests" };

export default function BookingsPage() {
  return (
    <Suspense fallback={<div className="h-[640px] animate-pulse rounded-3xl bg-pearl" aria-hidden="true" />}>
      <BookingsScreen />
    </Suspense>
  );
}
