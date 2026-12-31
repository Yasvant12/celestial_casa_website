"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";
export function SiteHeader() {
  const pathname = usePathname();
  const activeClass = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href))
      ? "nav-link-line active text-on-surface"
      : "nav-link-line text-on-surface-muted";

  return (
    <header id="site-header" className="sticky top-0 z-50 bg-surface/0 border-b border-transparent transition-all duration-surface-enter">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg">
        
        <Link href="/" aria-label="Hotel Celestial Casa Home" className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
          <Image src="/images/stitch/stitch-01.webp" alt="Hotel Celestial Casa" width={130} height={91} sizes="160px" className="h-12 sm:h-14 w-auto object-contain transition-transform duration-state-change hover:scale-105" />
        </Link>

        
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center justify-center gap-gutter-lg">
          <Link href="/" className={`${activeClass("/")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Home</Link>
          <Link href="/rooms" className={`${activeClass("/rooms")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Rooms &amp; Suites</Link>
          <Link href="/weddings" className={`${activeClass("/weddings")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Weddings &amp; Celebrations</Link>
          <Link href="/dining" className={`${activeClass("/dining")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Dining</Link>
          <Link href="/blog" className={`${activeClass("/blog")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Blog</Link>
          <Link href="/weddings#celebration-gallery" className="nav-link-line font-label font-bold text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">Gallery</Link>
          <Link href="/manage-booking" className={`${activeClass("/manage-booking")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Manage Booking</Link>
          <Link href="/contact" className={`${activeClass("/contact")} font-label font-bold text-label-lg hover:text-primary transition-colors duration-state-change`}>Contact</Link>
        </nav>

        
        <div className="flex items-center gap-gutter-md shrink-0">
          <a href="tel:+917054250911" className="hidden md:inline-flex items-center gap-gutter-xs font-body font-semibold text-body-sm text-on-surface hover:text-primary transition-colors duration-state-change tabular-nums">
            <FiPhone className="text-title-md text-primary" aria-hidden="true" />
            <span>+91 7054250911</span>
          </a>

          <Link href="/weddings#celebration-enquiry" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label font-bold uppercase tracking-wider transition-transform duration-state-change ease-state-change hover:bg-primary-deep hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <span data-design-text-token="label-lg" className="text-label-lg font-bold">Enquire Now</span>
          </Link>

          
          <button id="mobile-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface-card text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change">
            <FiMenu className="menu-icon text-title-lg" aria-hidden="true" />
            <FiX className="close-icon text-title-lg hidden" aria-hidden="true" />
          </button>
        </div>
      </div>

      
      <div id="mobile-drawer" hidden className="xl:hidden bg-surface-card border-t border-outline-subtle px-gutter-lg py-gutter-lg shadow-[0_20px_40px_-12px_rgba(29,27,22,0.14)]">
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
          <Link href="/" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Home</Link>
          <Link href="/rooms" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Rooms &amp; Suites</Link>
          <Link href="/weddings" className="mobile-nav-link font-label font-bold text-title-md text-primary py-gutter-xs border-b border-outline-subtle">Weddings &amp; Celebrations</Link>
          <Link href="/dining" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Dining</Link>
          <Link href="/blog" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Blog</Link>
          <Link href="/weddings#celebration-gallery" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Gallery</Link>
          <Link href="/manage-booking" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Manage Booking</Link>
          <Link href="/contact" className="mobile-nav-link font-label font-bold text-title-md text-on-surface py-gutter-xs border-b border-outline-subtle">Contact</Link>
          <a href="tel:+917054250911" className="inline-flex items-center gap-gutter-xs font-body font-semibold text-body-md text-primary py-gutter-xs">
            <FiPhone className="text-title-md" aria-hidden="true" />
            <span>+91 7054250911</span>
          </a>
          <Link href="/weddings#celebration-enquiry" className="mobile-nav-link mt-gutter-xs inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label font-bold uppercase tracking-wider text-label-lg">
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
