"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, type ReactNode, useState } from "react";
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUp,
  FiCoffee,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiNavigation,
  FiPhone,
  FiSend,
  FiCheckCircle,
  FiMap,
} from "react-icons/fi";

const contactCards = [
  {
    number: "01",
    title: "Hotel Address",
    icon: FiMapPin,
    content:
      "Hotel Celestial Casa, CC-4, Sector-M, in front of Ansal Orchid Green, near Vishwanath Academy, Ashiyana, Lucknow, UP 226012",
    action: "Open in Maps",
    href: "https://maps.google.com/?q=Hotel+Celestial+Casa+Ashiyana+Lucknow",
    external: true,
  },
  {
    number: "02",
    title: "Telephone & Desk",
    icon: FiPhone,
    content: "+91 7054250911",
    action: "Call Reservations",
    href: "tel:+917054250911",
    external: false,
  },
  {
    number: "03",
    title: "Email Enquiries",
    icon: FiMail,
    content: "info@celestialcasa.in",
    action: "Send an Email",
    href: "mailto:info@celestialcasa.in",
    external: false,
  },
  {
    number: "04",
    title: "WhatsApp & Reception",
    icon: FiMessageCircle,
    content: "24-hour desk · Check-in 1 PM · Check-out 11 AM",
    action: "Message on WhatsApp",
    href: "https://wa.me/917054250911",
    external: true,
  },
] as const;

export function ContactPage() {
  const [enquiryType, setEnquiryType] = useState("Room Reservations");
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = [
      "fullName",
      "mobileNumber",
      "email",
      "message",
    ] as const;
    const nextErrors = fields.reduce<Record<string, boolean>>((result, name) => {
      const input = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
      result[name] = !input?.value.trim() || (name === "email" && !input.checkValidity()) || (name === "mobileNumber" && input.value.replace(/\D/g, "").length < 10);
      return result;
    }, {});
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    setSuccess(true);
    form.reset();
    setMessage("");
  }

  function startConcierge(type: string, note: string) {
    setEnquiryType(type);
    setMessage(note);
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const showEventDetails = enquiryType !== "General Enquiries";

  return (
    <main className="flex-1">
      <section id="contact-hero" aria-label="Contact Hotel Celestial Casa" className="relative overflow-hidden border-b border-outline-subtle bg-surface pb-section pt-gutter-xl">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl px-gutter-md md:px-gutter-xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-gutter-md">
            <ol className="flex items-center gap-gutter-sm font-label text-label-sm uppercase tracking-widest text-on-surface-muted">
              <li><Link href="/" className="transition-colors hover:text-primary">Home</Link></li>
              <li aria-hidden="true" className="text-outline">/</li>
              <li aria-current="page" className="font-bold text-primary">Contact Us</li>
            </ol>
            <div className="hidden items-center gap-gutter-sm font-label text-label-sm uppercase tracking-widest text-on-surface-muted sm:flex">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>24-Hour Concierge &amp; Reservations Desk</span>
            </div>
          </nav>

          <div className="grid grid-cols-1 items-end gap-gutter-2xl pt-gutter-sm lg:grid-cols-12">
            <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-10 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Connect With Hotel Celestial Casa</span>
              </div>
              <h1 className="font-display text-display-lg-mobile font-bold tracking-tight text-on-surface sm:text-display-lg">
                We&apos;d Love to Hear From You
              </h1>
              <div className="flex w-full max-w-xs items-center gap-gutter-md" aria-hidden="true">
                <span className="h-px flex-1 bg-secondary" />
                <FiCheckCircle className="h-5 w-5 shrink-0 text-primary" />
                <span className="h-px w-8 bg-outline" />
              </div>
              <p className="max-w-2xl font-body text-body-md leading-relaxed text-on-surface-muted sm:text-body-lg">
                Every memorable stay, intimate dinner, and grand celebration begins with a conversation.
                Connect with our hospitality team in Ashiyana, Lucknow, and tailor every detail around your occasion.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#enquiry-form" className="inline-flex items-center gap-gutter-sm rounded-full bg-primary px-7 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary transition-all hover:-translate-y-0.5 hover:bg-primary-deep">
                  <span>Send an Enquiry</span>
                  <FiArrowDown className="text-body-md" aria-hidden="true" />
                </a>
                <a href="tel:+917054250911" className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface-card px-7 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-surface hover:border-primary hover:text-primary">
                  <FiPhone className="text-body-md text-primary" aria-hidden="true" />
                  <span>+91 7054250911</span>
                </a>
                <a href="https://wa.me/917054250911" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-sm rounded-full border border-outline bg-surface-card px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-surface hover:border-primary hover:text-primary">
                  <FiMessageCircle className="text-body-md text-primary" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md lg:col-span-5">
              <div className="group aspect-[16/10] overflow-hidden rounded-lg border border-outline-subtle bg-surface-sand shadow-[0_20px_50px_-24px_rgba(29,27,22,0.18)]">
                <Image src="/images/hotel/contact-lobby.png" alt="Elegant hotel lobby lounge with tall windows and warm seating" width={900} height={563} sizes="(min-width: 1024px) 42vw, 100vw" priority className="h-full w-full object-cover object-center transition-transform duration-image-reveal group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-gutter-md rounded-md border border-outline-subtle bg-surface-card px-gutter-lg py-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">Ashiyana · Lucknow</span>
                  <span className="mt-0.5 font-body text-body-sm text-on-surface-muted">CC-4, Sector-M, near Vishwanath Academy</span>
                </div>
                <a href="#hotel-map" className="inline-flex shrink-0 items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-primary">
                  <span>Map</span><FiArrowRight className="text-body-md" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="enquiry-form" aria-label="Contact enquiry form" className="border-b border-outline-subtle bg-surface py-section">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-2xl px-gutter-md md:px-gutter-xl lg:grid-cols-12">
          <div className="rounded-lg border border-outline-subtle bg-surface-card p-gutter-xl shadow-[0_18px_48px_-22px_rgba(29,27,22,0.1)] md:p-gutter-2xl lg:col-span-7">
            <div className="mb-gutter-xl flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Write to Our Team</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Plan Your Stay or Celebration</h2>
              <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">Select your enquiry category and share your preferred dates. Our hospitality desk responds promptly.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
                <ContactField label="Full Name" htmlFor="full-name" required error={errors.fullName}>
                  <input id="full-name" name="fullName" type="text" required placeholder="Enter your full name" className="contact-control" />
                </ContactField>
                <ContactField label="Phone Number" htmlFor="mobile-number" required error={errors.mobileNumber}>
                  <input id="mobile-number" name="mobileNumber" type="tel" required pattern="[0-9+\\s-]{10,15}" placeholder="+91 98XXXXXXXX" className="contact-control" />
                </ContactField>
              </div>
              <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
                <ContactField label="Email Address" htmlFor="email-address" required error={errors.email}>
                  <input id="email-address" name="email" type="email" required placeholder="you@example.com" className="contact-control" />
                </ContactField>
                <ContactField label="Enquiry Type" htmlFor="enquiry-type">
                  <select id="enquiry-type" name="enquiryType" value={enquiryType} onChange={(event) => setEnquiryType(event.target.value)} className="contact-control">
                    <option>Room Reservations</option>
                    <option>Weddings</option>
                    <option>Banquets</option>
                    <option>Restaurant</option>
                    <option>Corporate Events</option>
                    <option>General Enquiries</option>
                  </select>
                </ContactField>
              </div>

              {showEventDetails && (
                <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
                  <ContactField label={enquiryType === "Room Reservations" ? "Preferred Check-In Date" : "Preferred Event Date"} htmlFor="preferred-date">
                    <input id="preferred-date" name="preferredDate" type="date" className="contact-control" />
                  </ContactField>
                  <ContactField label={enquiryType === "Restaurant" ? "Table Party Size" : "Number of Guests"} htmlFor="guest-count">
                    <input id="guest-count" name="guestCount" type="number" min="1" placeholder="e.g. 2 or 150" className="contact-control" />
                  </ContactField>
                </div>
              )}

              <ContactField label="Message" htmlFor="enquiry-message" required error={errors.message}>
                <textarea id="enquiry-message" name="message" rows={4} required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Share your preferred dates, room preferences, celebration requirements, or questions..." className="contact-control resize-y" />
              </ContactField>

              <div className="flex flex-col justify-between gap-gutter-md pt-gutter-xs sm:flex-row sm:items-center">
                <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary px-8 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary transition-all hover:-translate-y-0.5 hover:bg-primary-deep">
                  <span>Submit Enquiry</span>
                  <FiSend className="text-body-md" aria-hidden="true" />
                </button>
                <span className="font-body text-body-sm text-on-surface-muted">
                  Prefer to speak now? <a href="tel:+917054250911" className="font-semibold text-primary hover:underline">+91 7054250911</a>
                </span>
              </div>

              {success && (
                <div role="status" className="flex items-start gap-gutter-md rounded-md border border-primary/30 bg-tertiary-tint p-gutter-md">
                  <FiCheckCircle className="shrink-0 text-title-lg text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-title text-title-md font-bold text-on-surface">Thank you for your enquiry.</p>
                    <p className="mt-0.5 font-body text-body-sm text-on-surface-muted">
                      Your {enquiryType.toLowerCase()} enquiry has been noted. For immediate assistance, call +91 7054250911 or email info@celestialcasa.in.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <div className="group aspect-[4/3] overflow-hidden rounded-lg border border-outline-subtle bg-surface-sand shadow-[0_18px_46px_-22px_rgba(29,27,22,0.16)]">
              <Image src="/images/hotel/contact-2.jpg" alt="Hotel Celestial Casa lobby and concierge" width={800} height={600} sizes="(min-width: 1024px) 42vw, 100vw" className="h-full w-full object-cover transition-transform duration-image-reveal group-hover:scale-105" />
            </div>
            <div className="grid grid-cols-2 gap-gutter-md rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg">
              <div className="flex flex-col"><span className="font-headline text-title-lg font-bold text-primary">15 min</span><span className="font-body text-body-sm text-on-surface-muted">CCS International Airport</span></div>
              <div className="flex flex-col"><span className="font-headline text-title-lg font-bold text-primary">18 min</span><span className="font-body text-body-sm text-on-surface-muted">Charbagh Railway Station</span></div>
              <div className="flex flex-col"><span className="font-headline text-title-lg font-bold text-primary">18 min</span><span className="font-body text-body-sm text-on-surface-muted">Ekana Stadium &amp; Palassio</span></div>
              <div className="flex flex-col"><span className="font-headline text-title-lg font-bold text-primary">22 min</span><span className="font-body text-body-sm text-on-surface-muted">Hazratganj</span></div>
            </div>

            <div id="hotel-map" className="relative h-[360px] overflow-hidden rounded-lg border border-outline-subtle bg-surface-sand">
              <iframe
                title="Map showing Hotel Celestial Casa in Ashiyana, Lucknow"
                src="https://www.google.com/maps?q=Hotel+Celestial+Casa,+Ashiyana,+Lucknow&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a href="https://maps.google.com/?q=Hotel+Celestial+Casa+Ashiyana+Lucknow" target="_blank" rel="noopener noreferrer" className="absolute bottom-gutter-md right-gutter-md inline-flex items-center gap-gutter-xs rounded-full bg-primary px-gutter-lg py-gutter-sm font-label text-label-sm uppercase tracking-wider text-on-primary shadow-lg">
                <FiNavigation aria-hidden="true" /><span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="private-walkthrough" aria-label="Private walkthrough and concierge scheduling" className="border-b border-outline-subtle bg-surface-card py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">In-Person &amp; Arrival Concierge</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Visit Us for a Private Walkthrough</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">Tour our venues, sample the Dastarkhwan kitchen, or arrange seamless airport transfers.</p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
            <WalkthroughCard icon={FiMap} time="10 AM – 7 PM" title="Guided Venue Tour" text="Walk through the lawn, banquet hall, and guest suites with our events director." action="Book a Venue Tour" type="Weddings" note="I would like to schedule a guided venue walkthrough at Hotel Celestial Casa." onAction={startConcierge} />
            <WalkthroughCard icon={FiCoffee} time="By Appointment" title="Dastarkhwan Menu Tasting" text="Experience Awadhi dishes, live counters, and custom family or celebration menus." action="Request a Tasting" type="Restaurant" note="I would like to request a Dastarkhwan menu tasting for an upcoming celebration." onAction={startConcierge} />
            <WalkthroughCard icon={FiNavigation} time="24-Hour Desk" title="Airport Transfer & Group Stays" text="Coordinate airport pickups and multi-room wedding or corporate blocks." action="Coordinate Arrival" type="Room Reservations" note="I would like to coordinate airport transfers and group room reservations." onAction={startConcierge} />
          </div>
        </div>
      </section>

      <section aria-label="Connect with Hotel Celestial Casa" className="bg-surface py-section">
        <div className="mx-auto max-w-[1360px] px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-xl rounded-lg bg-primary-deep p-gutter-xl text-on-primary shadow-[0_24px_60px_-24px_rgba(21,54,40,0.45)] md:p-gutter-2xl lg:flex-row lg:items-center">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-tertiary">Hotel Celestial Casa · Ashiyana</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-primary sm:text-headline-lg">Let&apos;s Make Your Next Experience Memorable</h2>
              <p className="font-body text-body-md leading-relaxed text-on-primary/85">Reserve a restful room, host a grand wedding, or plan a family dinner in Lucknow.</p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link href="/#enquiry" className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-secondary hover:bg-surface hover:text-primary">Book Your Stay</Link>
              <a href="tel:+917054250911" className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-on-primary/35 px-7 py-3.5 font-label text-label-sm uppercase tracking-wider text-on-primary hover:border-secondary hover:text-surface">
                <FiPhone className="text-body-md" aria-hidden="true" /><span>+91 7054250911</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactField({
  label,
  htmlFor,
  required = false,
  error = false,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={htmlFor} className="font-label text-label-sm uppercase tracking-wider text-on-surface">
        {label}{required && <span className="text-primary" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <span role="alert" className="font-body text-body-sm text-primary">Please complete this field correctly.</span>}
    </div>
  );
}

function WalkthroughCard({
  icon: Icon,
  time,
  title,
  text,
  action,
  type,
  note,
  onAction,
}: {
  icon: typeof FiMap;
  time: string;
  title: string;
  text: string;
  action: string;
  type: string;
  note: string;
  onAction: (type: string, note: string) => void;
}) {
  return (
    <article className="group flex flex-col justify-between gap-gutter-lg rounded-lg border border-outline-subtle bg-surface p-gutter-xl shadow-[0_14px_36px_-18px_rgba(29,27,22,0.08)] transition-all hover:-translate-y-1 hover:border-secondary">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-subtle bg-surface-card text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
            <Icon className="text-title-lg" aria-hidden="true" />
          </span>
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">{time}</span>
        </div>
        <h3 className="font-title text-title-lg font-bold text-on-surface">{title}</h3>
        <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{text}</p>
      </div>
      <button type="button" onClick={() => onAction(type, note)} className="inline-flex items-center gap-gutter-xs self-start text-left font-label text-label-sm uppercase tracking-wider text-primary hover:text-primary-deep">
        <span>{action}</span><FiArrowUp className="text-body-md" aria-hidden="true" />
      </button>
    </article>
  );
}

      <section aria-label="Contact information" className="border-b border-outline-subtle bg-surface-card py-section">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-2xl px-gutter-md md:px-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <span className="h-px w-8 bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Direct Channels</span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface sm:text-headline-lg">Reach Us at Your Convenience</h2>
            </div>
            <p className="max-w-sm font-body text-body-sm text-on-surface-muted">Speak directly with our front desk, reservations team, or celebration planners.</p>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.number} className="group flex flex-col justify-between gap-gutter-lg rounded-lg border border-outline-subtle bg-surface p-gutter-xl shadow-[0_14px_36px_-18px_rgba(29,27,22,0.08)] transition-all hover:-translate-y-1 hover:border-secondary">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-subtle bg-surface-card text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                        <Icon className="text-title-lg" aria-hidden="true" />
                      </span>
                      <span className="font-label text-label-sm uppercase tracking-widest text-primary">{card.number}</span>
                    </div>
                    <h3 className="font-title text-title-lg font-bold text-on-surface">{card.title}</h3>
                    <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">{card.content}</p>
                  </div>
                  <a href={card.href} target={card.external ? "_blank" : undefined} rel={card.external ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-primary hover:text-primary-deep">
                    <span>{card.action}</span>
                    {card.external ? <FiExternalLink className="text-body-md" aria-hidden="true" /> : <FiArrowRight className="text-body-md" aria-hidden="true" />}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
