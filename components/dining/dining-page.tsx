"use client";

import Image from "next/image";
import {
  FiArrowRight,
  FiCoffee,
  FiPhone,
  FiUsers,
  FiHeart,
  FiShoppingBag,
  FiCalendar,
  FiStar,
} from "react-icons/fi";

export function DiningPage() {
  return (
    <main className="flex-1">
      <section aria-label="Dining at Celestial Casa" className="overflow-hidden border-b border-outline-subtle bg-surface pb-section pt-section-sm">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-center gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-lg lg:col-span-5 lg:pr-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-primary">
                  Dining at Celestial Casa
                </span>
              </div>
              <h1 className="font-display text-[36px] font-bold leading-[42px] tracking-[-0.02em] text-on-surface sm:text-[48px] sm:leading-[54px] lg:text-[54px] lg:leading-[60px]">
                A Taste of Something Special
              </h1>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <p className="max-w-lg font-body text-body-md leading-relaxed text-on-surface-muted sm:text-body-lg">
                Discover delightful dining experiences, delicious flavours, and warm hospitality
                at Hotel Celestial Casa.
              </p>
              <a href="#restaurant-experience" className="group inline-flex items-center gap-gutter-md rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.14em] text-on-primary transition-all hover:-translate-y-0.5 hover:bg-primary-deep">
                <span>Explore Dining</span>
                <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 items-start gap-gutter-md sm:gap-gutter-lg">
                <div className="col-span-12 sm:col-span-7">
                  <div className="aspect-[4/5] overflow-hidden rounded-md bg-surface-sand shadow-[0_24px_60px_-20px_rgba(21,54,40,0.16)]">
                    <Image src="/images/hotel/dining-1.jpg" alt="Elegant restaurant dining room" width={900} height={1125} sizes="(min-width: 1024px) 40vw, 100vw" priority className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                  </div>
                </div>
                <div className="col-span-12 flex flex-col gap-gutter-md sm:col-span-5 sm:gap-gutter-lg sm:pt-gutter-xl">
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-surface-sand shadow-[0_18px_40px_-18px_rgba(21,54,40,0.14)]">
                    <Image src="/images/hotel/dining-2.jpg" alt="Warm dining table setting" width={700} height={525} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                  </div>
                  <div className="relative sm:-ml-6">
                    <div className="absolute -bottom-3 -right-3 hidden h-3/4 w-3/4 rounded-md border border-secondary/55 sm:block" aria-hidden="true" />
                    <div className="relative aspect-square overflow-hidden rounded-md bg-surface-sand shadow-[0_18px_40px_-18px_rgba(21,54,40,0.14)]">
                      <Image src="/images/hotel/dining-one.webp" alt="Celestial Casa dining presentation" width={700} height={700} sizes="(min-width: 640px) 28vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal hover:scale-[1.03]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="restaurant-experience" aria-label="Our restaurant experience" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Our Restaurant Experience</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Where Every Meal Becomes a Moment</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">
              Thoughtfully arranged tables, warm lighting, and attentive dining service in Ashiyana, Lucknow.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
            <figure className="group lg:col-span-7">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-surface-sand shadow-[0_18px_45px_-22px_rgba(29,27,22,0.14)]">
                <Image src="/images/hotel/dining-1.jpg" alt="Primary restaurant interior" width={960} height={600} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <figcaption className="mt-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-[0.16em] text-primary">Dining Hall</span>
                <h3 className="font-headline text-headline-sm font-bold text-on-surface">Comfortable, Contemporary Dining</h3>
              </figcaption>
            </figure>
            <figure className="group lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-surface-sand shadow-[0_18px_45px_-22px_rgba(29,27,22,0.14)]">
                <Image src="/images/hotel/dining-2.jpg" alt="Secondary dining atmosphere" width={700} height={525} sizes="(min-width: 1024px) 42vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <figcaption className="mt-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-[0.16em] text-primary">Warm Ambience</span>
                <h3 className="font-headline text-headline-sm font-bold text-on-surface">A Relaxed Table for Every Guest</h3>
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2">
            {[
              {
                icon: FiCoffee,
                title: "Indian Cuisine",
                text: "Explore familiar flavours and regional favourites prepared for relaxed meals and celebrations.",
                image: "/images/hotel/dining-3.jpg",
              },
              {
                icon: FiStar,
                title: "Signature Specialties",
                text: "Discover thoughtfully prepared chef selections, rich gravies, breads, and seasonal favourites.",
                image: "/images/hotel/dining-4.jpg",
              },
              {
                icon: FiUsers,
                title: "Family Dining",
                text: "Comfortable settings for shared meals with family, friends, wedding guests, and colleagues.",
                image: "/images/hotel/dining-5.jpg",
              },
            ].map(({ icon: Icon, title, text, image }) => (
              <article key={title} className="group grid grid-cols-1 overflow-hidden rounded-lg border border-outline-subtle bg-surface-card sm:grid-cols-12">
                <div className="aspect-[16/10] overflow-hidden bg-surface-sand sm:col-span-5 sm:aspect-auto">
                  <Image src={image} alt={title} width={600} height={450} sizes="(min-width: 1024px) 20vw, 50vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
                </div>
                <div className="flex flex-col items-start gap-gutter-sm p-gutter-lg sm:col-span-7">
                  <Icon className="text-title-lg text-primary" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm font-bold text-on-surface">{title}</h3>
                  <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="dining-highlights" aria-label="Dining highlights" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex max-w-xl flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <span className="h-px w-8 bg-secondary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Dining Highlights</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Crafted Around Every Table</h2>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FiCoffee, title: "Delicious Flavours", text: "Freshly prepared Indian and celebratory menus crafted for memorable dining." },
              { icon: FiUsers, title: "Comfortable Atmosphere", text: "Thoughtfully lit interiors and spacious seating designed for relaxed conversations." },
              { icon: FiHeart, title: "Special Gatherings", text: "Dedicated arrangements for family celebrations, group meals, and milestone dinners." },
              { icon: FiShoppingBag, title: "Warm Hospitality", text: "Attentive service and convenient arrival assistance from the moment you arrive." },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title} className="flex flex-col gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-subtle bg-surface text-primary">
                  <Icon className="text-title-lg" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-title-lg font-bold text-on-surface">{title}</h3>
                <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="culinary-gallery" aria-label="Culinary gallery" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="grid grid-cols-1 items-center gap-gutter-2xl lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <div className="absolute -left-4 -top-4 hidden h-2/3 w-2/3 rounded-md border border-secondary/50 sm:block" aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface-sand shadow-[0_24px_60px_-20px_rgba(21,54,40,0.14)]">
                <Image src="/images/hotel/dining-5.jpg" alt="Celebration dining setup" width={800} height={600} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="flex flex-col gap-gutter-lg lg:col-span-6">
              <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Special Dining &amp; Celebrations</span>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Moments Made Better Around a Table</h2>
              <div className="h-px w-16 bg-secondary" aria-hidden="true" />
              <p className="font-body text-body-md leading-relaxed text-on-surface-muted">
                From intimate family dinners to milestone celebrations, plan a dining experience shaped around
                your guests, occasion, and preferred menu.
              </p>
              <div className="flex flex-wrap gap-gutter-sm">
                {["Family dinners", "Birthday tables", "Wedding guest meals", "Corporate dining"].map((item) => (
                  <span key={item} className="rounded-full border border-outline-subtle bg-surface-card px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface-muted">{item}</span>
                ))}
              </div>
              <a href="#dining-enquiry" className="inline-flex w-fit items-center gap-gutter-sm rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-primary hover:bg-primary-deep">
                <FiCalendar aria-hidden="true" />Plan a Dining Event
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="dining-enquiry" aria-label="Dining enquiry" className="bg-surface-sand/45 py-section-sm">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl shadow-[0_16px_40px_-20px_rgba(29,27,22,0.10)] md:p-gutter-2xl lg:flex-row lg:items-center">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-[0.2em] text-primary">Ashiyana · Lucknow</span>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-md">Join Us for a Memorable Dining Experience</h2>
              <p className="font-body text-body-md text-on-surface-muted">Looking for a place to enjoy delicious food and special moments? Connect with our team.</p>
              <div className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs pt-gutter-xs font-body text-body-sm text-on-surface-muted">
                <span>+91 7054250911</span>
                <span>info@celestialcasa.in</span>
                <span>CC-4, Sector-M, Ashiyana, Lucknow</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a href="tel:+917054250911" className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-surface hover:border-primary hover:text-primary">
                <FiPhone aria-hidden="true" />Call Now
              </a>
              <a href="mailto:info@celestialcasa.in?subject=Dining%20Enquiry" className="rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-on-primary hover:bg-primary-deep">Enquire Now</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
