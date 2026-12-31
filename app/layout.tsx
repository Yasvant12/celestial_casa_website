import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hotel Celestial Casa — Ashiyana, Lucknow",
    template: "%s | Hotel Celestial Casa",
  },
  description:
    "Where quiet stays meet luminous celebrations in Ashiyana, Lucknow.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: "Hotel Celestial Casa — Ashiyana, Lucknow",
    description:
      "Where quiet stays meet luminous celebrations in Ashiyana, Lucknow.",
    siteName: "Hotel Celestial Casa",
    images: [{ url: site.ogImage, width: 1600, height: 1078, alt: "Banquet hall at Hotel Celestial Casa, Lucknow" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Celestial Casa | Ashiyana, Lucknow",
    description: "A welcoming place for restful stays and meaningful gatherings in Ashiyana, Lucknow.",
    images: [site.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-surface text-on-surface font-body font-semibold antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
