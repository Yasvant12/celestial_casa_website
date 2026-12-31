import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Hotel Celestial Casa for room reservations, weddings, banquets, dining, and corporate events in Ashiyana, Lucknow.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <ContactPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
