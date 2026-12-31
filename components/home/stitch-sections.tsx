import Image from "next/image";
import {
  FaBed,
  FaCouch,
  FaLandmark,
  FaPlane,
  FaSeedling,
  FaTrainSubway,
  FaTv,
  FaUtensils,
  FaPeopleGroup,
  FaBellConcierge,
} from "react-icons/fa6";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiCoffee,
  FiNavigation,
  FiWifi,
  FiX,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { MotionSection } from "@/components/common/motion-section";

export function HeroSection() {
  return (
    <MotionSection id="hero" className="relative overflow-hidden bg-surface pt-gutter-xl pb-section-sm lg:pt-gutter-2xl lg:pb-section">
        
        <svg className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] opacity-40" viewBox="0 0 500 500" fill="none" aria-hidden="true">
          <circle cx="250" cy="250" r="220" stroke="#C7A56D" strokeWidth="0.8" strokeDasharray="4 6"></circle>
          <circle cx="250" cy="250" r="165" stroke="#A8B5A0" strokeWidth="0.8"></circle>
          <path d="M250 15V45M250 455V485M15 250H45M455 250H485" stroke="#C7A56D" strokeWidth="1"></path>
        </svg>

        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl relative z-10">
            
            <div className="gsap-hero-stagger flex items-center gap-gutter-md">
              <span className="inline-block w-8 h-px bg-secondary" aria-hidden="true"></span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
                Ashiyana, Lucknow · Boutique Hotel &amp; Celebration Estate
              </span>
            </div>

            
            <h1 id="hero-headline" data-design-text-token="display-xl" className="gsap-hero-title font-display text-display-xl-mobile lg:text-display-xl text-on-surface text-balance">
              Where Quiet Stays Meet Luminous Celebrations
            </h1>

            <p data-design-text-token="body-lg" className="gsap-hero-stagger font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              A sunlit sanctuary in Sector M, Ashiyana, crafted for unhurried stays, warm Lucknow hospitality, and milestone gatherings in Lucknow.
            </p>

            
            <div className="gsap-hero-stagger grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <a href="#stay" className="group rounded-md bg-surface-card border border-outline-subtle p-gutter-lg transition-transform duration-surface-enter hover:-translate-y-1 hover:border-primary">
                <div className="flex items-center justify-between mb-gutter-sm">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">01 · STAY</span>
                  <FiArrowRight className="text-title-md text-secondary transition-transform duration-state-change group-hover:translate-x-1" aria-hidden="true" />
                </div>
                <h2 data-design-text-token="title-lg" className="font-headline text-title-lg text-on-surface mb-gutter-xs">Restful Rooms &amp; Suites</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">Personal sanctuaries with warm interiors, plush bedding, and attentive room service.</p>
              </a>

              <a href="#celebrate" className="group rounded-md bg-surface-sand border border-outline-subtle p-gutter-lg transition-transform duration-surface-enter hover:-translate-y-1 hover:border-primary">
                <div className="flex items-center justify-between mb-gutter-sm">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">02 · CELEBRATE</span>
                  <FiArrowRight className="text-title-md text-secondary transition-transform duration-state-change group-hover:translate-x-1" aria-hidden="true" />
                </div>
                <h2 data-design-text-token="title-lg" className="font-headline text-title-lg text-on-surface mb-gutter-xs">Lawns &amp; Grand Banquets</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">Weddings, engagements, Mehendi, Sangeet, and receptions in LDA Colony &amp; Ashiyana.</p>
              </a>
            </div>

            
            <div className="gsap-hero-stagger flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a href="#enquiry" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label transition-transform duration-state-change ease-state-change hover:bg-primary-deep hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <FiCalendar className="text-title-md" aria-hidden="true" />
                <span data-design-text-token="label-lg" className="text-label-lg">Book Your Stay</span>
              </a>
              <a href="#booking-search-panel" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center rounded-full border border-primary text-primary bg-transparent px-gutter-xl py-gutter-md font-label transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <span data-design-text-token="label-lg" className="text-label-lg">Plan a Celebration</span>
              </a>
            </div>
          </div>

          
          <div className="lg:col-span-5 relative">
            
            <div id="hero-primary-mask" className="gsap-img-mask relative ml-auto w-11/12 sm:w-10/12 rounded-t-full rounded-b-md border border-outline-subtle bg-surface-card p-gutter-sm">
              <Image src="/images/stitch/stitch-02.webp" alt="Hotel Celestial Casa exterior facade in Ashiyana, Lucknow" width={680} height={480} sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" className="w-full h-[420px] sm:h-[520px] object-cover rounded-t-full rounded-b-sm" />
            </div>

            
            <div id="hero-parallax-card" className="gsap-img-mask relative sm:absolute -mt-16 sm:mt-0 sm:-bottom-8 sm:-left-6 w-7/12 sm:w-6/12 rounded-md bg-surface-card p-gutter-sm border border-outline-subtle shadow-[0_20px_50px_-12px_rgba(29,27,22,0.12)]">
              <Image src="/images/stitch/stitch-03.webp" alt="Hotel Celestial Casa banquet hall stage and dining setting" width={262} height={299} sizes="(min-width: 640px) 30vw, 60vw" loading="eager" className="w-full h-44 sm:h-52 object-cover rounded-sm" />
              <div className="pt-gutter-sm px-gutter-xs flex items-center justify-between">
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface">Grand Banquets</span>
                <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function BookingSearchPanel() {
  return (
    <MotionSection id="booking-search-panel" aria-label="Search Stays and Celebrations" className="bg-surface-sand/45 border-t border-outline-subtle py-gutter-xl">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl">
          <div className="rounded-md bg-surface-card border border-outline-subtle p-gutter-lg sm:p-gutter-xl shadow-[0_16px_40px_-20px_rgba(29,27,22,0.10)]">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg pb-gutter-md border-b border-outline-subtle">
              <div role="tablist" aria-label="Booking Mode" className="inline-flex items-center rounded-full bg-surface-sand/70 p-1">
                <button id="booking-tab-stay" type="button" role="tab" aria-selected="true" aria-controls="booking-panel-stay" className="booking-mode-tab rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change">
                  Stay · Room Booking
                </button>
                <button id="booking-tab-celebrate" type="button" role="tab" aria-selected="false" aria-controls="booking-panel-celebrate" className="booking-mode-tab rounded-full text-on-surface-muted px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest hover:text-primary transition-colors duration-state-change">
                  Celebrate · Events
                </button>
              </div>
              <span data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                Direct room reservations or bespoke wedding &amp; banquet quotations
              </span>
            </div>

            
            <form id="booking-panel-stay" role="tabpanel" aria-labelledby="booking-tab-stay" action="/booking" method="get" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-gutter-md items-end">
              <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-checkin" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Check-in</label>
                <input id="home-checkin" name="checkin" type="date" defaultValue="2026-12-30" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" />
              </div>
              <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-checkout" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Check-out</label>
                <input id="home-checkout" name="checkout" type="date" defaultValue="2027-01-01" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" />
              </div>
              <div className="col-span-1 lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-adults" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Adults</label>
                <select id="home-adults" name="adults" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" defaultValue="2">
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                </select>
              </div>
              <div className="col-span-1 lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-children" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Children</label>
                <select id="home-children" name="children" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" defaultValue="0">
                  <option value="0">0 Children</option>
                  <option value="1">1 Child</option>
                  <option value="2">2 Children</option>
                </select>
              </div>
              <div className="col-span-1 lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-rooms" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Rooms</label>
                <select id="home-rooms" name="rooms" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" defaultValue="1">
                  <option value="1">1 Room</option>
                  <option value="2">2 Rooms</option>
                  <option value="3">3 Rooms</option>
                </select>
              </div>
              <div className="col-span-2 sm:col-span-4 lg:col-span-2">
                <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary text-on-primary px-gutter-md py-2.5 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:bg-primary-deep hover:-translate-y-0.5">
                  <span>Check Availability</span>
                </button>
              </div>
            </form>

            
            <form id="booking-panel-celebrate" hidden role="tabpanel" aria-labelledby="booking-tab-celebrate" action="../weddings-banquets/HotelCelestialCasaWeddingsBanquets.html#celebrate-enquiry" method="get" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-md items-end">
              <div className="lg:col-span-3 flex flex-col gap-1">
                <label htmlFor="home-event-type" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Event Type</label>
                <select id="home-event-type" name="eventType" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary">
                  <option value="Wedding &amp; Reception">Wedding &amp; Reception</option>
                  <option value="Engagement / Sangeet">Engagement / Sangeet</option>
                  <option value="Mehendi Ceremony">Mehendi Ceremony</option>
                  <option value="Corporate Gala">Corporate Gala</option>
                </select>
              </div>
              <div className="lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-event-date" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Event Date</label>
                <input id="home-event-date" name="eventDate" type="date" defaultValue="2027-02-14" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" />
              </div>
              <div className="lg:col-span-2 flex flex-col gap-1">
                <label htmlFor="home-event-guests" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Guests</label>
                <select id="home-event-guests" name="guests" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary" defaultValue="120 - 250 Guests">
                  <option value="50 - 120 Guests">50 – 120 Guests</option>
                  <option value="120 - 250 Guests">120 – 250 Guests</option>
                  <option value="250 - 500 Guests">250 – 500 Guests</option>
                  <option value="500+ Guests">500+ Guests</option>
                </select>
              </div>
              <div className="lg:col-span-3 flex flex-col gap-1">
                <label htmlFor="home-event-venue" className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">Venue Preference</label>
                <select id="home-event-venue" name="venue" className="w-full rounded-sm border border-outline bg-surface px-gutter-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-primary">
                  <option value="Celebration Lawn">Celebration Lawn</option>
                  <option value="Grand Banquet Hall">Grand Banquet Hall</option>
                  <option value="Both Lawn &amp; Banquet">Both Lawn &amp; Banquet</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-primary text-on-primary px-gutter-md py-2.5 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:bg-primary-deep hover:-translate-y-0.5">
                  <span>Enquire Now</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </MotionSection>
  );
}

export function WelcomeSection() {
  return (
    <MotionSection id="welcome" className="bg-surface-card py-section-sm lg:py-section border-y border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-6 gsap-img-mask rounded-md">
            <Image src="/images/stitch/stitch-04.webp" alt="Chandelier-lit grand banquet hall interior at Hotel Celestial Casa, Lucknow" width={534} height={355} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[380px] sm:h-[460px] object-cover rounded-md" />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
              Welcome to Celestial Casa
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Awadhi warmth, shaped into calm architecture
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Located in Ashiyana, LDA Colony, Hotel Celestial Casa brings together restful guest rooms, a chandelier-lit marriage hall, and a landscaped celebration lawn under one roof—crafted for seamless stays and memorable family gatherings.
            </p>

            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-outline-subtle">
              <div>
                <p data-design-text-token="headline-md" className="font-headline text-headline-md text-primary tabular-nums">Stay</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">Personal Sanctuaries</p>
              </div>
              <div>
                <p data-design-text-token="headline-md" className="font-headline text-headline-md text-primary tabular-nums">Banquet</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">Grand Celebrations</p>
              </div>
              <div>
                <p data-design-text-token="headline-md" className="font-headline text-headline-md text-primary tabular-nums">Lawn</p>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">Lush Open-Air Venue</p>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function RoomsSection() {
  return (
    <MotionSection id="stay" className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-2xl">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg gsap-stagger-group">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">Stay With Us</span>
              <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Restful sanctuaries bathed in warm light
              </h2>
            </div>
            <a href="#enquiry" className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-primary-deep transition-colors duration-state-change">
              <span>View All Room Categories</span>
              <FiArrowRight className="text-title-md" aria-hidden="true" />
            </a>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center bg-surface-card rounded-lg border border-outline-subtle p-gutter-md md:p-gutter-xl gsap-stagger-group">
            <div className="lg:col-span-7 gsap-img-mask rounded-md">
              <Image src="/images/stitch/stitch-05.webp" alt="Hotel Celestial Casa Executive Suite with king bed, golden drapes, and sitting area" width={634} height={330} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[320px] sm:h-[420px] object-cover transition-transform duration-image-reveal hover:scale-105" />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" className="inline-flex items-center rounded-full bg-surface-sand text-on-surface px-gutter-md py-gutter-xs border border-outline-subtle">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm">Executive Suite</span>
                </span>
              </div>
              <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface">The Celestial Suite</h3>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
                Spaciously appointed for bridal families and visiting guests, featuring a tufted king bed, warm cove lighting, dedicated sofa seating, and full-height golden drapery.
              </p>
              <ul className="grid grid-cols-2 gap-gutter-sm py-gutter-sm border-y border-outline-subtle font-body text-body-sm text-on-surface">
                <li className="flex items-center gap-gutter-xs"><FaBed className="text-title-md text-primary" aria-hidden="true" /> King Bed</li>
                <li className="flex items-center gap-gutter-xs"><FaCouch className="text-title-md text-primary" aria-hidden="true" /> Lounge Seating</li>
                <li className="flex items-center gap-gutter-xs"><FiWifi className="text-title-md text-primary" aria-hidden="true" /> High-Speed Wi-Fi</li>
                <li className="flex items-center gap-gutter-xs"><FaBellConcierge className="text-title-md text-primary" aria-hidden="true" /> 24/7 Room Service</li>
              </ul>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#enquiry" className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change">
                  Book Now
                </a>
                <a href="#enquiry" className="inline-flex items-center justify-center rounded-full border border-outline text-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg hover:border-primary hover:text-primary transition-colors duration-state-change">
                  View Rooms
                </a>
              </div>
            </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
            <article className="md:col-span-6 flex flex-col gap-gutter-md gsap-stagger-group">
              <div className="gsap-img-mask rounded-md border border-outline-subtle bg-surface-card p-gutter-xs">
                <Image src="/images/stitch/stitch-06.webp" alt="Deluxe Room at Hotel Celestial Casa with warm ivory walls and plush bedding" width={680} height={480} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[300px] object-cover rounded-sm transition-transform duration-image-reveal hover:scale-105" />
              </div>
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-on-surface">Deluxe Sanctuary Room</h3>
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted">King Bed · TV &amp; Desk</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
                Warm cream panelling, acoustic calm, and crisp linens crafted for restful solo or couple stays in Ashiyana.
              </p>
              <div>
                <a href="#enquiry" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline">
                  <span>Book Deluxe Room</span>
                  <FiArrowUpRight className="text-title-md" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="md:col-span-6 md:mt-gutter-2xl flex flex-col gap-gutter-md gsap-stagger-group">
              <div className="gsap-img-mask rounded-md border border-outline-subtle bg-surface-card p-gutter-xs">
                <Image src="/images/hotel/room-two.webp" alt="Hotel Celestial Casa room interior with wardrobe, media console, and warm lighting" width={680} height={480} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[300px] object-cover rounded-sm transition-transform duration-image-reveal hover:scale-105" />
              </div>
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-on-surface">Executive Comfort Room</h3>
                <span data-design-text-token="label-sm" className="font-label text-label-sm text-on-surface-muted">Workstation · Wardrobe</span>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
                Thoughtful dark-wood storage, smart TV media wall, and climate-controlled comfort ideal for business travellers and wedding guests.
              </p>
              <div>
                <a href="#enquiry" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline">
                  <span>Book Executive Room</span>
                  <FiArrowUpRight className="text-title-md" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </MotionSection>
  );
}

export function CelebrationSection() {
  return (
    <MotionSection id="celebrate" className="bg-surface-sand py-section-sm lg:py-section border-y border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
              Celebrate at Celestial Casa
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Every milestone, staged with timeless grace
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
              From sunlit Haldi mornings to starlit Sangeet nights and intimate anniversaries, our dedicated celebration curators orchestrate every ritual and floral detail.
            </p>

            
            <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Celebration occasions">
              <button type="button" role="tab" aria-selected="true" data-occasion="weddings" className="occasion-tab rounded-full bg-primary text-on-primary px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change">
                Weddings &amp; Receptions
              </button>
              <button type="button" role="tab" aria-selected="false" data-occasion="haldi" className="occasion-tab rounded-full bg-surface-card text-on-surface border border-outline-subtle px-gutter-md py-gutter-sm font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                Haldi &amp; Mehendi
              </button>
              <button type="button" role="tab" aria-selected="false" data-occasion="sangeet" className="occasion-tab rounded-full bg-surface-card text-on-surface border border-outline-subtle px-gutter-md py-gutter-sm font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                Sangeet &amp; Engagements
              </button>
              <button type="button" role="tab" aria-selected="false" data-occasion="social" className="occasion-tab rounded-full bg-surface-card text-on-surface border border-outline-subtle px-gutter-md py-gutter-sm font-label text-label-lg hover:border-primary transition-colors duration-state-change">
                Birthdays &amp; Anniversaries
              </button>
            </div>

            
            <div id="occasion-detail" className="rounded-md bg-surface-card p-gutter-lg border border-outline-subtle flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <h3 id="occasion-title" data-design-text-token="title-lg" className="font-headline text-title-lg text-on-surface">Grand Weddings &amp; Receptions</h3>
                <span id="occasion-cap" data-design-text-token="label-sm" className="font-label text-label-sm text-primary tabular-nums">Up to 600 Guests</span>
              </div>
              <p id="occasion-desc" data-design-text-token="body-sm" className="font-body text-body-sm text-on-surface-muted">
                Seamless indoor-outdoor flow pairing our manicured Celestial Lawn with the pillarless Grand Banquet Hall, private bridal suites, and curated Awadhi feast menus.
              </p>
            </div>

            <div>
              <a href="#enquiry" className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change">
                Enquire for Celebration Dates
              </a>
            </div>
          </div>

          
          <div className="lg:col-span-7">
            <div className="gsap-img-mask rounded-lg bg-surface-card p-gutter-sm border border-outline-subtle">
              <Image src="/images/stitch/stitch-08.webp" alt="Floral wedding and reception stage setup at Hotel Celestial Casa, Lucknow" width={534} height={500} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[380px] sm:h-[500px] object-cover rounded-md" />
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function BanquetSection() {
  return (
    <MotionSection id="banquets" className="bg-surface-card py-section-sm lg:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg gsap-stagger-group">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">Banquets &amp; Lawn</span>
              <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Architectural venues for indoor grandeur and open-air magic
              </h2>
            </div>

            
            <div className="inline-flex rounded-full bg-surface p-gutter-xs border border-outline-subtle self-start">
              <button type="button" data-venue="lawn" className="venue-toggle rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change">
                The Celestial Lawn
              </button>
              <button type="button" data-venue="banquet" className="venue-toggle rounded-full text-on-surface-muted px-gutter-lg py-gutter-sm font-label text-label-lg hover:text-on-surface transition-colors duration-state-change">
                Grand Banquet Hall
              </button>
            </div>
          </div>

          
          <div id="venue-lawn" className="venue-panel grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 gsap-img-mask rounded-lg border border-outline-subtle">
              <Image src="/images/stitch/stitch-08.webp" alt="The Celestial Lawn wedding and reception floral grounds at Hotel Celestial Casa" width={534} height={500} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[360px] sm:h-[460px] object-cover transition-transform duration-image-reveal hover:scale-105" />
            </div>
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg bg-surface rounded-lg p-gutter-xl border border-outline-subtle gsap-stagger-group">
              <span data-design-text-token="label-sm" className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Outdoor Estate</span>
              <h3 data-design-text-token="headline-md" className="font-headline font-bold text-headline-md text-on-surface">The Celestial Lawn</h3>
              <p data-design-text-token="body-md" className="font-body font-semibold text-body-md text-on-surface-muted text-pretty">
                Expansive manicured grounds framed for grand wedding mandaps, floral stages, and warm ambient evening receptions in Ashiyana.
              </p>
              <dl className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline-subtle">
                <div>
                  <dt className="font-label font-bold text-label-sm text-on-surface-muted">Capacity</dt>
                  <dd className="font-headline font-bold text-title-lg text-on-surface tabular-nums">600 Guests</dd>
                </div>
                <div>
                  <dt className="font-label font-bold text-label-sm text-on-surface-muted">Setting</dt>
                  <dd className="font-headline font-bold text-title-lg text-on-surface tabular-nums">Open-Air Lawn</dd>
                </div>
              </dl>
              <a href="#enquiry" className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label font-bold text-label-lg hover:bg-primary-deep transition-colors duration-state-change">
                Request Lawn Availability
              </a>
            </div>
          </div>

          
          <div id="venue-banquet" hidden className="venue-panel grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 overflow-hidden rounded-lg border border-outline-subtle">
              <Image src="/images/hotel/banquet-two.webp" alt="Grand Banquet Hall with chandeliers and draped ceiling at Hotel Celestial Casa" width={1600} height={1078} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[360px] sm:h-[460px] object-cover transition-transform duration-image-reveal hover:scale-105" />
            </div>
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg bg-surface rounded-lg p-gutter-xl border border-outline-subtle">
              <span data-design-text-token="label-sm" className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Indoor Ballroom</span>
              <h3 data-design-text-token="headline-md" className="font-headline font-bold text-headline-md text-on-surface">Grand Banquet Hall</h3>
              <p data-design-text-token="body-md" className="font-body font-semibold text-body-md text-on-surface-muted text-pretty">
                A pillarless, climate-controlled hall crowned with warm chandeliers, draped ceilings, and direct pre-function foyer access.
              </p>
              <dl className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline-subtle">
                <div>
                  <dt className="font-label font-bold text-label-sm text-on-surface-muted">Capacity</dt>
                  <dd className="font-headline font-bold text-title-lg text-on-surface tabular-nums">350 Guests</dd>
                </div>
                <div>
                  <dt className="font-label font-bold text-label-sm text-on-surface-muted">Climate</dt>
                  <dd className="font-headline font-bold text-title-lg text-on-surface tabular-nums">Full AC Hall</dd>
                </div>
              </dl>
              <a href="#enquiry" className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label font-bold text-label-lg hover:bg-primary-deep transition-colors duration-state-change">
                Request Banquet Availability
              </a>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function DiningSection() {
  return (
    <MotionSection id="dining" className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">
              Dining Experience
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline font-bold text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Dastarkhwan &amp; Dining Hall: Slow-cooked Awadhi heritage
            </h2>
            <p data-design-text-token="body-md" className="font-body font-semibold text-body-md text-on-surface-muted text-pretty">
              Our kitchen celebrates Lucknow&#39;s culinary soul alongside multi-cuisine favourites—from saffron-infused kebabs and hand-rolled breads to artisanal morning breakfast and fresh chai.
            </p>
            <div className="flex flex-col gap-gutter-md border-t border-outline-subtle pt-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <FaUtensils className="text-title-lg text-secondary mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-title font-bold text-title-md text-on-surface">Chef&#39;s Tasting &amp; Banquet Catering</h3>
                  <p className="font-body font-semibold text-body-sm text-on-surface-muted">Bespoke multi-cuisine menus crafted for intimate dinners and 600-guest receptions.</p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <FiClock className="text-title-lg text-secondary mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-title font-bold text-title-md text-on-surface">Open Daily · 7:00 AM – 11:30 PM</h3>
                  <p className="font-body font-semibold text-body-sm text-on-surface-muted">Warm dining room seating and 24-hour in-room dining for resident guests.</p>
                </div>
              </div>
            </div>
            <div className="pt-gutter-xs">
              <a href="#dining" className="inline-flex items-center gap-gutter-sm rounded-full border border-primary text-primary px-gutter-xl py-gutter-sm font-label font-bold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change">
                <span>Explore Dining &amp; Menus</span>
                <FiArrowRight className="text-title-md" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="gsap-img-mask rounded-lg border border-outline-subtle bg-surface-card p-gutter-sm">
              <Image src="/images/hotel/dining-one.webp" alt="Dining room interior at Hotel Celestial Casa, Ashiyana, Lucknow" width={640} height={427} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[360px] sm:h-[460px] object-cover rounded-md transition-transform duration-image-reveal hover:scale-105" />
            </div>
            <div className="gsap-img-mask hidden sm:block sm:absolute -bottom-6 -right-4 w-56 rounded-md bg-surface-card p-gutter-xs border border-outline-subtle shadow-[0_20px_50px_-12px_rgba(29,27,22,0.14)]">
              <Image src="/images/hotel/dining-one.webp" alt="Curated Awadhi culinary presentation" width={640} height={427} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-36 object-cover rounded-sm" />
              <div className="pt-gutter-xs px-gutter-xs flex items-center justify-between">
                <span className="font-label font-bold text-label-sm text-on-surface">Awadhi Heritage</span>
                <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function CorporateSection() {
  return (
    <MotionSection id="corporate" className="bg-surface-sand py-section-sm border-y border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="gsap-img-mask rounded-lg border border-outline-subtle bg-surface-card p-gutter-sm shadow-[0_20px_50px_-15px_rgba(29,27,22,0.08)]">
              <Image src="/images/hotel/about-two.webp" alt="Sunlit Executive Boardroom and Conference Suite overlooking garden courtyard" width={410} height={557} sizes="(min-width: 1024px) 50vw, 100vw" className="w-full h-[320px] sm:h-[380px] object-cover rounded-md transition-transform duration-image-reveal hover:scale-105" />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">
              Meetings &amp; Corporate Events
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline font-bold text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Focused boardrooms with garden calm
            </h2>
            <p data-design-text-token="body-md" className="font-body font-semibold text-body-md text-on-surface-muted text-pretty">
              Host executive offsites, leadership summits, and product launches in sound-insulated rooms equipped with 4K presentation displays, fiber connectivity, and curated working lunches.
            </p>
            <div className="flex flex-wrap gap-gutter-lg pt-gutter-xs font-label font-bold text-label-lg text-on-surface">
              <span className="flex items-center gap-gutter-xs"><FaPeopleGroup className="text-title-md text-primary" aria-hidden="true" /> 18–120 Delegates</span>
              <span className="flex items-center gap-gutter-xs"><FaTv className="text-title-md text-primary" aria-hidden="true" /> Integrated 4K AV</span>
              <span className="flex items-center gap-gutter-xs"><FiCoffee className="text-title-md text-primary" aria-hidden="true" /> Artisanal Breaks</span>
            </div>
            <div className="pt-gutter-sm">
              <a href="#enquiry" className="inline-flex items-center justify-center rounded-full border border-primary text-primary px-gutter-xl py-gutter-sm font-label font-bold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change">
                Request Corporate Proposal
              </a>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function ExperiencesSection() {
  const destinations: {
    name: string;
    distance: number;
    minutes?: number;
    Icon: IconType;
  }[] = [
    { name: "Lucknow Airport", distance: 6.8, minutes: 18, Icon: FaPlane },
    { name: "Charbagh station", distance: 9.3, minutes: 25, Icon: FaTrainSubway },
    { name: "Hazratganj", distance: 11.4, minutes: 36, Icon: FaLandmark },
    { name: "Deva Sharif", distance: 24, Icon: FaSeedling },
  ];
  const longestDistance = Math.max(...destinations.map(({ distance }) => distance));

  return (
    <MotionSection id="experiences" className="bg-surface-card border-y border-outline-subtle py-section-sm lg:py-section">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
        <div className="max-w-3xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            Experiences in and around Lucknow
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Gather well. Discover Lucknow.
          </h2>
          <p className="font-body text-body-md text-on-surface-muted max-w-2xl text-pretty">
            Thoughtful celebrations, a pause in the garden, and familiar city landmarks within reach.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <article className="sm:col-span-2 relative overflow-hidden rounded-lg bg-primary text-on-primary p-gutter-lg md:p-gutter-xl">
              <FaSeedling className="absolute right-gutter-lg top-gutter-lg h-6 w-6 text-secondary" aria-hidden="true" />
              <div className="max-w-xl flex flex-col items-start gap-gutter-md">
                <span className="font-label text-label-sm uppercase tracking-widest text-secondary">
                  Celebrations, thoughtfully planned
                </span>
                <h3 className="font-headline text-headline-md text-balance">
                  Make room for the moments that matter.
                </h3>
                <p className="font-body text-body-sm text-on-primary/80 max-w-lg text-pretty">
                  From weddings and receptions to corporate gatherings, the hotel&apos;s event team helps bring the details together around your occasion.
                </p>
                <a href="#celebrate" className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-on-primary hover:text-secondary transition-colors">
                  Explore celebrations
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="rounded-lg border border-outline-subtle bg-surface p-gutter-lg flex flex-col items-start gap-gutter-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary-tint text-primary">
                <FaSeedling className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">
                A little room to slow down
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Take a stroll through the hotel&apos;s landscaped gardens between plans.
              </p>
            </article>

            <article className="rounded-lg border border-outline-subtle bg-surface-sand/60 p-gutter-lg flex flex-col items-start gap-gutter-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-card text-primary">
                <FaLandmark className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-lg text-on-surface">
                Find your Lucknow
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Make time for Hazratganj, Charbagh, and the nearby Deva Sharif shrine.
              </p>
            </article>
          </div>

          <aside className="lg:col-span-5 rounded-lg border border-outline-subtle bg-surface-card p-gutter-lg md:p-gutter-xl shadow-[0_16px_40px_-24px_rgba(29,27,22,0.18)]">
            <div className="flex items-start justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  Around the city
                </span>
                <h3 className="mt-gutter-xs font-headline text-title-lg text-on-surface">
                  Nearby, by distance
                </h3>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-sand text-primary">
                <FaPlane className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <ul className="mt-gutter-lg space-y-gutter-md" aria-label="Hotel-published distances to nearby destinations">
              {destinations.map(({ name, distance, minutes, Icon }) => (
                <li key={name}>
                  <div className="mb-gutter-xs flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex min-w-0 items-center gap-gutter-xs font-label text-label-sm text-on-surface">
                      <Icon className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.7} aria-hidden="true" />
                      <span className="truncate">{name}</span>
                    </span>
                    <span className="shrink-0 font-label text-label-sm font-bold tabular-nums text-on-surface">
                      {distance} km
                      {minutes ? <span className="ml-gutter-xs font-semibold text-on-surface-muted">· ~{minutes} min</span> : null}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-sand" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-secondary"
                      style={{ width: `${(distance / longestDistance) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-gutter-lg border-t border-outline-subtle pt-gutter-md font-body text-label-sm text-on-surface-muted">
              Distances and drive estimates are as listed by the hotel; times can vary with traffic.
            </p>
          </aside>
        </div>
      </div>
    </MotionSection>
  );
}

export function GallerySection() {
  return (
    <MotionSection id="gallery" aria-label="Property Photography Gallery" className="bg-surface py-section-sm lg:py-section border-b border-outline-subtle">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-lg border-b border-outline-subtle pb-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-xl">
              <div className="flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-secondary" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">Curated Archive</span>
              </div>
              <h2 className="gsap-split-heading font-headline font-bold text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Spaces, Gatherings &amp; Quiet Details
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted max-w-sm">
              Select a chapter below or open any photograph for full-screen detail.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter gallery photographs">
              {[
                ["all", "All Photos"],
                ["property", "Architecture & Lawns"],
                ["rooms", "Rooms & Suites"],
                ["weddings", "Weddings & Banquets"],
                ["dining", "Dining & Culinary"],
                ["corporate", "Corporate & Events"],
              ].map(([filter, label], index) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={index === 0 ? "true" : "false"}
                  data-filter={filter}
                  className={index === 0
                    ? "gallery-filter rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-sm transition-colors"
                    : "gallery-filter rounded-full bg-surface-card text-on-surface-muted border border-outline-subtle px-4 py-2 font-label text-label-sm hover:text-primary transition-colors"}
                >
                  {label}
                </button>
              ))}
            </div>
            <span id="gallery-count" className="font-label text-label-sm text-on-surface-muted shrink-0">Showing 12 photographs</span>
          </div>
        </div>

        <div id="masonry-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg">
          {[
            ["lg:col-span-6", "aspect-[16/10]", "property", "Architecture & Lawns", "Grand Arrival Facade", "Grand Arrival Facade — Ashiyana, Lucknow", "/images/stitch/stitch-02.webp", "Hotel Celestial Casa grand arrival facade"],
            ["lg:col-span-6", "aspect-[16/10]", "property corporate", "Architecture & Lawns", "The Welcome Atrium", "The Welcome Atrium & Marble Concierge Lobby", "/images/hotel/contact-lobby.png", "Sunlit marble lobby and reception lounge"],
            ["lg:col-span-4", "aspect-[4/5]", "rooms", "Rooms & Suites", "Celestial Heritage Suite", "Celestial Heritage Suite with Private Living Salon", "/images/hotel/room-one.webp", "Celestial Heritage Suite interior"],
            ["lg:col-span-4", "aspect-[4/5]", "weddings", "Weddings & Banquets", "Mandap & Floral Aisle", "Evening Wedding Mandap & Floral Courtyard", "/images/hotel/wedding-1.jpg", "Wedding mandap and floral lighting"],
            ["lg:col-span-4", "aspect-[4/5]", "dining", "Dining & Culinary", "Awadhi Table", "Signature Awadhi Culinary Presentation", "/images/hotel/dining-1.jpg", "Signature Awadhi dining presentation"],
            ["lg:col-span-7", "aspect-[16/10]", "property weddings", "Architecture & Lawns", "The Celestial Lawn", "The Celestial Lawn — Open-Air Reception Grounds", "/images/stitch/stitch-08.webp", "Celestial Lawn for evening receptions"],
            ["lg:col-span-5", "aspect-[8/7]", "rooms", "Rooms & Suites", "Garden Terrace Room", "Garden Terrace Room with Private Sit-Out", "/images/hotel/room-two.webp", "Garden Terrace Room with outdoor seating"],
            ["lg:col-span-4", "aspect-[4/3]", "rooms", "Rooms & Suites", "Premium Deluxe Room", "Premium Deluxe Room with Custom Furnishings", "/images/stitch/stitch-05.webp", "Premium deluxe room interior"],
            ["lg:col-span-4", "aspect-[4/3]", "weddings", "Weddings & Banquets", "Crystal Banquet Hall", "Crystal Banquet Hall & Celebration Stage", "/images/hotel/banquet-two.webp", "Grand chandelier banquet hall"],
            ["lg:col-span-4", "aspect-[4/3]", "corporate", "Corporate & Events", "Executive Boardroom", "Executive Boardroom & Leadership Summit Lounge", "/images/hotel/wedding-7.jpg", "Executive event and meeting space"],
            ["lg:col-span-6", "aspect-[16/10]", "property dining", "Architecture & Lawns", "Evening Courtyard", "Lantern-Lit Evening Courtyard & Lounge Terrace", "/images/hotel/wedding-6.jpg", "Evening courtyard lounge"],
            ["lg:col-span-6", "aspect-[16/10]", "dining", "Dining & Culinary", "Main Dining Salon", "Main Dining Salon with Chandelier Lighting", "/images/hotel/dining-2.jpg", "Formal dining salon with chandelier lighting"],
          ].map(([span, aspect, category, categoryLabel, shortTitle, caption, src, alt]) => (
            <button
              key={caption}
              type="button"
              data-category={category}
              data-category-label={categoryLabel}
              data-caption={caption}
              className={`gallery-item gallery-filter-item masonry-item group cursor-pointer flex flex-col gap-2.5 text-left ${span}`}
            >
              <span className={`gallery-photo-box gsap-img-mask relative overflow-hidden rounded-lg bg-surface-sand ${aspect} shadow-[0_16px_40px_-20px_rgba(29,27,22,0.16)] border border-outline-subtle`}>
                <Image src={src} alt={alt} width={800} height={600} sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" className="w-full h-full object-cover object-center transition-transform duration-image-reveal ease-image-reveal group-hover:scale-105" />
                <span className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface/90 text-primary opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-state-change shadow-md" aria-hidden="true">
                  <FiArrowUpRight className="text-title-md" />
                </span>
              </span>
              <span className="flex items-center justify-between gap-2 px-1">
                <span className="font-label text-label-sm uppercase tracking-wider text-primary">{categoryLabel}</span>
                <span className="font-body text-body-sm text-on-surface-muted text-right">{shortTitle}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

export function TestimonialsSection() {
  return (
    <MotionSection id="testimonials" className="bg-surface-card py-section-sm lg:py-section border-y border-outline-subtle">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl text-center flex flex-col items-center gap-gutter-xl gsap-stagger-group">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
            Guest Reflections
          </span>

          <blockquote id="testimonial-quote" data-design-text-token="headline-md" className="font-headline text-headline-md text-on-surface text-balance leading-relaxed">
            “We hosted our daughter&#39;s Mehendi and wedding reception at Celestial Casa. Every guest remarked on the calm elegance of the lawn, the warmth of the staff, and how effortless the two-day stay felt.”
          </blockquote>

          <div className="flex flex-col items-center gap-gutter-xs">
            <cite id="testimonial-author" className="not-italic font-title text-title-md text-on-surface">Ananya &amp; Vikramaditya Mehrotra</cite>
            <span id="testimonial-meta" className="font-body text-body-sm text-on-surface-muted">Wedding Celebration · Lucknow</span>
          </div>

          
          <div className="flex items-center gap-gutter-md">
            <button id="prev-testimonial" type="button" aria-label="Previous testimonial" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change">
              <FiArrowLeft className="text-title-lg" aria-hidden="true" />
            </button>
            <span id="testimonial-counter" className="font-label text-label-sm text-on-surface-muted tabular-nums">1 / 3</span>
            <button id="next-testimonial" type="button" aria-label="Next testimonial" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change">
              <FiArrowRight className="text-title-lg" aria-hidden="true" />
            </button>
          </div>
        </div>
      </MotionSection>
  );
}

export function OffersSection() {
  return (
    <MotionSection id="offers" className="bg-surface-sand/60 py-section-sm border-b border-outline-subtle">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">
              Direct Privileges &amp; Offers
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline font-bold text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Thoughtful advantages when you book direct
            </h2>
            <p data-design-text-token="body-md" className="font-body font-semibold text-body-md text-on-surface-muted text-pretty">
              Reserve directly with our Ashiyana hospitality desk for priority early check-in, curated family wedding room blocks, and complimentary celebration consultations.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md gsap-stagger-group">
            <article className="rounded-lg bg-surface-card border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors duration-state-change">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Stay Privilege</span>
                <h3 className="font-headline font-bold text-headline-sm text-on-surface">Extended Family &amp; Suite Stay</h3>
                <p className="font-body font-semibold text-body-sm text-on-surface-muted">
                  Complimentary breakfast upgrade for children under 6, late check-out up to 2:00 PM subject to availability, and priority airport transfers.
                </p>
              </div>
              <a href="#enquiry" className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-primary hover:underline">
                <span>Reserve Direct</span>
                <FiArrowRight className="text-title-md" aria-hidden="true" />
              </a>
            </article>

            <article className="rounded-lg bg-surface-card border border-outline-subtle p-gutter-xl flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors duration-state-change">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label font-bold text-label-sm uppercase tracking-widest text-primary">Wedding Package</span>
                <h3 className="font-headline font-bold text-headline-sm text-on-surface">Lawn + Banquet + Room Block</h3>
                <p className="font-body font-semibold text-body-sm text-on-surface-muted">
                  Bundle The Celestial Lawn, Grand Banquet Hall, and 15+ guest rooms with a dedicated bridal suite and bespoke Awadhi tasting session.
                </p>
              </div>
              <a href="#enquiry" className="inline-flex items-center gap-gutter-xs font-label font-bold text-label-lg text-primary hover:underline">
                <span>Request Wedding Quote</span>
                <FiArrowRight className="text-title-md" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </MotionSection>
  );
}

export function LocationSection() {
  return (
    <MotionSection id="location" className="bg-surface py-section-sm lg:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg gsap-stagger-group">
            <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
              Location · Ashiyana, Lucknow
            </span>
            <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Serene residential calm, minutes from every Lucknow landmark
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted text-pretty">
              Situated at CC-4, Sector-M in Ashiyana (in front of Ansal Orchid Green, near Vishwanath Academy), Hotel Celestial Casa offers effortless access for out-of-town wedding guests and business travellers alike.
            </p>

            <div className="grid grid-cols-2 gap-gutter-md border-t border-outline-subtle pt-gutter-lg">
              <div>
                <p className="font-headline text-title-lg text-primary tabular-nums">15 min</p>
                <p className="font-body text-body-sm text-on-surface-muted">CCS International Airport</p>
              </div>
              <div>
                <p className="font-headline text-title-lg text-primary tabular-nums">18 min</p>
                <p className="font-body text-body-sm text-on-surface-muted">Charbagh Railway Station</p>
              </div>
              <div>
                <p className="font-headline text-title-lg text-primary tabular-nums">18 min</p>
                <p className="font-body text-body-sm text-on-surface-muted">Ekana Stadium &amp; Palassio</p>
              </div>
              <div>
                <p className="font-headline text-title-lg text-primary tabular-nums">22 min</p>
                <p className="font-body text-body-sm text-on-surface-muted">Hazratganj Heritage Hub</p>
              </div>
            </div>
          </div>

          
          <div className="lg:col-span-7 gsap-stagger-group">
            <div className="rounded-lg bg-surface-card border border-outline-subtle p-gutter-lg md:p-gutter-xl">
              <div className="relative rounded-md bg-surface overflow-hidden border border-outline-subtle p-gutter-xl min-h-[320px] flex flex-col justify-between">
                
                <svg className="w-full h-56" viewBox="0 0 600 240" fill="none" aria-label="Map diagram showing Hotel Celestial Casa in Ashiyana, Lucknow">
                  <path d="M20 180 Q180 140 320 120 T580 70" stroke="#CBC6BD" strokeWidth="6" strokeLinecap="round"></path>
                  <path d="M120 20 L160 220" stroke="#E8E2D9" strokeWidth="4" strokeLinecap="round"></path>
                  <path d="M320 30 L340 220" stroke="#E8E2D9" strokeWidth="4" strokeLinecap="round"></path>
                  <path d="M60 95 L520 145" stroke="#E8E2D9" strokeWidth="3" strokeLinecap="round"></path>
                  
                  <circle cx="95" cy="164" r="6" fill="#A8B5A0"></circle>
                  <text x="50" y="192" fill="#615E57" fontFamily="var(--font-poppins), sans-serif" fontSize="11" fontWeight="600">Airport (15m)</text>
                  
                  <circle cx="320" cy="120" r="18" fill="#294A3B" fillOpacity="0.14"></circle>
                  <circle cx="320" cy="120" r="8" fill="#294A3B"></circle>
                  <circle cx="320" cy="120" r="3" fill="#C7A56D"></circle>
                  <text x="255" y="90" fill="#1D1B16" fontFamily="var(--font-poppins), sans-serif" fontSize="13" fontWeight="700">Hotel Celestial Casa</text>
                  
                  <circle cx="515" cy="84" r="6" fill="#A8B5A0"></circle>
                  <text x="450" y="65" fill="#615E57" fontFamily="var(--font-poppins), sans-serif" fontSize="11" fontWeight="600">Hazratganj (22m)</text>
                </svg>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-subtle">
                  <div>
                    <p className="font-title text-title-md text-on-surface">CC-4, Sector-M, Ashiyana</p>
                    <p className="font-body text-body-sm text-on-surface-muted">Near Vishwanath Academy, Lucknow 226012</p>
                  </div>
                  <a href="#enquiry" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline">
                    <span>Get Directions</span>
                    <FiNavigation className="text-title-md" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function EnquirySection() {
  return (
    <MotionSection id="enquiry" className="bg-surface-sand py-section-sm lg:py-section border-t border-outline-subtle">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl">
          <div className="rounded-lg bg-surface-card border border-outline-subtle p-gutter-xl md:p-gutter-2xl shadow-[0_20px_50px_-12px_rgba(29,27,22,0.08)]">
            <div className="text-center max-w-xl mx-auto mb-gutter-xl flex flex-col gap-gutter-sm gsap-stagger-group">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase tracking-widest text-primary">
                Reservations &amp; Events Desk
              </span>
              <h2 data-design-text-token="headline-lg" className="gsap-split-heading font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                Begin your stay or celebration
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-on-surface-muted">
                Share your preferred dates and our Ashiyana hospitality desk will respond within two hours.
              </p>
            </div>

            <form id="enquiry-form" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="guest-name" className="font-label text-label-sm text-on-surface">Full Name</label>
                <input id="guest-name" type="text" required placeholder="Aarav Kapoor" className="rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary" />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="guest-phone" className="font-label text-label-sm text-on-surface">Phone or Email</label>
                <input id="guest-phone" type="text" required placeholder="+91 98390 00000" className="rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary" />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="enquiry-type" className="font-label text-label-sm text-on-surface">Enquiry Type</label>
                <select id="enquiry-type" className="rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary">
                  <option>Room Stay Reservation</option>
                  <option>Wedding / Reception</option>
                  <option>Haldi / Mehendi / Sangeet</option>
                  <option>Corporate Meeting / Offsite</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="enquiry-date" className="font-label text-label-sm text-on-surface">Preferred Date</label>
                <input id="enquiry-date" type="date" className="rounded-sm border border-outline bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-primary" />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-gutter-md pt-gutter-md">
                <p className="font-body text-body-sm text-on-surface-muted">
                  Direct Desk: <span className="font-semibold text-on-surface">+91 7054250911</span>
                </p>
                <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-2xl py-gutter-md font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change">
                  Send Enquiry
                </button>
              </div>
            </form>

            
            <div id="enquiry-success" hidden className="mt-gutter-lg rounded-md bg-tertiary-tint border border-tertiary p-gutter-md text-center">
              <p className="font-title text-title-md text-on-tertiary">Thank you. Our Ashiyana hospitality desk has received your request and will reach out shortly.</p>
            </div>
          </div>
        </div>
      </MotionSection>
  );
}

export function GalleryLightbox() {
  return (
    <div id="gallery-lightbox" hidden role="dialog" aria-modal="true" aria-label="Gallery Image Lightbox" className="fixed inset-0 z-[70] bg-primary-deep/95 flex flex-col justify-between p-gutter-md sm:p-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-3">
          <span className="inline-block w-6 h-px bg-secondary" aria-hidden="true" />
          <span id="lightbox-category" className="font-label text-label-sm uppercase tracking-[0.2em] text-secondary" />
        </div>
        <button id="lightbox-close" type="button" aria-label="Close lightbox" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-on-primary/30 text-on-primary hover:border-secondary hover:text-secondary transition-colors">
          <FiX className="text-title-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-between gap-gutter-md py-gutter-md min-h-0">
        <button id="lightbox-prev" type="button" aria-label="Previous photograph" className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-on-primary/30 text-on-primary hover:border-secondary hover:text-secondary transition-colors shrink-0">
          <FiArrowLeft className="text-title-lg" aria-hidden="true" />
        </button>
        <div className="flex-1 flex items-center justify-center min-h-0">
          <Image id="lightbox-img" src="/images/stitch/stitch-02.webp" alt="" width={1200} height={800} sizes="calc(100vw - 32px)" className="max-h-[74vh] max-w-full w-auto h-auto object-contain rounded-md shadow-2xl" unoptimized />
        </div>
        <button id="lightbox-next" type="button" aria-label="Next photograph" className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-on-primary/30 text-on-primary hover:border-secondary hover:text-secondary transition-colors shrink-0">
          <FiArrowRight className="text-title-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left border-t border-on-primary/15 pt-gutter-md">
        <p id="lightbox-caption" className="font-body text-body-md text-on-primary/90" />
        <span id="lightbox-counter" className="font-label text-label-sm text-secondary shrink-0" />
      </div>
    </div>
  );
}
