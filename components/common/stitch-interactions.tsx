"use client";

import { useEffect, useRef, type ReactNode } from "react";

const occasionDetails = {
  weddings: {
    title: "Grand Weddings & Receptions",
    capacity: "Up to 600 Guests",
    description:
      "Seamless indoor-outdoor flow pairing our manicured Celestial Lawn with the pillarless Grand Banquet Hall, private bridal suites, and curated Awadhi feast menus.",
  },
  haldi: {
    title: "Sunlit Haldi & Mehendi Mornings",
    capacity: "80 – 250 Guests",
    description:
      "Bright courtyard floral canopies, marigold accents, traditional folk playlists, and refreshing artisanal beverages under open Lucknow skies.",
  },
  sangeet: {
    title: "Sangeet Nights & Ring Ceremonies",
    capacity: "150 – 350 Guests",
    description:
      "Acoustic-engineered indoor ballroom with custom stage lighting, champagne toast service, and late-night chaat & kebab stations.",
  },
  social: {
    title: "Milestone Birthdays & Anniversaries",
    capacity: "30 – 150 Guests",
    description:
      "Intimate terrace dinners or private banquet gatherings with bespoke floral table styling and personalized pastry creations.",
  },
} as const;

const testimonials = [
  {
    quote:
      "“We hosted our daughter’s Mehendi and wedding reception at Celestial Casa. Every guest remarked on the calm elegance of the lawn, the warmth of the staff, and how effortless the two-day stay felt.”",
    author: "Ananya & Vikramaditya Mehrotra",
    meta: "Wedding Celebration · Lucknow",
  },
  {
    quote:
      "“My go-to sanctuary whenever I visit Lucknow for work. Quiet rooms, genuinely warm hospitality, and the morning breakfast in the dining room is unmatched in Ashiyana.”",
    author: "Rohan Malhotra",
    meta: "Executive Stay · New Delhi",
  },
  {
    quote:
      "“Our 25th anniversary dinner felt intimate and deeply personal. The Awadhi tasting menu and floral styling exceeded every expectation.”",
    author: "Dr. Kavita & Sanjay Srivastava",
    meta: "Anniversary Soirée · Lucknow",
  },
] as const;

function updateBookingMode(root: HTMLElement, isStay: boolean) {
  const stayButton = root.querySelector<HTMLButtonElement>("#booking-tab-stay");
  const celebrateButton = root.querySelector<HTMLButtonElement>("#booking-tab-celebrate");
  const stayPanel = root.querySelector<HTMLElement>("#booking-panel-stay");
  const celebratePanel = root.querySelector<HTMLElement>("#booking-panel-celebrate");
  if (!stayButton || !celebrateButton || !stayPanel || !celebratePanel) return;

  stayButton.setAttribute("aria-selected", String(isStay));
  celebrateButton.setAttribute("aria-selected", String(!isStay));
  stayButton.className = isStay
    ? "booking-mode-tab rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change"
    : "booking-mode-tab rounded-full text-on-surface-muted px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest hover:text-primary transition-colors duration-state-change";
  celebrateButton.className = !isStay
    ? "booking-mode-tab rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change"
    : "booking-mode-tab rounded-full text-on-surface-muted px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest hover:text-primary transition-colors duration-state-change";
  stayPanel.hidden = !isStay;
  celebratePanel.hidden = isStay;
}

function onClick(root: HTMLElement, event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const menuButton = target.closest<HTMLButtonElement>("#mobile-menu-btn");
  if (menuButton) {
    const drawer = root.querySelector<HTMLElement>("#mobile-drawer");
    if (drawer) {
      drawer.hidden = !drawer.hidden;
      menuButton.setAttribute("aria-expanded", String(!drawer.hidden));
      menuButton.setAttribute(
        "aria-label",
        drawer.hidden ? "Open navigation menu" : "Close navigation menu",
      );
      const menuIcon = menuButton.querySelector<SVGElement>(".menu-icon");
      const closeIcon = menuButton.querySelector<SVGElement>(".close-icon");
      if (menuIcon) menuIcon.toggleAttribute("hidden", !drawer.hidden);
      if (closeIcon) closeIcon.toggleAttribute("hidden", drawer.hidden);
    }
    return;
  }

  if (target.closest(".mobile-nav-link")) {
    const drawer = root.querySelector<HTMLElement>("#mobile-drawer");
    const menuButton = root.querySelector<HTMLButtonElement>("#mobile-menu-btn");
    if (drawer && menuButton) {
      drawer.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    }
  }

  if (target.closest("#booking-tab-stay")) {
    updateBookingMode(root, true);
    return;
  }
  if (target.closest("#booking-tab-celebrate")) {
    updateBookingMode(root, false);
    return;
  }

  const occasionTab = target.closest<HTMLButtonElement>(".occasion-tab");
  if (occasionTab) {
    const key = occasionTab.dataset.occasion as keyof typeof occasionDetails | undefined;
    if (!key) return;
    root.querySelectorAll<HTMLButtonElement>(".occasion-tab").forEach((tab) => {
      const selected = tab === occasionTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.className = selected
        ? "occasion-tab rounded-full bg-primary text-on-primary px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change"
        : "occasion-tab rounded-full bg-surface-card text-on-surface border border-outline-subtle px-gutter-md py-gutter-sm font-label text-label-lg hover:border-primary transition-colors duration-state-change";
    });
    const detail = occasionDetails[key];
    root.querySelector("#occasion-title")!.textContent = detail.title;
    root.querySelector("#occasion-cap")!.textContent = detail.capacity;
    root.querySelector("#occasion-desc")!.textContent = detail.description;
    return;
  }

  const venueButton = target.closest<HTMLButtonElement>(".venue-toggle");
  if (venueButton) {
    const venue = venueButton.dataset.venue;
    if (venue !== "lawn" && venue !== "banquet") return;
    root.querySelectorAll<HTMLButtonElement>(".venue-toggle").forEach((button) => {
      const selected = button === venueButton;
      button.setAttribute("aria-selected", String(selected));
      button.className = selected
        ? "venue-toggle rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change"
        : "venue-toggle rounded-full text-on-surface-muted px-gutter-lg py-gutter-sm font-label text-label-lg hover:text-on-surface transition-colors duration-state-change";
    });
    const lawn = root.querySelector<HTMLElement>("#venue-lawn");
    const banquet = root.querySelector<HTMLElement>("#venue-banquet");
    if (lawn && banquet) {
      lawn.hidden = venue !== "lawn";
      banquet.hidden = venue !== "banquet";
    }
    return;
  }

  const filterButton = target.closest<HTMLButtonElement>(".gallery-filter");
  if (filterButton) {
    const filter = filterButton.dataset.filter;
    root.querySelectorAll<HTMLButtonElement>(".gallery-filter").forEach((button) => {
      const selected = button === filterButton;
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("aria-selected", String(selected));
      button.className = selected
        ? "gallery-filter rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-lg transition-colors"
        : "gallery-filter rounded-full bg-surface-card text-on-surface-muted border border-outline-subtle px-gutter-md py-gutter-xs font-label text-label-lg hover:text-primary transition-colors";
    });
    let visibleCount = 0;
    root.querySelectorAll<HTMLElement>(".gallery-item, .masonry-item").forEach((item) => {
      const categories = item.dataset.category?.split(" ") ?? [];
      const visible = filter === "all" || categories.includes(filter ?? "");
      item.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    const count = root.querySelector<HTMLElement>("#gallery-count");
    if (count) count.textContent = `Showing ${visibleCount} photograph${visibleCount === 1 ? "" : "s"}`;
    return;
  }

  const galleryItem = target.closest<HTMLButtonElement>(".gallery-item, .masonry-item");
  if (galleryItem) {
    const image = galleryItem.querySelector<HTMLImageElement>("img");
    const lightbox = root.querySelector<HTMLElement>("#gallery-lightbox");
    const lightboxImage = root.querySelector<HTMLImageElement>("#lightbox-img");
    const caption = root.querySelector<HTMLElement>("#lightbox-caption");
    const category = root.querySelector<HTMLElement>("#lightbox-category");
    const counter = root.querySelector<HTMLElement>("#lightbox-counter");
    if (image && lightbox && lightboxImage && caption && category && counter) {
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      caption.textContent = galleryItem.dataset.caption ?? "";
      category.textContent = galleryItem.dataset.categoryLabel ?? "";
      const visibleItems = Array.from(root.querySelectorAll<HTMLButtonElement>(".masonry-item:not([hidden]), .gallery-item:not([hidden])"));
      const index = visibleItems.indexOf(galleryItem);
      counter.textContent = `${index + 1} / ${visibleItems.length}`;
      lightbox.hidden = false;
      root.querySelector<HTMLButtonElement>("#lightbox-close")?.focus();
    }
    return;
  }

  const lightboxNext = target.closest<HTMLButtonElement>("#lightbox-next");
  const lightboxPrev = target.closest<HTMLButtonElement>("#lightbox-prev");
  if (lightboxNext || lightboxPrev) {
    const items = Array.from(root.querySelectorAll<HTMLButtonElement>(".masonry-item:not([hidden]), .gallery-item:not([hidden])"));
    const caption = root.querySelector<HTMLElement>("#lightbox-caption");
    if (!caption || items.length === 0) return;
    const currentCaption = caption.textContent;
    const currentIndex = items.findIndex((item) => item.dataset.caption === currentCaption);
    const direction = lightboxNext ? 1 : -1;
    const nextIndex = (currentIndex + direction + items.length) % items.length;
    const nextItem = items[nextIndex];
    const image = nextItem.querySelector<HTMLImageElement>("img");
    const lightboxImage = root.querySelector<HTMLImageElement>("#lightbox-img");
    const category = root.querySelector<HTMLElement>("#lightbox-category");
    const counter = root.querySelector<HTMLElement>("#lightbox-counter");
    if (image && lightboxImage) {
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      caption.textContent = nextItem.dataset.caption ?? "";
      if (category) category.textContent = nextItem.dataset.categoryLabel ?? "";
      if (counter) counter.textContent = `${nextIndex + 1} / ${items.length}`;
    }
    return;
  }

  if (target.closest("#lightbox-close") || target.id === "gallery-lightbox") {
    const lightbox = root.querySelector<HTMLElement>("#gallery-lightbox");
    if (lightbox) lightbox.hidden = true;
    return;
  }

  const testimonialButton = target.closest<HTMLButtonElement>(
    "#prev-testimonial, #next-testimonial",
  );
  if (testimonialButton) {
    const quote = root.querySelector<HTMLElement>("#testimonial-quote");
    const author = root.querySelector<HTMLElement>("#testimonial-author");
    const meta = root.querySelector<HTMLElement>("#testimonial-meta");
    const counter = root.querySelector<HTMLElement>("#testimonial-counter");
    if (!quote || !author || !meta || !counter) return;
    let index = Number.parseInt(counter.textContent?.split("/")[0] ?? "1", 10) - 1;
    index = testimonialButton.id === "next-testimonial"
      ? (index + 1) % testimonials.length
      : (index - 1 + testimonials.length) % testimonials.length;
    quote.textContent = testimonials[index].quote;
    author.textContent = testimonials[index].author;
    meta.textContent = testimonials[index].meta;
    counter.textContent = `${index + 1} / ${testimonials.length}`;
  }
}

function onSubmit(root: HTMLElement, event: SubmitEvent) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  if (form.id === "enquiry-form") {
    event.preventDefault();
    const success = root.querySelector<HTMLElement>("#enquiry-success");
    if (success) {
      success.textContent =
        "Your details were checked in this preview only. Nothing was sent or booked. Please contact the hotel directly.";
      success.removeAttribute("hidden");
    }
    form.reset();
    return;
  }

  if (form.id === "booking-panel-celebrate") {
    event.preventDefault();
    let status = form.querySelector<HTMLElement>("[data-booking-preview-status]");
    if (!status) {
      status = document.createElement("p");
      status.dataset.bookingPreviewStatus = "true";
      status.setAttribute("role", "status");
      status.className = "col-span-full font-body text-body-sm text-on-surface-muted";
      form.append(status);
    }
    status.textContent =
      "This form does not check availability or send event requests. Please contact the hotel to confirm details.";
  }
}

export function StitchInteractions({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const handleClick = (event: MouseEvent) => onClick(root, event);
    const handleSubmit = (event: SubmitEvent) => onSubmit(root, event);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const lightbox = root.querySelector<HTMLElement>("#gallery-lightbox");
        if (lightbox && !lightbox.hidden) lightbox.hidden = true;
      }
    };
    const header = root.querySelector<HTMLElement>("#site-header");
    const handleScroll = () => {
      if (!header) return;
      const scrolled = window.scrollY > 24;
      header.classList.toggle("bg-surface/0", !scrolled);
      header.classList.toggle("border-transparent", !scrolled);
      header.classList.toggle("bg-surface-card/95", scrolled);
      header.classList.toggle("backdrop-blur-md", scrolled);
      header.classList.toggle("border-outline-subtle", scrolled);
      header.classList.toggle(
        "shadow-[0_8px_24px_-12px_rgba(29,27,22,0.12)]",
        scrolled,
      );
    };

    root.addEventListener("click", handleClick);
    root.addEventListener("submit", handleSubmit);
    root.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      root.removeEventListener("click", handleClick);
      root.removeEventListener("submit", handleSubmit);
      root.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen flex flex-col"
    >
      {children}
    </div>
  );
}
