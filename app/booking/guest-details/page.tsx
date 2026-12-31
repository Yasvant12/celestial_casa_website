import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { GuestDetailsPage } from "@/components/booking/guest-details-page";

export const metadata: Metadata = {
  title: "Guest Details",
  description: "Enter guest information for a Hotel Celestial Casa room reservation.",
  robots: { index: false, follow: false },
};

export default function GuestDetailsRoute() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <GuestDetailsPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
