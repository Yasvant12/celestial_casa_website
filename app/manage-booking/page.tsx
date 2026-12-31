import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { ManageBookingPage } from "@/components/booking/manage-booking-page";

export const metadata: Metadata = {
  title: "Manage My Booking",
  description: "Securely retrieve and manage an existing Hotel Celestial Casa reservation.",
  robots: { index: false, follow: false },
};

export default function ManageBookingRoute() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <ManageBookingPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
