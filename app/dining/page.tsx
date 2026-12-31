import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DiningPage } from "@/components/dining/dining-page";

export const metadata: Metadata = {
  title: "Restaurant & Dining",
  description:
    "Discover Indian cuisine, signature dishes, family dining, and celebration meals at Hotel Celestial Casa in Ashiyana, Lucknow.",
  alternates: { canonical: "/dining" },
};

export default function Dining() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <DiningPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
