"use client";

import { useState } from "react";
import { FiShield, FiX } from "react-icons/fi";

export function ManageBookingPage() {
  const [result, setResult] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <main className="flex-1 bg-surface py-gutter-xl">
      <div className="mx-auto max-w-[1000px] px-gutter-md md:px-gutter-xl">
        <div className="mb-gutter-xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" />
            <span className="font-label text-label-sm uppercase tracking-[0.22em] text-primary">Reservation Desk</span>
          </div>
          <h1 className="mt-gutter-sm font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Manage My Booking</h1>
          <p className="mt-2 flex items-center gap-2 font-body text-body-md text-on-surface-muted"><FiShield className="text-primary" /> Booking information is protected and requires verified backend authentication.</p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            if (!String(form.get("bookingId") ?? "").trim() || !String(form.get("contact") ?? "").trim()) {
              setMessage("Enter both your booking reference and registered email or mobile number.");
              setResult(false);
              return;
            }
            setMessage("Secure verification is not connected yet. No guest information has been retrieved.");
            setResult(false);
          }}
          className="grid grid-cols-1 gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl sm:grid-cols-12"
        >
          <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface sm:col-span-5">
            Booking Confirmation Number
            <input name="bookingId" type="text" required placeholder="e.g. CC-2026-8492" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" />
          </label>
          <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface sm:col-span-5">
            Registered Email or Mobile
            <input name="contact" type="text" required placeholder="Email or mobile number" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" />
          </label>
          <button type="submit" className="self-end rounded-full bg-primary px-6 py-3 font-label text-label-sm uppercase tracking-wider text-on-primary sm:col-span-2">Retrieve</button>
        </form>

        {message && <p role="status" className="mt-gutter-md rounded-md border border-outline-subtle bg-surface-card p-gutter-md font-body text-body-sm text-on-surface">{message}</p>}

        {result && (
          <section className="mt-gutter-xl flex flex-col gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Verified Reservation</span>
                <h2 className="font-headline text-headline-md font-bold text-on-surface">Booking Details</h2>
              </div>
              <span className="rounded-full bg-tertiary-tint px-4 py-1.5 font-label text-label-sm uppercase text-on-tertiary">{cancelled ? "Cancellation Requested" : "Confirmed"}</span>
            </div>
            <div className="rounded-md border border-outline-subtle bg-surface p-gutter-md font-body text-body-sm text-on-surface-muted">
              Verification and cancellation actions require a secure hotel reservations API.
            </div>
            <button type="button" onClick={() => { setCancelled(true); setMessage("Cancellation request interface only — no cancellation has been submitted."); }} className="flex w-fit items-center gap-2 rounded-full border border-outline px-5 py-2.5 font-label text-label-sm uppercase tracking-wider text-on-surface">
              <FiX /> Request Cancellation
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
