import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RoomsAccommodationPage } from "@/components/rooms/rooms-accommodation";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore Standard and Premium rooms at Hotel Celestial Casa in Ashiyana, Lucknow.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <RoomsAccommodationPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
