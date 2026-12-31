"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiShield } from "react-icons/fi";
import { BookingProgress } from "./booking-shell";
import { BookingSummary } from "./booking-summary";
import { BookingState, defaultGuest } from "@/lib/booking";
import { loadBookingState, saveBookingState } from "@/lib/booking-state";

export function GuestDetailsPage() {
  const [state, setState] = useState<BookingState>(loadBookingState);
  const [gstOpen, setGstOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setState(loadBookingState());
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accepted) {
      setError("Please accept the privacy notice and booking terms.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const guest = {
      firstName: String(form.get("firstName") ?? "").trim(),
      lastName: String(form.get("lastName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      countryCode: String(form.get("countryCode") ?? "+91"),
      mobile: String(form.get("mobile") ?? "").trim(),
      additionalGuest: String(form.get("additionalGuest") ?? "").trim(),
      arrivalTime: String(form.get("arrivalTime") ?? ""),
      specialRequests: String(form.get("specialRequests") ?? "").trim(),
    };
    if (!guest.firstName || !guest.lastName || !guest.email || !guest.mobile) {
      setError("Complete all required guest information.");
      return;
    }
    const next = { ...state, guest };
    saveBookingState(next);
    window.location.assign("/booking/payment");
  }

  return (
    <>
      <BookingProgress active={3} />
      <main className="flex-1 bg-surface py-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <Link href="/booking/celestial-suite/rate" className="mb-gutter-md inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-primary"><FiArrowLeft /> Rate Selection</Link>
          <div className="mb-gutter-lg">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary">Step 4 · Guest Information</span>
            <h1 className="font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Who Is Checking In?</h1>
          </div>
          <div className="grid grid-cols-1 items-start gap-gutter-2xl lg:grid-cols-12">
            <form onSubmit={submit} className="flex flex-col gap-gutter-xl lg:col-span-8">
              <section className="grid grid-cols-1 gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl sm:grid-cols-2">
                {([
                  ["firstName", "First Name", "text"],
                  ["lastName", "Last Name", "text"],
                  ["email", "Email Address", "email"],
                ] as [keyof typeof defaultGuest, string, string][]).map(([name, label, type]) => (
                  <label key={name} className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
                    {label} <span className="text-primary">*</span>
                    <input name={name} type={type} required defaultValue={String(state.guest[name] ?? "")} className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface focus:border-primary" />
                  </label>
                ))}
                <div className="grid grid-cols-12 gap-gutter-md sm:col-span-2">
                  <label className="col-span-4 flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
                    Country Code
                    <select name="countryCode" defaultValue={state.guest.countryCode} className="rounded-md border border-outline bg-surface px-3 py-3 font-body text-body-md text-on-surface">
                      <option value="+91">India (+91)</option>
                      <option value="+971">UAE (+971)</option>
                      <option value="+44">UK (+44)</option>
                      <option value="+1">USA (+1)</option>
                    </select>
                  </label>
                  <label className="col-span-8 flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
                    Mobile Number *
                    <input name="mobile" type="tel" required defaultValue={state.guest.mobile} className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md tabular-nums text-on-surface" />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
                  Additional Guest Name
                  <input name="additionalGuest" type="text" defaultValue={state.guest.additionalGuest} placeholder="Optional" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
                  Estimated Arrival Time
                  <select name="arrivalTime" defaultValue={state.guest.arrivalTime} className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface">
                    <option>1:00 PM – 3:00 PM</option>
                    <option>3:00 PM – 6:00 PM</option>
                    <option>6:00 PM – 10:00 PM</option>
                    <option>Late Night (After 10 PM)</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface sm:col-span-2">
                  Special Requests
                  <textarea name="specialRequests" rows={4} defaultValue={state.guest.specialRequests} placeholder="Airport pickup, extra pillows, celebration setup..." className="resize-y rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" />
                </label>
              </section>

              <section className="rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg">
                <label className="flex cursor-pointer items-center gap-3 font-headline text-title-md text-on-surface">
                  <input type="checkbox" checked={gstOpen} onChange={(event) => setGstOpen(event.target.checked)} className="rounded-sm text-primary" />
                  Add GST Details for Business Travel (Optional)
                </label>
                {gstOpen && (
                  <div className="mt-gutter-md grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                    <input name="gstin" placeholder="Company GSTIN" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md uppercase" />
                    <input name="company" placeholder="Registered Company Name" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md" />
                  </div>
                )}
              </section>

              <label className="flex items-start gap-3 rounded-md border border-outline-subtle bg-surface-card p-gutter-md font-body text-body-sm text-on-surface-muted">
                <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} className="mt-0.5 text-primary" />
                I agree to the booking terms and confirm that my personal information may be used to manage this reservation.
              </label>
              {error && <p role="alert" className="rounded-md border border-secondary bg-secondary-tint px-gutter-md py-gutter-sm font-body text-body-sm text-on-secondary">{error}</p>}
              <div className="flex flex-col items-center justify-between gap-gutter-md sm:flex-row">
                <span className="flex items-center gap-2 font-body text-body-sm text-on-surface-muted"><FiShield className="text-primary" /> No payment is charged until the secure gateway confirms it.</span>
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary hover:bg-primary-deep">Continue to Payment <FiArrowRight /></button>
              </div>
            </form>
            <div className="lg:col-span-4"><BookingSummary state={state} /></div>
          </div>
        </div>
      </main>
    </>
  );
}
