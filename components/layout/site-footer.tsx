import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { FiMapPin } from "react-icons/fi";
import { site } from "@/config/site";

const socialIconClass =
  "w-10 h-10 rounded-full border border-outline-subtle bg-surface flex items-center justify-center text-on-surface hover:border-primary hover:bg-primary hover:text-on-primary transition-all duration-state-change hover:-translate-y-0.5";

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string | undefined;
  label: string;
  children: ReactNode;
}) {
  if (!href) {
    return (
      <span aria-hidden="true" className={socialIconClass}>
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={socialIconClass}
    >
      {children}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-surface-card border-t border-outline-subtle pt-section-sm pb-gutter-xl">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-gutter-md">
            <a href="#hero" aria-label="Hotel Celestial Casa" className="inline-flex items-center self-start">
              <Image src="/images/stitch/stitch-01.webp" alt="Hotel Celestial Casa" width={130} height={91} sizes="160px" className="h-14 w-auto object-contain" />
            </a>
            <p className="font-headline font-bold text-title-lg text-on-surface">
              Where Quiet Stays Meet Luminous Celebrations
            </p>
            <p className="font-body font-semibold text-body-sm text-on-surface-muted max-w-sm">
              A contemporary boutique hotel and celebration destination in Ashiyana, Lucknow—crafted for restful stays, warm Lucknow hospitality, and unforgettable family milestones.
            </p>

            
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <SocialIcon href={site.socialLinks.instagram} label="Instagram">
                <FaInstagram className="w-4 h-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href={site.socialLinks.facebook} label="Facebook">
                <FaFacebookF className="w-4 h-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href={site.socialLinks.youtube} label="YouTube">
                <FaYoutube className="w-4 h-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href={site.socialLinks.linkedin} label="LinkedIn">
                <FaLinkedinIn className="w-4 h-4" aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href={site.socialLinks.whatsapp} label="WhatsApp Enquiry">
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              </SocialIcon>
            </div>
          </div>

          
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Accommodation</h3>
            <Link href="/rooms" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Rooms &amp; Suites</Link>
            <Link href="/rooms#room-detail" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Standard Room</Link>
            <Link href="/rooms#room-detail" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Premium Room</Link>
            <a href="#enquiry" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Book Your Stay</a>
            <a href="#welcome" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">About Us</a>
          </div>

          
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Weddings &amp; Dining</h3>
            <Link href="/weddings" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Weddings &amp; Receptions</Link>
            <Link href="/weddings#venues" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">The Celestial Lawn</Link>
            <Link href="/weddings#venues" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Grand Banquet Hall</Link>
            <Link href="/dining" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Dastarkhwan &amp; Dining</Link>
            <a href="#gallery" className="font-body font-semibold text-body-sm text-on-surface-muted hover:text-primary transition-colors">Photo &amp; Video Gallery</a>
          </div>

          
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Visit &amp; Contact</h3>
            <p className="font-body font-semibold text-body-sm text-on-surface-muted">
              CC-4, Sector-M, in front of Ansal Orchid Green, near Vishwanath Academy, Ashiyana, Lucknow, UP 226012
            </p>
            <a href="tel:+917054250911" className="font-body font-semibold text-body-sm text-on-surface hover:text-primary transition-colors tabular-nums">
              +91 7054250911
            </a>
            <a href="mailto:info@celestialcasa.in" className="font-body font-semibold text-body-sm text-on-surface hover:text-primary transition-colors">
              info@celestialcasa.in
            </a>
            <a href="https://maps.google.com/?q=Hotel+Celestial+Casa+Ashiyana+Lucknow" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-sm uppercase tracking-wider text-primary hover:underline pt-gutter-xs">
              <FiMapPin className="text-title-md" aria-hidden="true" />
              <span>Google Maps Directions</span>
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-outline-subtle flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body font-semibold text-body-sm text-on-surface-muted">
          <span>© 2026 Hotel Celestial Casa, Lucknow. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <Link href="/contact" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link>
            <span>Ashiyana · Lucknow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
