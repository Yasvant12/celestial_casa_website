"use client";

import Image from "next/image";
import { calculatePrice, formatDate, formatINR } from "@/lib/booking";
import type { BookingState } from "@/lib/booking";

export function BookingSummary({ state, compact = false }: { state: BookingState; compact?: boolean }) {
  const price = calculatePrice(state);
  return (
    <aside className="flex flex-col gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg shadow-[0_20px_50px_-22px_rgba(29,27,22,0.16)] lg:sticky lg:top-24">
      <div className="flex gap-gutter-md border-b border-outline-subtle pb-gutter-md">
        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-surface-sand">
          <Image src={price.room.image} alt={price.room.name} width={192} height={160} sizes="96px" className="h-full w-full object-cover" />
        </div>
        <div>
          <span className="font-label text-label-sm uppercase tracking-wider text-primary">Sample rate</span>
          <h3 className="font-headline text-title-lg font-bold text-on-surface">{price.room.name}</h3>
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-md border border-outline-subtle bg-surface p-gutter-md font-body text-body-sm">
        <div className="flex justify-between gap-3"><span className="text-on-surface-muted">Check-in</span><span className="text-right font-semibold text-on-surface">{formatDate(state.search.checkin)}</span></div>
        <div className="flex justify-between gap-3"><span className="text-on-surface-muted">Check-out</span><span className="text-right font-semibold text-on-surface">{formatDate(state.search.checkout)}</span></div>
        <div className="flex justify-between"><span className="text-on-surface-muted">Stay</span><span className="font-semibold text-primary">{price.nights} Night{price.nights === 1 ? "" : "s"}</span></div>
        <div className="flex justify-between"><span className="text-on-surface-muted">Guests</span><span className="font-semibold text-on-surface">{state.search.rooms} Room · {state.search.adults} Adults · {state.search.children} Children</span></div>
      </div>
      {!compact && (
        <div className="flex flex-col gap-2 font-body text-body-sm">
          <div className="flex justify-between text-on-surface-muted"><span>{price.nights} nights × room tariff</span><span>{formatINR(price.roomSubtotal)}</span></div>
          {price.mealSubtotal > 0 && <div className="flex justify-between text-on-surface-muted"><span>{price.plan.name}</span><span>{formatINR(price.mealSubtotal)}</span></div>}
          <div className="flex justify-between text-on-surface-muted"><span>Estimated taxes (12%)</span><span>{formatINR(price.taxes)}</span></div>
          <div className="mt-1 flex justify-between border-t border-outline-subtle pt-gutter-md font-headline text-title-lg font-bold text-on-surface">
            <span>Estimated total</span><span className="text-primary">{formatINR(price.total)}</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">Sample pricing for UI design only. Final tax, availability, and policy confirmation require hotel verification.</p>
        </div>
      )}
    </aside>
  );
}
