import type { Metadata } from "next";
import { StitchInteractions } from "@/components/common/stitch-interactions";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BlogPage } from "@/components/blog/blog-page";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Hotel stories, Lucknow travel notes, wedding planning ideas, dining inspiration, and celebration guides from Hotel Celestial Casa.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <StitchInteractions>
      <SiteHeader />
      <BlogPage />
      <SiteFooter />
    </StitchInteractions>
  );
}
