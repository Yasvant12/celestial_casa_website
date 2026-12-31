"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import { BookingProgress } from "./booking-shell";
import { BookingSummary } from "./booking-summary";
import { loadBookingState, saveBookingState } from "@/lib/booking-state";
import { BookingState, sampleRooms } from "@/lib/booking";

export function RoomDetailsPage({ roomId }: { roomId: string }) {
  const [state, setState] = useState<BookingState>(loadBookingState);
  const [mainImage, setMainImage] = useState(0);
  const room = sampleRooms.find((item) => item.id === roomId) ?? sampleRooms[0];

  useEffect(() => {
    const current = loadBookingState();
    const next = { ...current, roomId: room.id };
    setState(next);
    saveBookingState(next);
  }, [room.id]);

  return (
    <>
      <BookingProgress active={1} />
      <main className="flex-1 bg-surface py-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <Link href="/booking" className="mb-gutter-md inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-primary"><FiArrowLeft /> Back to available rooms</Link>

          <div className="mb-gutter-xl grid grid-cols-12 gap-gutter-md">
            <div className="col-span-12 lg:col-span-9">
              <div className="aspect-[16/9] overflow-hidden rounded-lg border border-outline-subtle bg-surface-sand">
                <Image key={room.gallery[mainImage]} src={room.gallery[mainImage]} alt={room.name} width={1200} height={675} sizes="(min-width: 1024px) 75vw, 100vw" priority className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="col-span-12 grid grid-cols-4 gap-gutter-sm lg:col-span-3 lg:grid-cols-1">
              {room.gallery.map((image, index) => (
                <button key={image} type="button" onClick={() => setMainImage(index)} aria-label={`View ${room.name} image ${index + 1}`} className={`aspect-[4/3] overflow-hidden rounded-md bg-surface-sand ${mainImage === index ? "border-2 border-primary" : "border border-outline-subtle"}`}>
                  <Image src={image} alt="" width={320} height={240} sizes="(min-width: 1024px) 20vw, 25vw" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-xl lg:col-span-8">
              <section className="flex flex-col gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">{room.category} Accommodation</span>
                  <h1 className="mt-1 font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">{room.name}</h1>
                  <p className="mt-3 max-w-2xl font-body text-body-md leading-relaxed text-on-surface-muted">{room.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-gutter-md border-t border-outline-subtle pt-gutter-md sm:grid-cols-4">
                  {[
                    ["Room Size", room.size],
                    ["Bedding", room.bed],
                    ["Max Occupancy", `${room.maxOccupancy} Guests`],
                    ["View", room.view],
                  ].map(([label, value]) => (
                    <div key={label}><span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">{label}</span><span className="mt-1 block font-headline text-title-md font-bold text-on-surface">{value}</span></div>
                  ))}
                </div>
              </section>

              <section className="grid grid-cols-1 gap-gutter-xl rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl md:grid-cols-2">
                <div>
                  <h2 className="font-headline text-headline-sm font-bold text-on-surface">Room Amenities</h2>
                  <ul className="mt-gutter-md flex flex-col gap-2 font-body text-body-sm text-on-surface-muted">
                    {["Plush linens and pillow menu", "High-speed Wi-Fi and work desk", "Smart television", "Climate control", "Digital safe and room service"].map((item) => <li key={item} className="flex items-center gap-2"><FiCheck className="text-primary" />{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h2 className="font-headline text-headline-sm font-bold text-on-surface">Bathroom &amp; Policies</h2>
                  <ul className="mt-gutter-md flex flex-col gap-2 font-body text-body-sm text-on-surface-muted">
                    {["Walk-in shower and toiletries", "Check-in: 1:00 PM", "Check-out: 11:00 AM", "Sample free cancellation up to 48 hours"].map((item) => <li key={item} className="flex items-center gap-2"><FiCheck className="text-primary" />{item}</li>)}
                  </ul>
                </div>
              </section>
            </div>
            <div className="lg:col-span-4">
              <BookingSummary state={state} />
              <Link href={`/booking/${room.id}/rate`} className="mt-gutter-md flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary hover:bg-primary-deep">
                Continue to Select Rate <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
