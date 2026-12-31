import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { RateSelectionPage } from "@/components/booking/rate-selection-page";

export const metadata: Metadata = {
  title: "Select Rate",
  description: "Compare sample room and meal plans for your Hotel Celestial Casa stay.",
  robots: { index: false, follow: false },
};

export default async function RateSelectionRoute({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = await params;
  return (
    <StitchInteractions>
      <SiteHeader />
      <RateSelectionPage roomId={roomId} />
      <SiteFooter />
    </StitchInteractions>
  );
}
