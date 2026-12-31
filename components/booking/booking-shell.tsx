"use client";

import Link from "next/link";

const steps = [
  { label: "Availability", href: "/booking" },
  { label: "Room", href: "/booking/celestial-suite" },
  { label: "Rate", href: "/booking/celestial-suite/rate" },
  { label: "Guest", href: "/booking/guest-details" },
  { label: "Payment", href: "/booking/payment" },
];

export function BookingProgress({ active }: { active: number }) {
  return (
    <nav aria-label="Booking progress" className="border-b border-outline-subtle bg-surface-card">
      <div className="mx-auto flex max-w-[1360px] overflow-x-auto px-gutter-md md:px-gutter-xl">
        {steps.map((step, index) => (
          <Link
            key={step.label}
            href={step.href}
            className={`relative flex min-w-[92px] flex-1 items-center justify-center gap-2 py-gutter-md text-center font-label text-label-sm uppercase tracking-wider ${
              index === active ? "text-primary" : index < active ? "text-on-surface-muted" : "text-on-surface-muted/70"
            }`}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
              index === active ? "border-primary bg-primary text-on-primary" : "border-outline text-on-surface-muted"
            }`}>
              {index + 1}
            </span>
            <span>{step.label}</span>
            {index === active && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-secondary" />}
          </Link>
        ))}
      </div>
    </nav>
  );
}
