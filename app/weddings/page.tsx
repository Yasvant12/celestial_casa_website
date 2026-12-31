import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WeddingsCelebrationsPage } from "@/components/weddings/weddings-celebrations";

export const metadata: Metadata = {
  title: "Weddings & Celebrations",
  description:
    "Weddings, receptions, festivals, birthdays, and corporate celebrations at Hotel Celestial Casa in Ashiyana, Lucknow.",
  alternates: { canonical: "/weddings" },
};

export default function WeddingsPage() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <WeddingsCelebrationsPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
