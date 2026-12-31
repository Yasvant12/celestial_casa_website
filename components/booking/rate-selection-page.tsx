"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { BookingProgress } from "./booking-shell";
import { BookingSummary } from "./booking-summary";
import { loadBookingState, saveBookingState } from "@/lib/booking-state";
import { BookingState, formatINR, sampleRatePlans, sampleRooms } from "@/lib/booking";

export function RateSelectionPage({ roomId }: { roomId: string }) {
  const [state, setState] = useState<BookingState>(loadBookingState);
  const room = sampleRooms.find((item) => item.id === roomId) ?? sampleRooms[0];

  useEffect(() => {
    const current = loadBookingState();
    const next = { ...current, roomId: room.id };
    setState(next);
  }, [room.id]);

  function selectPlan(planId: BookingState["ratePlanId"]) {
    const next = { ...state, roomId: room.id, ratePlanId: planId };
    setState(next);
    saveBookingState(next);
  }

  return (
    <>
      <BookingProgress active={2} />
      <main className="flex-1 bg-surface py-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <Link href={`/booking/${room.id}`} className="mb-gutter-md inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-primary"><FiArrowLeft /> Room Details</Link>
          <div className="grid grid-cols-1 items-start gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-xl lg:col-span-8">
              <section className="rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg">
                <div className="grid grid-cols-12 gap-gutter-md">
                  <div className="col-span-12 aspect-[16/8] overflow-hidden rounded-md sm:col-span-4">
                    <Image src={room.image} alt={room.name} width={640} height={320} sizes="(min-width: 640px) 30vw, 100vw" className="h-full w-full object-cover" />
                  </div>
                  <div className="col-span-12 flex flex-col justify-center sm:col-span-8">
                    <span className="font-label text-label-sm uppercase tracking-widest text-primary">Selected Room</span>
                    <h1 className="font-headline text-headline-md font-bold text-on-surface">{room.name}</h1>
                    <p className="font-body text-body-sm text-on-surface-muted">{room.size} · {room.bed} · Up to {room.maxOccupancy} guests</p>
                  </div>
                </div>
              </section>

              <section className="flex flex-col gap-gutter-lg">
                <div className="border-b border-outline-subtle pb-gutter-md">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">Step 2 · Rate Plan &amp; Meals</span>
                  <h2 className="font-headline text-headline-md font-bold text-on-surface">Choose Your Meal Plan</h2>
                </div>
                <div className="flex flex-col gap-gutter-md">
                  {sampleRatePlans.map((plan) => (
                    <label key={plan.id} className={`flex cursor-pointer flex-col justify-between gap-gutter-md rounded-lg p-gutter-lg sm:flex-row sm:items-center ${state.ratePlanId === plan.id ? "border-2 border-primary bg-surface-card" : "border border-outline-subtle bg-surface-card hover:border-primary"}`}>
                      <div className="flex items-start gap-gutter-md">
                        <input type="radio" name="meal-plan" checked={state.ratePlanId === plan.id} onChange={() => selectPlan(plan.id)} className="mt-1 text-primary" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-headline text-title-md font-bold text-on-surface">{plan.name}</span>
                            {plan.recommended && <span className="rounded-full bg-tertiary-tint px-2.5 py-0.5 font-label text-label-sm text-on-tertiary">Recommended</span>}
                          </div>
                          <span className="mt-1 block font-body text-body-sm text-on-surface-muted">{plan.description}</span>
                        </div>
                      </div>
                      <div className="shrink-0 text-left sm:text-right">
                        <span className={`font-headline text-title-lg font-bold ${state.ratePlanId === plan.id ? "text-primary" : "text-on-surface"}`}>+ {formatINR(plan.nightlySurcharge)}</span>
                        <span className="block font-body text-body-sm text-on-surface-muted">per room / night</span>
                      </div>
                    </label>
                  ))}
                </div>
                <p className="rounded-md border border-outline-subtle bg-surface-card p-gutter-md font-body text-body-sm text-on-surface-muted">
                  Design placeholder: the rates, inclusions, cancellation rules, and taxes above are sample data and must be replaced with verified hotel inventory and policy data.
                </p>
              </section>
            </div>
            <div className="lg:col-span-4">
              <BookingSummary state={{ ...state, roomId: room.id }} />
              <Link href="/booking/guest-details" className="mt-gutter-md flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary hover:bg-primary-deep">
                Continue to Guest Details <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
