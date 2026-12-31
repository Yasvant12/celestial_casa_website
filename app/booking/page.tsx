import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { AvailabilityPage } from "@/components/booking/availability-page";
import { BookingSearch, defaultBookingSearch } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Available Rooms",
  description: "Search and compare available rooms and suites at Hotel Celestial Casa, Ashiyana, Lucknow.",
  alternates: { canonical: "/booking" },
  robots: { index: false, follow: false },
};

export default async function BookingAvailabilityPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const get = (name: keyof BookingSearch) => {
    const value = params[name];
    return Array.isArray(value) ? value[0] : value;
  };
  const initialSearch: BookingSearch = {
    checkin: get("checkin") || defaultBookingSearch.checkin,
    checkout: get("checkout") || defaultBookingSearch.checkout,
    rooms: Number(get("rooms")) || defaultBookingSearch.rooms,
    adults: Number(get("adults")) || defaultBookingSearch.adults,
    children: Number(get("children")) || defaultBookingSearch.children,
  };

  return (
    <StitchInteractions>
      <SiteHeader />
      <AvailabilityPage initialSearch={initialSearch} />
      <SiteFooter />
    </StitchInteractions>
  );
}
