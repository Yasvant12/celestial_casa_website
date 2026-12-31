"use client";

import Image from "next/image";
import { useState } from "react";
import {
  FiArrowRight,
  FiCoffee,
  FiPhone,
  FiShield,
  FiWifi,
  FiMapPin,
  FiCheck,
  FiHome,
  FiSun,
  FiWind,
} from "react-icons/fi";

const rooms = {
  standard: {
    tag: "01 · Guest Sanctuary",
    title: "Standard Room",
    description:
      "A calm, comfortable room with warm interiors, restful bedding, and the everyday essentials for an easy stay in Ashiyana.",
    image: "/images/hotel/room-one.webp",
  },
  premium: {
    tag: "02 · Elevated Comfort",
    title: "Premium Room",
    description:
      "A more spacious, thoughtfully appointed room with refined furnishings and quiet comfort for business travelers and celebration guests.",
    image: "/images/hotel/room-two.webp",
  },
} as const;

type RoomKey = keyof typeof rooms;

export function RoomsAccommodationPage() {
  const [selectedRoom, setSelectedRoom] = useState<RoomKey>("standard");
  const room = rooms[selectedRoom];

  return (
    <main className="flex-1">
      <section aria-label="Stay at Celestial Casa" className="overflow-hidden border-b border-outline-subtle bg-surface pb-section pt-section-sm">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-center gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-lg lg:col-span-5 lg:pr-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-primary">
                  Stay at Celestial Casa
                </span>
              </div>
              <h1 className="font-display text-[36px] font-bold leading-[42px] tracking-[-0.02em] text-on-surface sm:text-[46px] sm:leading-[52px] lg:text-[52px] lg:leading-[58px]">
                Your Space to Relax, Recharge &amp; Feel at Home
              </h1>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <p className="max-w-lg font-body text-body-md leading-relaxed text-on-surface-muted sm:text-body-lg">
                Discover thoughtfully designed accommodation, comfortable surroundings, and warm
                hospitality at Hotel Celestial Casa, Lucknow.
              </p>
              <a href="#rooms-collection" className="group inline-flex items-center gap-gutter-md rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.14em] text-on-primary transition-all hover:-translate-y-0.5 hover:bg-primary-deep">
                <span>Explore Our Rooms</span>
                <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 items-start gap-gutter-md sm:gap-gutter-lg">
                <div className="col-span-12 sm:col-span-7">
                  <div className="aspect-[4/5] overflow-hidden rounded-md bg-surface-sand shadow-[0_24px_60px_-20px_rgba(21,54,40,0.16)]">
                    <Image src="/images/hotel/room-one.webp" alt="Standard room at Hotel Celestial Casa" width={900} height={1125} sizes="(min-width: 1024px) 40vw, 100vw" priority className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                  </div>
                </div>
                <div className="col-span-12 flex flex-col gap-gutter-md sm:col-span-5 sm:gap-gutter-lg sm:pt-gutter-xl">
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-surface-sand shadow-[0_18px_40px_-18px_rgba(21,54,40,0.14)]">
                    <Image src="/images/hotel/room-two.webp" alt="Premium room at Hotel Celestial Casa" width={700} height={525} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                  </div>
                  <div className="relative sm:-ml-6">
                    <div className="absolute -bottom-3 -right-3 hidden h-3/4 w-3/4 rounded-md border border-secondary/55 sm:block" aria-hidden="true" />
                    <div className="relative aspect-square overflow-hidden rounded-md bg-surface-sand shadow-[0_18px_40px_-18px_rgba(21,54,40,0.14)]">
                      <Image src="/images/stitch/stitch-05.webp" alt="Comfortable hotel room interior" width={700} height={700} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="rooms-collection" aria-label="Our rooms collection" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Our Rooms Collection</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Find Your Perfect Stay</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">Two thoughtfully prepared room categories for different stays and budgets.</p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2">
            {(Object.keys(rooms) as RoomKey[]).map((key) => {
              const item = rooms[key];
              const isStandard = key === "standard";
              return (
                <article key={key} className="group flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface-card shadow-[0_18px_45px_-22px_rgba(29,27,22,0.12)]">
                  <div className="aspect-[16/10] overflow-hidden bg-surface-sand">
                    <Image src={item.image} alt={item.title} width={960} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col gap-gutter-md p-gutter-lg sm:p-gutter-xl">
                    <span className="font-label text-label-sm uppercase tracking-[0.18em] text-secondary">{item.tag}</span>
                    <h3 className="font-headline text-headline-md font-bold text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md leading-relaxed text-on-surface-muted">{item.description}</p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {(isStandard
                        ? ["Comfortable Bedding", "Wi-Fi", "Room Service"]
                        : ["Elevated Comfort", "Premium Furnishing", "Business Ready"]
                      ).map((amenity) => (
                        <span key={amenity} className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface-muted">{amenity}</span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-gutter-sm border-t border-outline-subtle pt-gutter-md">
                      <button type="button" onClick={() => { setSelectedRoom(key); document.getElementById("room-detail")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-full bg-primary px-5 py-2.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-primary hover:bg-primary-deep">
                        Explore Room
                      </button>
                      <a href="#room-enquiry" className="rounded-full border border-outline px-5 py-2.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary">
                        Enquire Now
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="room-detail" aria-label="Room details" className="border-b border-outline-subtle bg-surface-card py-section">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-start gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-outline-subtle bg-surface-sand shadow-[0_20px_50px_-20px_rgba(21,54,40,0.16)]">
                <Image key={room.image} src={room.image} alt={room.title} width={1000} height={625} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-3 gap-gutter-sm">
                {["/images/hotel/room-one.webp", "/images/hotel/room-two.webp", "/images/stitch/stitch-05.webp"].map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedRoom(index === 1 ? "premium" : "standard")}
                    aria-label={`View room image ${index + 1}`}
                    className={`aspect-[16/10] overflow-hidden rounded-md bg-surface-sand ${
                      room.image === image ? "border-2 border-primary" : "border border-outline-subtle opacity-80"
                    }`}
                  >
                    <Image src={image} alt="" width={320} height={200} sizes="25vw" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <div role="tablist" aria-label="Room category" className="inline-flex w-fit rounded-full border border-outline-subtle bg-surface p-1">
                {(Object.keys(rooms) as RoomKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selectedRoom === key}
                    onClick={() => setSelectedRoom(key)}
                    className={`rounded-full px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider ${
                      selectedRoom === key ? "bg-primary text-on-primary" : "text-on-surface-muted"
                    }`}
                  >
                    {rooms[key].title.replace(" Room", "")}
                  </button>
                ))}
              </div>
              <span className="font-label text-label-sm uppercase tracking-[0.18em] text-secondary">{room.tag}</span>
              <h2 className="font-headline text-headline-md font-bold text-on-surface">{room.title}</h2>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <p className="font-body text-body-md leading-relaxed text-on-surface-muted">{room.description}</p>
              <ul className="grid grid-cols-1 gap-gutter-sm border-y border-outline-subtle py-gutter-lg font-body text-body-sm text-on-surface sm:grid-cols-2">
                {["Comfortable bedding", "In-room dining", "Wi-Fi access", "Climate control", "Fresh linens", "24-hour assistance"].map((feature) => (
                  <li key={feature} className="flex items-center gap-gutter-sm"><FiCheck className="shrink-0 text-primary" aria-hidden="true" />{feature}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-gutter-md">
                <a href="#room-enquiry" className="rounded-full bg-primary px-7 py-3 font-label text-label-sm uppercase tracking-[0.12em] text-on-primary hover:bg-primary-deep">Enquire About This Room</a>
                <a href="tel:+917054250911" className="rounded-full border border-outline px-6 py-3 font-label text-label-sm uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary">Call +91 7054250911</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="amenities" aria-label="Comfort and amenities" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Comfort &amp; Amenities</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Essential Care Throughout Your Stay</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">Thoughtfully maintained facilities for peace of mind and effortless convenience.</p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FiMapPin, title: "Valet & Guest Parking", text: "Dedicated valet assistance and convenient on-site parking for effortless arrivals." },
              { icon: FiCoffee, title: "In-House Dining", text: "Freshly prepared meals and attentive dining service throughout your stay." },
              { icon: FiShield, title: "Security & Fire Safety", text: "Trained security personnel and round-the-clock safety monitoring." },
              { icon: FiSun, title: "Lawn & Garden Access", text: "Peaceful landscaped outdoor spaces for quiet walks and relaxed mornings." },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex flex-col gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-subtle bg-surface text-primary"><Icon className="text-title-lg" aria-hidden="true" /></span>
                <h3 className="font-headline text-title-lg font-bold text-on-surface">{title}</h3>
                <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-stay" aria-label="Why stay with us" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-center gap-gutter-2xl lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="absolute -bottom-4 -left-4 hidden h-2/3 w-2/3 rounded-md border border-secondary/50 sm:block" aria-hidden="true" />
                <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-outline-subtle bg-surface-sand">
                  <Image src="/images/stitch/stitch-06.webp" alt="Comfortable guest room interior" width={800} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-lg lg:col-span-6">
              <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Why Stay With Us</span>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Thoughtful Hospitality. Comfortable Stays.</h2>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <div className="grid w-full grid-cols-1 gap-gutter-lg pt-gutter-xs sm:grid-cols-2">
                {[
                  [FiHome, "Comfortable Accommodation", "Quiet, well-appointed rooms designed for restful sleep."],
                  [FiMapPin, "Convenient Lucknow Location", "Close to Ashiyana, LDA Colony, and key transit corridors."],
                  [FiWifi, "Modern In-Room Essentials", "Reliable Wi-Fi and practical comforts for every guest."],
                  [FiWind, "Easy, Unhurried Mornings", "Fresh surroundings, attentive care, and a relaxed pace."],
                ].map(([Icon, title, text]) => {
                  const FeatureIcon = Icon as typeof FiHome;
                  return (
                    <div key={title as string} className="flex flex-col gap-gutter-xs border-l-2 border-secondary/70 pl-gutter-md">
                      <FeatureIcon className="mb-gutter-xs text-title-md text-primary" aria-hidden="true" />
                      <h3 className="font-headline text-title-md font-bold text-on-surface">{title as string}</h3>
                      <p className="font-body text-body-sm text-on-surface-muted">{text as string}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="room-enquiry" aria-label="Room enquiry" className="bg-surface-sand/45 py-section-sm">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl shadow-[0_16px_40px_-20px_rgba(29,27,22,0.10)] lg:flex-row lg:items-center md:p-gutter-2xl">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Reservations &amp; Availability</span>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-md">Ready to Plan Your Stay?</h2>
              <p className="font-body text-body-md text-on-surface-muted">Contact our team to enquire about Standard or Premium room availability.</p>
              <div className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs pt-gutter-xs font-body text-body-sm text-on-surface-muted">
                <span>+91 7054250911</span><span>info@celestialcasa.in</span><span>CC-4, Sector-M, Ashiyana</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a href="tel:+917054250911" className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary"><FiPhone aria-hidden="true" />Call to Enquire</a>
              <a href="mailto:info@celestialcasa.in?subject=Room%20Availability%20Enquiry" className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-primary hover:bg-primary-deep">Send an Enquiry</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
