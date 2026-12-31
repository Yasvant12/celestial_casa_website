import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { RoomDetailsPage } from "@/components/booking/room-details-page";

export const metadata: Metadata = {
  title: "Room Details",
  description: "Explore room amenities, occupancy, policies, and sample pricing at Hotel Celestial Casa.",
  robots: { index: false, follow: false },
};

export default async function RoomDetailsRoute({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = await params;
  return (
    <StitchInteractions>
      <SiteHeader />
      <RoomDetailsPage roomId={roomId} />
      <SiteFooter />
    </StitchInteractions>
  );
}
