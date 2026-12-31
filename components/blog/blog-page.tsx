"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FiArrowRight, FiCalendar, FiClock, FiMail, FiSearch } from "react-icons/fi";

const articles = [
  {
    category: "Wedding Planning",
    title: "Planning a Lucknow Wedding: A Thoughtful Celebration Guide",
    excerpt:
      "From guest arrivals to the final farewell, discover how to shape a warm and effortless wedding weekend in Ashiyana.",
    image: "/images/hotel/wedding-1.jpg",
    date: "28 Dec 2026",
    readTime: "6 min read",
  },
  {
    category: "Dining",
    title: "Awadhi Flavours for an Unforgettable Family Table",
    excerpt:
      "Explore the rich, aromatic traditions behind a celebratory menu and how local flavours bring guests together.",
    image: "/images/hotel/dining-one.webp",
    date: "19 Dec 2026",
    readTime: "4 min read",
  },
  {
    category: "City Stories",
    title: "A Slow Weekend in Lucknow: Heritage, Cuisine & Calm",
    excerpt:
      "A relaxed route through the city’s old-world landmarks, gardens, markets, and memorable evenings.",
    image: "/images/stitch/stitch-04.webp",
    date: "12 Dec 2026",
    readTime: "5 min read",
  },
  {
    category: "Celebrations",
    title: "Haldi to Sangeet: Creating a Beautiful Multi-Day Event",
    excerpt:
      "Ideas for clear transitions, expressive decor, comfortable guest spaces, and a naturally flowing celebration.",
    image: "/images/hotel/wedding-3.jpg",
    date: "04 Dec 2026",
    readTime: "7 min read",
  },
  {
    category: "Stays",
    title: "The Art of a Restful Stay in the Heart of Ashiyana",
    excerpt:
      "Small rituals for a quieter getaway: slow mornings, thoughtful rooms, and time to reconnect.",
    image: "/images/hotel/room-one.webp",
    date: "25 Nov 2026",
    readTime: "3 min read",
  },
  {
    category: "Gatherings",
    title: "How to Host a Corporate Celebration Guests Remember",
    excerpt:
      "A practical guide to venues, schedules, dining, AV planning, and warm team hospitality.",
    image: "/images/hotel/about-two.webp",
    date: "16 Nov 2026",
    readTime: "5 min read",
  },
] as const;

export function BlogPage() {
  const [subscribed, setSubscribed] = useState(false);
  const [category, setCategory] = useState("All");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  const categories = ["All", "Wedding Planning", "Dining", "City Stories", "Celebrations", "Stays"];
  const visibleArticles =
    category === "All"
      ? articles
      : articles.filter((article) => article.category === category);

  return (
    <main className="flex-1">
      <section className="border-b border-outline-subtle bg-surface pb-section-sm pt-gutter-xl">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <nav aria-label="Breadcrumb" className="mb-gutter-2xl flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Journal</span>
          </nav>

          <div className="grid grid-cols-1 items-end gap-gutter-2xl lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-10 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-primary">
                  The Celestial Journal
                </span>
              </div>
              <h1 className="max-w-3xl font-display text-[38px] font-bold leading-[46px] tracking-[-0.02em] text-on-surface sm:text-display-lg">
                Stories of Lucknow, Stays &amp; Celebrations
              </h1>
              <p className="max-w-xl font-body text-body-md leading-relaxed text-on-surface-muted sm:text-body-lg">
                Thoughtful guides, local discoveries, and behind-the-scenes ideas for memorable
                moments at Hotel Celestial Casa.
              </p>
              <label className="flex w-full max-w-md items-center gap-gutter-sm rounded-full border border-outline-subtle bg-surface-card px-gutter-lg py-gutter-sm">
                <FiSearch className="shrink-0 text-primary" aria-hidden="true" />
                <span className="sr-only">Search articles</span>
                <input
                  type="search"
                  placeholder="Search the journal"
                  className="w-full bg-transparent font-body text-body-sm text-on-surface outline-none placeholder:text-on-surface-muted"
                />
              </label>
            </div>

            <aside className="border-l border-secondary/50 pl-gutter-xl lg:col-span-5">
              <p className="mb-gutter-md font-label text-label-sm uppercase tracking-widest text-primary">This Month</p>
              <blockquote className="font-headline text-headline-sm font-bold leading-relaxed text-on-surface">
                “The finest celebrations feel effortless—not because details disappear,
                but because every detail has found its place.”
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-outline-subtle bg-surface-card py-section-sm">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-gutter-xl px-gutter-md md:px-gutter-xl lg:grid-cols-12">
          <article className="group lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-surface-sand">
              <Image
                src="/images/hotel/wedding-1.jpg"
                alt="Elegant wedding reception at Hotel Celestial Casa"
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover transition-transform duration-image-reveal group-hover:scale-105"
              />
              <span className="absolute left-gutter-lg top-gutter-lg rounded-full bg-surface-card px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-wider text-primary">
                Editor&apos;s Pick
              </span>
            </div>
          </article>
          <div className="flex flex-col justify-center gap-gutter-lg lg:col-span-4 lg:pl-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-[0.18em] text-primary">Wedding Planning</span>
            <h2 className="font-headline text-headline-md font-bold leading-tight text-on-surface">
              A Complete Guide to Hosting a Beautiful Lucknow Wedding
            </h2>
            <p className="font-body text-body-md leading-relaxed text-on-surface-muted">
              A practical editorial on timelines, guest comfort, ceremonies, dining, and the
              graceful rhythm of a memorable celebration.
            </p>
            <div className="flex items-center gap-gutter-lg font-label text-label-sm text-on-surface-muted">
              <span className="flex items-center gap-gutter-xs"><FiCalendar aria-hidden="true" />28 Dec 2026</span>
              <span className="flex items-center gap-gutter-xs"><FiClock aria-hidden="true" />8 min read</span>
            </div>
            <Link href="/weddings" className="group inline-flex w-fit items-center gap-gutter-sm font-label text-label-sm uppercase tracking-wider text-primary">
              <span className="border-b border-secondary pb-0.5">Read the Story</span>
              <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-outline-subtle bg-surface py-section-sm">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="mb-gutter-xl flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-end">
            <div>
              <span className="font-label text-label-sm uppercase tracking-[0.18em] text-primary">Latest Notes</span>
              <h2 className="mt-gutter-xs font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">
                From the Journal
              </h2>
            </div>
            <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Filter journal articles">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-sm transition-colors ${
                    category === item
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-subtle bg-surface-card text-on-surface-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article, index) => (
              <article
                key={article.title}
                className={`group flex flex-col ${
                  index === 0 && category === "All"
                    ? "md:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div className="mb-gutter-md aspect-[16/11] overflow-hidden rounded-md bg-surface-sand">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={720}
                    height={495}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-gutter-sm border-t border-outline-subtle pt-gutter-md">
                  <span className="font-label text-label-sm uppercase tracking-wider text-primary">{article.category}</span>
                  <h3 className="font-headline text-title-lg font-bold leading-snug text-on-surface">{article.title}</h3>
                  <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{article.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between pt-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-muted">{article.date}</span>
                    <span className="flex items-center gap-gutter-xs font-label text-label-sm text-primary">
                      {article.readTime}<FiArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-deep py-section-sm text-on-primary">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl px-gutter-md md:px-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-label text-label-sm uppercase tracking-[0.18em] text-secondary">Letters from Celestial Casa</span>
            <h2 className="mt-gutter-sm max-w-xl font-headline text-headline-lg-mobile font-bold text-on-primary sm:text-headline-lg">
              Seasonal stories, delivered quietly.
            </h2>
          </div>
          <form onSubmit={subscribe} className="lg:col-span-5">
            {subscribed ? (
              <div className="flex items-center gap-gutter-sm rounded-md border border-secondary/40 bg-primary/40 px-gutter-lg py-gutter-md">
                <FiMail className="text-secondary" aria-hidden="true" />
                <span className="font-body text-body-sm">Thank you. You&apos;re on the journal list.</span>
              </div>
            ) : (
              <div className="flex items-center gap-gutter-sm border-b border-secondary/60 pb-gutter-sm">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent py-gutter-sm font-body text-body-md text-on-primary outline-none placeholder:text-on-primary/60"
                />
                <button type="submit" aria-label="Subscribe to the journal" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary transition-transform hover:-translate-y-0.5">
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
