"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiChevronRight, FiFilter, FiSliders } from "react-icons/fi";
import { BookingProgress } from "./booking-shell";
import { BookingSearch, calculatePrice, formatDate, formatINR, nightsBetween, sampleRooms } from "@/lib/booking";
import { loadBookingState, saveBookingState } from "@/lib/booking-state";

type Props = { initialSearch: BookingSearch };

export function AvailabilityPage({ initialSearch }: Props) {
  const [search, setSearch] = useState(initialSearch);
  const [categories, setCategories] = useState<string[]>(["Suite", "Premium", "Terrace", "Standard"]);
  const [breakfastOnly, setBreakfastOnly] = useState(false);
  const [familyOnly, setFamilyOnly] = useState(false);
  const [sort, setSort] = useState("recommended");
  const [modifyOpen, setModifyOpen] = useState(false);

  useEffect(() => {
    const state = loadBookingState();
    saveBookingState({ ...state, search: initialSearch, roomId: null });
  }, [initialSearch.checkin, initialSearch.checkout, initialSearch.rooms, initialSearch.adults, initialSearch.children]);

  const rooms = useMemo(() => {
    const filtered = sampleRooms.filter((room) =>
      categories.includes(room.category) &&
      (!breakfastOnly || room.breakfast) &&
      (!familyOnly || room.familyReady),
    );
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.baseNightlyRate - b.baseNightlyRate);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.baseNightlyRate - a.baseNightlyRate);
    if (sort === "category") return [...filtered].sort((a, b) => a.category.localeCompare(b.category));
    return filtered;
  }, [breakfastOnly, categories, familyOnly, sort]);

  const nights = nightsBetween(search.checkin, search.checkout);

  function updateSearch(next: BookingSearch) {
    setSearch(next);
    const state = loadBookingState();
    saveBookingState({ ...state, search: next, roomId: null });
  }

  function selectRoom(roomId: string) {
    const state = loadBookingState();
    saveBookingState({ ...state, search, roomId });
  }

  return (
    <>
      <BookingProgress active={0} />
      <section aria-label="Search summary" className="border-b border-outline-subtle bg-surface-card py-gutter-md">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-gutter-md px-gutter-md md:px-gutter-xl lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <div>
              <span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Check-in</span>
              <span className="font-body text-body-sm font-semibold text-on-surface">{formatDate(search.checkin)}</span>
            </div>
            <div>
              <span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Check-out</span>
              <span className="font-body text-body-sm font-semibold text-on-surface">{formatDate(search.checkout)}</span>
            </div>
            <div>
              <span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Stay</span>
              <span className="font-body text-body-sm font-semibold text-primary">{nights} Nights</span>
            </div>
            <div>
              <span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Guests &amp; Rooms</span>
              <span className="font-body text-body-sm font-semibold text-on-surface">{search.rooms} Room · {search.adults} Adults · {search.children} Children</span>
            </div>
          </div>
          <button type="button" onClick={() => setModifyOpen((open) => !open)} className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-gutter-lg py-2 font-label text-label-sm uppercase tracking-wider text-primary hover:bg-primary hover:text-on-primary">
            <FiSliders aria-hidden="true" /> Modify Search
          </button>
        </div>
        {modifyOpen && (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              updateSearch({
                checkin: String(form.get("checkin")),
                checkout: String(form.get("checkout")),
                rooms: Number(form.get("rooms")),
                adults: Number(form.get("adults")),
                children: Number(form.get("children")),
              });
              setModifyOpen(false);
            }}
            className="mx-auto mt-gutter-md grid max-w-[1360px] grid-cols-2 gap-gutter-md px-gutter-md pt-gutter-md md:px-gutter-xl sm:grid-cols-3 lg:grid-cols-6"
          >
            {["checkin", "checkout"].map((field) => (
              <label key={field} className="flex flex-col gap-1 font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
                {field === "checkin" ? "Check-in" : "Check-out"}
                <input name={field} type="date" defaultValue={search[field as "checkin" | "checkout"]} className="rounded-sm border border-outline bg-surface px-3 py-2 font-body text-body-sm text-on-surface" />
              </label>
            ))}
            {[
              ["rooms", "Rooms", [1, 2, 3]],
              ["adults", "Adults", [1, 2, 3, 4]],
              ["children", "Children", [0, 1, 2]],
            ].map(([name, label, values]) => (
              <label key={String(name)} className="flex flex-col gap-1 font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
                {label}
                <select name={String(name)} defaultValue={String(search[name as "rooms" | "adults" | "children"])} className="rounded-sm border border-outline bg-surface px-3 py-2 font-body text-body-sm text-on-surface">
                  {(values as number[]).map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
            ))}
            <button type="submit" className="rounded-full bg-primary px-gutter-lg py-2.5 font-label text-label-sm uppercase tracking-wider text-on-primary">Update Search</button>
          </form>
        )}
      </section>

      <main className="flex-1 py-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="mb-gutter-xl flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="h-px w-6 bg-secondary" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Direct Best-Rate Guarantee</span>
              </div>
              <h1 className="font-display text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Available Rooms &amp; Suites</h1>
              <p className="mt-1 font-body text-body-sm text-on-surface-muted">Showing {rooms.length} curated sanctuaries for your stay in Ashiyana, Lucknow</p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <label htmlFor="sort-rooms" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Sort by:</label>
              <select id="sort-rooms" value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-full border border-outline bg-surface-card px-4 py-2 font-body text-body-sm text-on-surface">
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="category">Room Category</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <aside aria-label="Filter Rooms" className="flex flex-col gap-gutter-lg rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg lg:col-span-3 lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-outline-subtle pb-gutter-sm">
                <h2 className="flex items-center gap-2 font-headline text-title-md font-bold text-on-surface"><FiFilter /> Refine Results</h2>
                <button type="button" onClick={() => { setCategories(["Suite", "Premium", "Terrace", "Standard"]); setBreakfastOnly(false); setFamilyOnly(false); }} className="font-label text-label-sm uppercase tracking-wider text-primary">Reset</button>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-label text-label-sm uppercase tracking-wider text-on-surface">Room Category</h3>
                {["Suite", "Premium", "Terrace", "Standard"].map((category) => (
                  <label key={category} className="flex cursor-pointer items-center gap-2.5 font-body text-body-sm text-on-surface-muted">
                    <input type="checkbox" checked={categories.includes(category)} onChange={(event) => setCategories((current) => event.target.checked ? [...current, category] : current.filter((item) => item !== category))} className="rounded-sm text-primary" />
                    {category === "Suite" ? "Celestial Suite" : category === "Premium" ? "Premium Deluxe" : category === "Terrace" ? "Garden Terrace" : "Standard Sanctuary"}
                  </label>
                ))}
              </div>
              <div className="flex flex-col gap-2 border-t border-outline-subtle pt-gutter-sm">
                <h3 className="font-label text-label-sm uppercase tracking-wider text-on-surface">Preferences</h3>
                <label className="flex cursor-pointer items-center gap-2.5 font-body text-body-sm text-on-surface-muted"><input type="checkbox" checked={breakfastOnly} onChange={(event) => setBreakfastOnly(event.target.checked)} className="rounded-sm text-primary" />Complimentary Breakfast</label>
                <label className="flex cursor-pointer items-center gap-2.5 font-body text-body-sm text-on-surface-muted"><input type="checkbox" checked={familyOnly} onChange={(event) => setFamilyOnly(event.target.checked)} className="rounded-sm text-primary" />Family / Extra Guest Ready</label>
              </div>
              <p className="rounded-md border border-outline-subtle bg-surface p-gutter-sm font-body text-body-sm text-on-surface-muted">Sample availability for UI development. Final inventory should come from the hotel booking system.</p>
            </aside>

            <div className="flex flex-col gap-gutter-lg lg:col-span-9">
              {rooms.length === 0 ? (
                <div className="rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl text-center">
                  <h2 className="font-headline text-headline-sm text-on-surface">No rooms match these filters</h2>
                  <p className="mt-2 font-body text-body-md text-on-surface-muted">Reset filters or modify your stay details.</p>
                </div>
              ) : rooms.map((room) => {
                const price = calculatePrice({ ...loadBookingState(), search, roomId: room.id });
                return (
                  <article key={room.id} className="grid grid-cols-1 overflow-hidden rounded-lg border border-outline-subtle bg-surface-card shadow-[0_16px_42px_-20px_rgba(29,27,22,0.12)] transition-colors hover:border-secondary md:grid-cols-12">
                    <div className="relative min-h-[260px] overflow-hidden bg-surface-sand md:col-span-5">
                      <Image src={room.image} alt={room.name} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover transition-transform duration-image-reveal hover:scale-105" />
                      <span className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 font-label text-label-sm ${room.status === "Available" ? "bg-tertiary-tint text-on-tertiary" : "bg-secondary-tint text-on-secondary"}`}>{room.status}{room.remaining ? ` · ${room.remaining} Left` : ""}</span>
                    </div>
                    <div className="flex flex-col gap-gutter-md p-gutter-lg md:col-span-7">
                      <div>
                        <span className="font-label text-label-sm uppercase tracking-wider text-primary">{room.category} Accommodation</span>
                        <h2 className="mt-1 font-headline text-headline-sm font-bold text-on-surface">{room.name}</h2>
                      </div>
                      <p className="line-clamp-3 font-body text-body-sm leading-relaxed text-on-surface-muted">{room.description}</p>
                      <div className="grid grid-cols-2 gap-gutter-sm border-y border-outline-subtle py-gutter-md font-body text-body-sm text-on-surface-muted">
                        <span>King / Twin Bed</span><span>Up to {room.maxOccupancy} Guests</span><span>{room.size}</span><span>Wi-Fi · Climate Control</span>
                      </div>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-gutter-md">
                        <div>
                          <span className="block font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Sample from</span>
                          <span className="font-headline text-headline-sm font-bold text-on-surface">{formatINR(room.baseNightlyRate)}</span>
                          <span className="font-body text-body-sm text-on-surface-muted"> / night</span>
                          <span className="block font-body text-body-sm text-on-surface-muted">{nights} nights · {formatINR(price.total)} estimated total</span>
                        </div>
                        <Link href={`/booking/${room.id}`} onClick={() => selectRoom(room.id)} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-sm uppercase tracking-wider text-on-primary hover:bg-primary-deep">
                          Select Room <FiChevronRight />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
