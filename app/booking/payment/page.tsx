import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { PaymentPage } from "@/components/booking/payment-page";

export const metadata: Metadata = {
  title: "Secure Payment",
  description: "Choose a payment method for a Hotel Celestial Casa reservation.",
  robots: { index: false, follow: false },
};

export default function PaymentRoute() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <PaymentPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
