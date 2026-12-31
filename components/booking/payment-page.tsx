"use client";

import { useEffect, useState } from "react";
import { FiArrowLeft, FiLock, FiShield } from "react-icons/fi";
import { BookingProgress } from "./booking-shell";
import { BookingSummary } from "./booking-summary";
import { BookingState, formatINR, calculatePrice } from "@/lib/booking";
import { loadBookingState, saveBookingState } from "@/lib/booking-state";
import Link from "next/link";

const methods = [
  ["card", "Card", "Credit or debit card"],
  ["upi", "UPI", "Google Pay, PhonePe, Paytm"],
  ["net-banking", "Net Banking", "Supported bank account"],
  ["qr", "QR", "Scan & pay"],
] as const;

export function PaymentPage() {
  const [state, setState] = useState<BookingState>(loadBookingState);
  const [method, setMethod] = useState<(typeof methods)[number][0]>("card");
  const [gatewayMessage, setGatewayMessage] = useState("");

  useEffect(() => setState(loadBookingState()), []);
  const price = calculatePrice(state);

  function preparePayment() {
    const next = { ...state, paymentMethod: method, paymentStatus: "pending" as const, bookingReference: state.bookingReference ?? `CC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}` };
    setState(next);
    saveBookingState(next);
    setGatewayMessage("Payment gateway is not configured yet. No payment has been taken and no reservation is confirmed.");
  }

  return (
    <>
      <BookingProgress active={4} />
      <main className="flex-1 bg-surface py-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <Link href="/booking/guest-details" className="mb-gutter-md inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-primary"><FiArrowLeft /> Guest Details</Link>
          <div className="grid grid-cols-1 items-start gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-xl lg:col-span-8">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Step 5 · Secure Checkout</span>
                <h1 className="font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Choose a Payment Method</h1>
              </div>
              <div className="grid grid-cols-2 gap-gutter-md sm:grid-cols-4" role="tablist" aria-label="Payment methods">
                {methods.map(([id, label, description]) => (
                  <button key={id} type="button" role="tab" aria-selected={method === id} onClick={() => setMethod(id)} className={`rounded-lg p-gutter-md text-left ${method === id ? "border-2 border-primary bg-surface-card" : "border border-outline-subtle bg-surface-card hover:border-primary"}`}>
                    <span className="block font-headline text-title-md font-bold text-on-surface">{label}</span>
                    <span className="mt-1 block font-body text-body-sm text-on-surface-muted">{description}</span>
                  </button>
                ))}
              </div>

              {method === "card" && (
                <section className="grid grid-cols-1 gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface sm:col-span-2">Card Number<input type="text" inputMode="numeric" placeholder="•••• •••• •••• ••••" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface tabular-nums" /></label>
                  <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">Expiry Date<input type="text" placeholder="MM/YY" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" /></label>
                  <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">Security Code<input type="password" placeholder="CVV" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" /></label>
                  <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface sm:col-span-2">Name on Card<input type="text" placeholder="Name shown on card" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md uppercase text-on-surface" /></label>
                </section>
              )}
              {method === "upi" && (
                <section className="flex flex-col gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl">
                  <label className="flex flex-col gap-1.5 font-label text-label-sm uppercase tracking-wider text-on-surface">UPI ID / VPA<input type="text" placeholder="name@bank" className="rounded-md border border-outline bg-surface px-4 py-3 font-body text-body-md text-on-surface" /></label>
                </section>
              )}
              {(method === "net-banking" || method === "qr") && (
                <section className="rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl">
                  <p className="font-body text-body-md text-on-surface-muted">{method === "qr" ? "A live QR can be issued only by the verified payment gateway." : "The secure gateway can redirect to supported bank accounts after integration."}</p>
                </section>
              )}

              {gatewayMessage && (
                <div role="status" className="flex flex-col gap-gutter-sm rounded-md border border-outline bg-surface-sand px-gutter-lg py-gutter-md font-body text-body-md text-on-surface">
                  <p>{gatewayMessage}</p>
                  <Link href="/booking/success" className="w-fit font-label text-label-sm uppercase tracking-wider text-primary underline">
                    View Pending Booking Status
                  </Link>
                </div>
              )}
              <div className="flex flex-col items-center justify-between gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg sm:flex-row">
                <span className="flex items-center gap-2 font-body text-body-sm text-on-surface-muted"><FiShield className="text-primary" /> Payment fields must be tokenized through a PCI-compliant gateway.</span>
                <button type="button" onClick={preparePayment} className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary"><FiLock /> Prepare {formatINR(price.total)}</button>
              </div>
            </div>
            <div className="lg:col-span-4"><BookingSummary state={state} /></div>
          </div>
        </div>
      </main>
    </>
  );
}
