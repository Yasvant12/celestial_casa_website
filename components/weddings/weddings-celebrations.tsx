"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiPhone,
  FiUsers,
  FiVolume2,
  FiCoffee,
} from "react-icons/fi";

const occasions = [
  {
    category: "weddings",
    label: "Weddings & Receptions",
    capacity: "Up to 800 Guests",
    title: "Royal Weddings & Receptions",
    description:
      "Grand baraat welcomes, open-air pheras on the Celebration Lawn, chandelier-lit receptions, and dedicated bridal and guest room blocks.",
    occasion: "Wedding & Reception",
    image: "/images/hotel/wedding-1.jpg",
  },
  {
    category: "weddings",
    label: "Engagements",
    capacity: "50 – 300 Guests",
    title: "Engagements & Ring Ceremonies",
    description:
      "Elegant floral stages, intimate family seating, ring and cake moments, and polished evening dining in a warm contemporary setting.",
    occasion: "Engagement / Ring Ceremony",
    image: "/images/hotel/wedding-2.jpg",
  },
  {
    category: "weddings",
    label: "Pre-Wedding",
    capacity: "80 – 450 Guests",
    title: "Haldi, Mehendi & Sangeet Nights",
    description:
      "Sunlit courtyard rituals, marigold accents, vibrant dance floors, live music, and refreshing Awadhi chaat counters.",
    occasion: "Mehendi & Sangeet",
    image: "/images/hotel/wedding-3.jpg",
  },
  {
    category: "social",
    label: "Festivals & Galas",
    capacity: "50 – 600 Guests",
    title: "Festivals & Cultural Soirées",
    description:
      "Diwali nights, Holi gatherings, Teej celebrations, Eid feasts, and community cultural evenings with festive decor and traditional menus.",
    occasion: "Festival & Cultural Celebration",
    image: "/images/hotel/wedding-4.jpg",
  },
  {
    category: "social",
    label: "Birthdays & Milestones",
    capacity: "25 – 250 Guests",
    title: "Birthdays, Anniversaries & Milestones",
    description:
      "Themed family birthdays, 25th and 50th anniversary dinners, baby showers, and intimate toasts with bespoke menus and cake tables.",
    occasion: "Birthday, Anniversary & Milestone",
    image: "/images/hotel/wedding-5.jpg",
  },
  {
    category: "corporate",
    label: "Corporate Summits",
    capacity: "20 – 350 Delegates",
    title: "Corporate Summits & Galas",
    description:
      "Business summits, product launches, dealer meets, and award dinners with Wi-Fi, AV projection, theatre seating, and executive dining.",
    occasion: "Corporate Conference / Gala",
    image: "/images/hotel/wedding-6.jpg",
  },
] as const;

type OccasionCategory = "all" | "weddings" | "social" | "corporate";

export function WeddingsCelebrationsPage() {
  const [category, setCategory] = useState<OccasionCategory>("all");
  const [selectedOccasion, setSelectedOccasion] = useState("Wedding & Reception");
  const [submitted, setSubmitted] = useState(false);
  const [summary, setSummary] = useState("");

  function planOccasion(occasion: string) {
    setSelectedOccasion(occasion);
    document.getElementById("celebration-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSummary(
      `Your enquiry for ${String(form.get("eventType") ?? selectedOccasion)} at the ${String(form.get("venue") ?? "selected venue")} on ${String(form.get("eventDate") ?? "")} has been received.`,
    );
    setSubmitted(true);
  }

  const visibleOccasions =
    category === "all"
      ? occasions
      : occasions.filter((occasion) => occasion.category === category);

  return (
    <main className="flex-1">
      <section
        aria-label="Celebrations at Celestial Casa"
        className="overflow-hidden border-b border-outline-subtle bg-surface pb-section pt-gutter-lg"
      >
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-sm border-b border-outline-subtle/70 pb-gutter-sm font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Weddings &amp; Celebrations</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-lg lg:col-span-5 lg:pr-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  Weddings · Festivals · Corporate Summits
                </span>
              </div>
              <h1 className="font-display text-headline-lg-mobile font-bold text-on-surface sm:text-display-lg">
                Every Milestone Deserves a Grand Setting.
              </h1>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <p className="max-w-lg font-body text-body-md leading-relaxed text-on-surface-muted sm:text-body-lg">
                From royal weddings, receptions, and ring ceremonies to festive galas,
                milestone birthdays, and executive corporate summits—discover spaces in
                Ashiyana, Lucknow crafted for unforgettable gatherings.
              </p>
              <div className="flex flex-wrap gap-gutter-sm">
                {[
                  ["Weddings & Receptions", "weddings"],
                  ["Engagements", "weddings"],
                  ["Festivals & Birthdays", "social"],
                  ["Corporate Summits", "corporate"],
                ].map(([label, value]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setCategory(value as OccasionCategory);
                      document.getElementById("occasions")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full border border-outline-subtle bg-surface-card px-3.5 py-1.5 font-label text-label-sm text-on-surface-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#occasions" className="group inline-flex items-center gap-gutter-md rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-widest text-on-primary transition-all hover:-translate-y-0.5 hover:bg-primary-deep">
                  <span>Explore Celebrations</span>
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a href="#celebration-enquiry" className="inline-flex items-center rounded-full border border-outline bg-surface-card px-6 py-3.5 font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary">
                  Request Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 items-start gap-gutter-md sm:gap-gutter-lg">
                <div className="col-span-12 sm:col-span-7">
                  <div className="aspect-[4/5] overflow-hidden rounded-md bg-surface-sand shadow-[0_24px_60px_-20px_rgba(21,54,40,0.16)]">
                    <Image src="/images/hotel/wedding-1.jpg" alt="Royal wedding and reception setting at Hotel Celestial Casa" width={900} height={1125} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" priority />
                  </div>
                </div>
                <div className="col-span-12 flex flex-col gap-gutter-md sm:col-span-5 sm:gap-gutter-lg sm:pt-gutter-xl">
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-surface-sand">
                    <Image src="/images/hotel/wedding-2.jpg" alt="Wedding floral and stage detail" width={700} height={525} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-105" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-md bg-surface-sand">
                    <Image src="/images/hotel/wedding-3.jpg" alt="Open-air lawn celebration arrangement" width={700} height={700} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-105" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="venues" aria-label="Celebration venues" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Our Celebration Spaces</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Venues Crafted for Gatherings</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">
              Indoor halls and open-air settings arranged for weddings, festive galas, milestone parties, and corporate summits.
            </p>
          </div>

          <article className="grid grid-cols-1 items-center gap-gutter-xl rounded-lg border border-outline-subtle bg-surface-card p-gutter-md shadow-[0_18px_45px_-22px_rgba(29,27,22,0.12)] sm:p-gutter-lg lg:grid-cols-12">
            <div className="aspect-[16/10] overflow-hidden rounded-md bg-surface-sand lg:col-span-7">
              <Image src="/images/hotel/wedding-7.jpg" alt="Grand Banquet Hall interior with chandeliers" width={960} height={600} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-105" />
            </div>
            <div className="flex flex-col items-start gap-gutter-md px-gutter-sm py-gutter-sm lg:col-span-5 lg:px-gutter-lg">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">01 · Indoor Grandeur</span>
              <h3 className="font-headline text-headline-md font-bold text-on-surface">Grand Banquet Hall</h3>
              <div className="h-px w-12 bg-secondary" aria-hidden="true" />
              <p className="font-body text-body-md leading-relaxed text-on-surface-muted">
                A chandelier-lit indoor hall for wedding receptions, engagement ceremonies, Sangeet evenings, festive galas, and corporate summits.
              </p>
              <div className="flex flex-wrap gap-gutter-sm">
                <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Up to 350 Guests</span>
                <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Theatre &amp; Round-Table</span>
                <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Stage &amp; AV Ready</span>
              </div>
              <a href="#celebration-enquiry" className="group mt-gutter-xs inline-flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">
                <span className="border-b border-secondary pb-0.5">Enquire About Banquet</span>
                <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </article>

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <article className="group flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface-card shadow-[0_18px_45px_-22px_rgba(29,27,22,0.12)] lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden bg-surface-sand">
                <Image src="/images/hotel/banquet-one.webp" alt="Celebration lawn and hotel facade" width={960} height={600} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <div className="flex flex-col items-start gap-gutter-sm p-gutter-lg sm:p-gutter-xl">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">02 · Open-Air Setting</span>
                <h3 className="font-headline text-headline-md font-bold text-on-surface">Celebration Lawn</h3>
                <p className="font-body text-body-md leading-relaxed text-on-surface-muted">
                  An elegant outdoor setting for sunlit Haldi and Mehendi mornings, open-air pheras, Diwali soirées, and starlit receptions.
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-1">
                  <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Up to 800 Guests</span>
                  <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Mandap &amp; Live Counters</span>
                </div>
              </div>
            </article>

            <article className="group flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface-card shadow-[0_18px_45px_-22px_rgba(29,27,22,0.12)] lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden bg-surface-sand">
                <Image src="/images/hotel/banquet-two.webp" alt="Private celebration and executive summit salon" width={700} height={525} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <div className="flex flex-col items-start gap-gutter-sm p-gutter-lg sm:p-gutter-xl">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">03 · Intimate &amp; Executive</span>
                <h3 className="font-headline text-headline-md font-bold text-on-surface">Private Celebration &amp; Summit Salon</h3>
                <p className="font-body text-body-md leading-relaxed text-on-surface-muted">
                  For birthdays, anniversary dinners, roka ceremonies, and focused corporate summits with dedicated hospitality and dining.
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-1">
                  <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">20 – 120 Guests</span>
                  <span className="rounded-full border border-outline-subtle bg-surface px-3 py-1 font-label text-label-sm text-on-surface">Boardroom &amp; Gala</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="celebration-gallery" aria-label="Celebration photography" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Celebration Photography</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Real Moments &amp; Thoughtful Details</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">
              Authentic glimpses of wedding decor, banquet arrangements, stage styling, and dining setups.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-gutter-lg md:grid-cols-12">
            <figure className="group md:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-md bg-surface-sand">
                <Image src="/images/hotel/wedding-1.jpg" alt="Wedding banquet arrangement" width={800} height={1000} sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <figcaption className="flex justify-between pt-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">
                <span>Banquet Arrangements</span><span className="text-on-surface-muted">Chandelier Hall</span>
              </figcaption>
            </figure>
            <div className="flex flex-col gap-gutter-lg md:col-span-4">
              <figure className="group">
                <div className="aspect-[16/10] overflow-hidden rounded-md bg-surface-sand">
                  <Image src="/images/hotel/wedding-4.jpg" alt="Festive dining and cultural setup" width={800} height={500} sizes="(min-width: 768px) 34vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <figcaption className="pt-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">Dining &amp; Hospitality</figcaption>
              </figure>
              <figure className="group">
                <div className="aspect-square overflow-hidden rounded-md bg-surface-sand">
                  <Image src="/images/hotel/wedding-5.jpg" alt="Celebration stage styling" width={700} height={700} sizes="(min-width: 768px) 34vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <figcaption className="pt-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">Stage Styling</figcaption>
              </figure>
            </div>
            <div className="flex flex-col gap-gutter-lg md:col-span-3">
              <figure className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-md bg-surface-sand">
                  <Image src="/images/hotel/wedding-6.jpg" alt="Outdoor celebration moment" width={600} height={800} sizes="(min-width: 768px) 25vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <figcaption className="pt-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">Garden Moments</figcaption>
              </figure>
              <figure className="group">
                <div className="aspect-square overflow-hidden rounded-md bg-surface-sand">
                  <Image src="/images/hotel/wedding-3.jpg" alt="Evening lawn celebration" width={600} height={600} sizes="(min-width: 768px) 25vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <figcaption className="pt-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">A Memorable Setting</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="occasions" aria-label="Celebration categories" className="border-b border-outline-subtle bg-surface-card py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">All Celebrations &amp; Gatherings</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Every Occasion, Thoughtfully Hosted</h2>
              <p className="max-w-xl font-body text-body-md text-on-surface-muted">
                Multi-day Lucknowi weddings, festive family soirées, milestone birthdays, and executive summits—all adapted to your guests and traditions.
              </p>
            </div>
            <div role="group" aria-label="Filter celebrations" className="flex flex-wrap gap-gutter-sm">
              {([
                ["all", "All Celebrations"],
                ["weddings", "Weddings & Rituals"],
                ["social", "Festivals & Birthdays"],
                ["corporate", "Corporate Summits"],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={category === value}
                  onClick={() => setCategory(value)}
                  className={`rounded-full border px-4 py-2 font-label text-label-sm uppercase tracking-wider transition-colors ${
                    category === value
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline bg-surface text-on-surface hover:border-primary"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2 lg:grid-cols-3">
            {visibleOccasions.map((item) => (
              <article key={item.title} className="group flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface shadow-[0_14px_36px_-20px_rgba(29,27,22,0.12)]">
                <div className="aspect-[16/10] overflow-hidden bg-surface-sand">
                  <Image src={item.image} alt={item.title} width={800} height={500} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="rounded-full bg-secondary/20 px-3 py-1 font-label text-label-sm uppercase tracking-wider text-on-secondary">{item.label}</span>
                      <span className="font-label text-label-sm text-on-surface-muted">{item.capacity}</span>
                    </div>
                    <h3 className="font-headline text-headline-sm font-bold text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{item.description}</p>
                  </div>
                  <button type="button" onClick={() => planOccasion(item.occasion)} className="self-start font-label text-label-sm uppercase tracking-wider text-primary hover:text-primary-deep">
                    <span className="border-b border-secondary pb-0.5">Plan This Occasion</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section aria-label="Curated celebration services" className="border-b border-primary bg-primary-deep py-section text-on-primary">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary">End-to-End Hospitality</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-primary sm:text-headline-lg">Crafted Around Your Traditions &amp; Agenda</h2>
            </div>
            <p className="max-w-md text-balance font-body text-body-sm text-on-primary/80">
              Awadhi royal feasts and floral mandaps, paired with seamless delegate stays and conference AV.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
            <article className="flex flex-col gap-gutter-sm rounded-lg border border-secondary/35 bg-primary/40 p-gutter-xl">
              <FiCoffee className="text-headline-sm text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-title-md font-bold text-on-primary">Awadhi &amp; Global Banqueting</h3>
              <p className="font-body text-body-sm leading-relaxed text-on-primary/80">Live chaat and kebab counters, traditional vegetarian thalis, festive sweets, and executive luncheons.</p>
            </article>
            <article className="flex flex-col gap-gutter-sm rounded-lg border border-secondary/35 bg-primary/40 p-gutter-xl">
              <FiVolume2 className="text-headline-sm text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-title-md font-bold text-on-primary">Bespoke Decor &amp; Stage AV</h3>
              <p className="font-body text-body-sm leading-relaxed text-on-primary/80">Floral mandaps, themed stages, architectural lighting, and crisp AV projection for every format.</p>
            </article>
            <article className="flex flex-col gap-gutter-sm rounded-lg border border-secondary/35 bg-primary/40 p-gutter-xl">
              <FiUsers className="text-headline-sm text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-title-md font-bold text-on-primary">Guest Stays &amp; Valet Care</h3>
              <p className="font-body text-body-sm leading-relaxed text-on-primary/80">Preferential room blocks for families and delegates, with 24-hour concierge and organized valet parking.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="celebration-enquiry" aria-label="Plan your celebration" className="border-t border-outline-subtle bg-surface-sand/60 py-section-sm lg:py-section">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-start gap-gutter-2xl rounded-md border border-outline-subtle bg-surface-card p-gutter-xl lg:grid-cols-12 lg:p-gutter-2xl">
            <div className="flex flex-col gap-gutter-lg lg:col-span-5">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Celebrate · Bespoke Event Enquiry</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-balance text-on-surface sm:text-headline-lg">Begin Planning Your Celebration</h2>
              <p className="font-body text-body-md text-pretty text-on-surface-muted">
                Every wedding, engagement, and milestone gathering begins with a tailored quotation. Share your preferred dates and arrangements for a custom proposal.
              </p>
              <div className="flex flex-col gap-gutter-md rounded-md border border-outline-subtle bg-surface p-gutter-lg">
                <div className="flex items-start gap-gutter-md">
                  <FiCalendar className="mt-0.5 shrink-0 text-title-md text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-lg text-on-surface">01 · Tailored Quotation</p>
                    <p className="font-body text-body-sm text-on-surface-muted">Receive venue, catering, and décor estimates within 24 hours.</p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-title-md text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-lg text-on-surface">02 · Walkthrough &amp; Approval</p>
                    <p className="font-body text-body-sm text-on-surface-muted">Tour the lawn and banquet hall before confirming.</p>
                  </div>
                </div>
              </div>
              <a href="tel:+917054250911" className="inline-flex w-fit items-center gap-gutter-sm rounded-full border border-outline bg-surface px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary">
                <FiPhone className="text-title-md" aria-hidden="true" />
                <span>+91 7054250911</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
                <EventField label="Event Type" htmlFor="evt-type">
                  <select id="evt-type" name="eventType" value={selectedOccasion} onChange={(event) => setSelectedOccasion(event.target.value)} required className="form-control">
                    <option value="Wedding & Reception">Wedding &amp; Reception</option>
                    <option value="Engagement / Ring Ceremony">Engagement / Ring Ceremony</option>
                    <option value="Mehendi & Sangeet">Mehendi, Haldi &amp; Sangeet</option>
                    <option value="Festival & Cultural Celebration">Festival &amp; Cultural Celebration</option>
                    <option value="Birthday, Anniversary & Milestone">Birthday, Anniversary &amp; Milestone Party</option>
                    <option value="Corporate Conference / Gala">Corporate Summit, Conference &amp; Gala</option>
                  </select>
                </EventField>
                <EventField label="Preferred Event Date" htmlFor="evt-date">
                  <input id="evt-date" name="eventDate" type="date" defaultValue="2027-02-14" required className="form-control" />
                </EventField>
                <EventField label="Expected Guest Count" htmlFor="evt-guests">
                  <select id="evt-guests" name="guests" defaultValue="120 – 250 Guests" className="form-control">
                    <option>50 – 120 Guests</option>
                    <option>120 – 250 Guests</option>
                    <option>250 – 500 Guests</option>
                    <option>500 – 800+ Guests</option>
                  </select>
                </EventField>
                <EventField label="Banquet Hall or Lawn" htmlFor="evt-venue">
                  <select id="evt-venue" name="venue" className="form-control">
                    <option>Celebration Lawn</option>
                    <option>Grand Banquet Hall</option>
                    <option>Both Lawn &amp; Banquet Hall</option>
                  </select>
                </EventField>
                <EventField label="Catering Requirements" htmlFor="evt-catering">
                  <select id="evt-catering" name="catering" className="form-control">
                    <option>Awadhi Royal Feast &amp; Live Counters</option>
                    <option>Multi-Cuisine Gala Buffet</option>
                    <option>Pure Vegetarian Traditional</option>
                    <option>Custom Curated Menu</option>
                  </select>
                </EventField>
                <EventField label="Decoration Requirements" htmlFor="evt-decor">
                  <select id="evt-decor" name="decor" className="form-control">
                    <option>Signature Floral &amp; Mandap Styling</option>
                    <option>Minimalist Ivory &amp; Gold</option>
                    <option>Grand Stage &amp; Architectural Lighting</option>
                    <option>Venue Only / Custom Decorator</option>
                  </select>
                </EventField>
                <EventField label="Full Name" htmlFor="evt-name">
                  <input id="evt-name" name="name" type="text" placeholder="e.g., Aarav Singhania" required className="form-control" />
                </EventField>
                <EventField label="Phone Number" htmlFor="evt-phone">
                  <input id="evt-phone" name="phone" type="tel" placeholder="+91 98390 00000" required className="form-control" />
                </EventField>
                <div className="sm:col-span-2">
                  <EventField label="Email Address" htmlFor="evt-email">
                    <input id="evt-email" name="email" type="email" placeholder="aarav@example.in" required className="form-control" />
                  </EventField>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs sm:col-span-2">
                  <p className="font-body text-body-sm text-on-surface-muted">No payment is charged now. Quotes are shared for approval.</p>
                  <button type="submit" className="inline-flex items-center gap-gutter-sm rounded-full bg-primary px-gutter-xl py-gutter-md font-label text-label-lg text-on-primary transition-transform hover:-translate-y-0.5 hover:bg-primary-deep">
                    <span>Submit Event Enquiry</span>
                    <FiArrowRight className="text-title-md" aria-hidden="true" />
                  </button>
                </div>
              </form>
              {submitted && (
                <div className="mt-gutter-lg flex flex-col gap-gutter-sm rounded-md border border-primary/40 bg-surface p-gutter-lg">
                  <div className="flex items-center gap-gutter-sm text-primary">
                    <FiCheckCircle className="text-title-lg" aria-hidden="true" />
                    <span className="font-headline text-title-md font-bold">Celebration Enquiry Received</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">{summary} We will prepare a bespoke quotation for your review before any payment.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function EventField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={htmlFor} className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">{label}</label>
      {children}
    </div>
  );
}
