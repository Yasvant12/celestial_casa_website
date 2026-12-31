"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiDownload, FiHome, FiPrinter } from "react-icons/fi";
import { BookingState, calculatePrice, formatDate, formatINR } from "@/lib/booking";
import { loadBookingState } from "@/lib/booking-state";

export function BookingSuccessPage() {
  const [state, setState] = useState<BookingState>(loadBookingState);
  useEffect(() => setState(loadBookingState()), []);
  const price = calculatePrice(state);
  const confirmed = state.paymentStatus === "verified";

  return (
    <main className="flex-1 bg-surface py-section-sm">
      <div className="mx-auto max-w-[1000px] px-gutter-md md:px-gutter-xl">
        <section className="flex flex-col items-center gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl text-center shadow-[0_24px_60px_-24px_rgba(21,54,40,0.16)]">
          <div className={`flex h-16 w-16 items-center justify-center rounded-full ${confirmed ? "bg-tertiary-tint text-primary" : "bg-secondary-tint text-on-secondary"}`}>
            <span className="font-headline text-headline-md">{confirmed ? "✓" : "…"}</span>
          </div>
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">{confirmed ? "Verified Booking" : "Payment Pending"}</span>
          <h1 className="font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">{confirmed ? "Your Stay Is Confirmed" : "Awaiting Payment Verification"}</h1>
          <p className="max-w-xl font-body text-body-md text-on-surface-muted">
            {confirmed
              ? "The hotel reservation has been verified and your confirmation details are ready."
              : "No confirmation can be shown until the backend verifies successful payment and inventory allocation."}
          </p>
        </section>

        <section className="mt-gutter-xl grid grid-cols-1 overflow-hidden rounded-lg border border-outline-subtle bg-surface-card md:grid-cols-12">
          <div className="p-gutter-xl md:col-span-8">
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">{state.bookingReference ? `Booking Reference · ${state.bookingReference}` : "Temporary reference not yet issued"}</span>
            <h2 className="mt-1 font-headline text-headline-md font-bold text-on-surface">{price.room.name}</h2>
            <div className="mt-gutter-lg grid grid-cols-1 gap-gutter-md font-body text-body-sm sm:grid-cols-2">
              <div><span className="block text-on-surface-muted">Guest</span><span className="font-semibold text-on-surface">{state.guest.firstName ? `${state.guest.firstName} ${state.guest.lastName}` : "Guest details pending"}</span></div>
              <div><span className="block text-on-surface-muted">Check-in</span><span className="font-semibold text-on-surface">{formatDate(state.search.checkin)} · 1:00 PM</span></div>
              <div><span className="block text-on-surface-muted">Check-out</span><span className="font-semibold text-on-surface">{formatDate(state.search.checkout)} · 11:00 AM</span></div>
              <div><span className="block text-on-surface-muted">Guests</span><span className="font-semibold text-on-surface">{state.search.rooms} Room · {state.search.adults} Adults · {state.search.children} Children</span></div>
            </div>
          </div>
          <div className="flex flex-col justify-between border-t border-outline-subtle p-gutter-xl md:col-span-4 md:border-l md:border-t-0">
            <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Estimated / Payable</span>
            <span className="font-headline text-headline-md font-bold text-primary">{formatINR(price.total)}</span>
            <span className="mt-2 font-body text-body-sm text-on-surface-muted">Payment status: {confirmed ? "Verified" : "Not verified"}</span>
          </div>
        </section>

        <div className="mt-gutter-xl flex flex-wrap justify-center gap-gutter-md">
          <button type="button" disabled={!confirmed} onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-sm uppercase tracking-wider text-on-primary disabled:cursor-not-allowed disabled:opacity-40"><FiPrinter /> Print Confirmation</button>
          <button type="button" disabled={!confirmed} className="inline-flex items-center gap-2 rounded-full border border-outline px-6 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface disabled:cursor-not-allowed disabled:opacity-40"><FiDownload /> Download Voucher</button>
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-label text-label-sm uppercase tracking-wider text-primary"><FiHome /> Return to Homepage</Link>
        </div>
      </div>
    </main>
  );
}
