import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  BanquetSection,
  BookingSearchPanel,
  CelebrationSection,
  CorporateSection,
  DiningSection,
  EnquirySection,
  ExperiencesSection,
  GalleryLightbox,
  GallerySection,
  HeroSection,
  LocationSection,
  OffersSection,
  RoomsSection,
  TestimonialsSection,
  WelcomeSection,
} from "@/components/home/stitch-sections";

export const metadata: Metadata = {
  title: "Hotel Celestial Casa — Ashiyana, Lucknow",
  description:
    "A sunlit sanctuary in Sector M, Ashiyana, for unhurried stays, warm Lucknow hospitality, and milestone gatherings in Lucknow.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hotel Celestial Casa — Ashiyana, Lucknow",
    description:
      "Where quiet stays meet luminous celebrations in Ashiyana, Lucknow.",
    images: [
      {
        url: "/images/stitch/stitch-02.webp",
        width: 680,
        height: 480,
        alt: "Hotel Celestial Casa exterior facade in Ashiyana, Lucknow",
      },
    ],
  },
};

const hotelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Celestial Casa",
  url: "https://celestialcasa.in/",
  image: "/images/stitch/stitch-02.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress: "CC-4, Sector-M, Ashiyana",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226012",
    addressCountry: "IN",
  },
  telephone: "+91 7054250911",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
      />
      <StitchInteractions>
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <BookingSearchPanel />
          <WelcomeSection />
          <RoomsSection />
          <CelebrationSection />
          <BanquetSection />
          <DiningSection />
          <CorporateSection />
          <ExperiencesSection />
          <GallerySection />
          <TestimonialsSection />
          <OffersSection />
          <LocationSection />
          <EnquirySection />
        </main>
        <SiteFooter />
        <GalleryLightbox />
      </StitchInteractions>
    </>
  );
}
