import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { BookingSuccessPage } from "@/components/booking/success-page";

export const metadata: Metadata = {
  title: "Booking Status",
  description: "View verified Hotel Celestial Casa booking status.",
  robots: { index: false, follow: false },
};

export default function BookingSuccessRoute() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <BookingSuccessPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
