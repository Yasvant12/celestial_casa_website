export type RoomCategory = "Suite" | "Premium" | "Terrace" | "Standard";

export type BookingSearch = {
  checkin: string;
  checkout: string;
  rooms: number;
  adults: number;
  children: number;
};

export type GuestDetails = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  mobile: string;
  additionalGuest: string;
  arrivalTime: string;
  specialRequests: string;
};

export type Room = {
  id: string;
  category: RoomCategory;
  name: string;
  shortName: string;
  description: string;
  image: string;
  gallery: string[];
  size: string;
  bed: string;
  maxOccupancy: number;
  view: string;
  baseNightlyRate: number;
  breakfast: boolean;
  familyReady: boolean;
  status: "Available" | "Limited";
  remaining?: number;
};

export type RatePlan = {
  id: "room-only" | "breakfast" | "half-board";
  name: string;
  description: string;
  nightlySurcharge: number;
  recommended?: boolean;
};

export type BookingState = {
  search: BookingSearch;
  roomId: string | null;
  ratePlanId: RatePlan["id"];
  guest: GuestDetails;
  paymentStatus: "not_started" | "pending" | "verified";
  paymentMethod: "card" | "upi" | "net-banking" | "qr" | null;
  bookingReference: string | null;
};

export const sampleRooms: Room[] = [
  {
    id: "celestial-suite",
    category: "Suite",
    name: "Celestial Heritage Suite",
    shortName: "Celestial Suite",
    description: "A spacious private retreat with warm teakwood finishes, a separate living salon, and tranquil courtyard views.",
    image: "/images/hotel/room-one.webp",
    gallery: ["/images/hotel/room-one.webp", "/images/hotel/room-two.webp", "/images/stitch/stitch-05.webp", "/images/hotel/dining-1.jpg"],
    size: "640 sq ft",
    bed: "1 King Bed",
    maxOccupancy: 4,
    view: "Landscaped Courtyard",
    baseNightlyRate: 9200,
    breakfast: true,
    familyReady: true,
    status: "Limited",
    remaining: 2,
  },
  {
    id: "premium-deluxe",
    category: "Premium",
    name: "Premium Deluxe Room",
    shortName: "Premium Deluxe",
    description: "Elevated comfort with refined furnishings, a restful king or twin bed configuration, and practical work space.",
    image: "/images/hotel/room-two.webp",
    gallery: ["/images/hotel/room-two.webp", "/images/stitch/stitch-05.webp", "/images/hotel/room-one.webp"],
    size: "460 sq ft",
    bed: "King or Twin",
    maxOccupancy: 3,
    view: "Garden or Poolside",
    baseNightlyRate: 6400,
    breakfast: true,
    familyReady: true,
    status: "Available",
  },
  {
    id: "garden-terrace",
    category: "Terrace",
    name: "Garden Terrace Room",
    shortName: "Garden Terrace",
    description: "A bright room opening onto a private sit-out, with relaxed seating and peaceful views of the hotel greenery.",
    image: "/images/stitch/stitch-05.webp",
    gallery: ["/images/stitch/stitch-05.webp", "/images/hotel/room-two.webp", "/images/hotel/room-one.webp"],
    size: "420 sq ft",
    bed: "1 King Bed",
    maxOccupancy: 3,
    view: "Private Terrace",
    baseNightlyRate: 5800,
    breakfast: true,
    familyReady: true,
    status: "Available",
  },
  {
    id: "standard-sanctuary",
    category: "Standard",
    name: "Standard Sanctuary",
    shortName: "Standard",
    description: "A calm, thoughtfully appointed room with plush bedding and everyday essentials for an easy Ashiyana stay.",
    image: "/images/hotel/room-one.webp",
    gallery: ["/images/hotel/room-one.webp", "/images/hotel/room-two.webp", "/images/stitch/stitch-05.webp"],
    size: "320 sq ft",
    bed: "1 Queen Bed",
    maxOccupancy: 2,
    view: "Courtyard",
    baseNightlyRate: 3800,
    breakfast: false,
    familyReady: false,
    status: "Available",
  },
];

export const sampleRatePlans: RatePlan[] = [
  {
    id: "room-only",
    name: "Room Only — Flexible Rate",
    description: "Accommodation and Wi-Fi. Meals are billed as ordered.",
    nightlySurcharge: 0,
  },
  {
    id: "breakfast",
    name: "Room + Breakfast",
    description: "Daily breakfast for up to two guests, subject to final hotel confirmation.",
    nightlySurcharge: 900,
    recommended: true,
  },
  {
    id: "half-board",
    name: "Half Board",
    description: "Daily breakfast and a curated dinner for up to two guests.",
    nightlySurcharge: 2400,
  },
];

export const defaultBookingSearch: BookingSearch = {
  checkin: "2026-12-30",
  checkout: "2027-01-01",
  rooms: 1,
  adults: 2,
  children: 0,
};

export const defaultGuest: GuestDetails = {
  firstName: "",
  lastName: "",
  email: "",
  countryCode: "+91",
  mobile: "",
  additionalGuest: "",
  arrivalTime: "1:00 PM – 3:00 PM",
  specialRequests: "",
};

export const defaultBookingState: BookingState = {
  search: defaultBookingSearch,
  roomId: "celestial-suite",
  ratePlanId: "breakfast",
  guest: defaultGuest,
  paymentStatus: "not_started",
  paymentMethod: null,
  bookingReference: null,
};

export function nightsBetween(checkin: string, checkout: string) {
  const start = new Date(`${checkin}T00:00:00`);
  const end = new Date(`${checkout}T00:00:00`);
  const nights = Math.round((end.getTime() - start.getTime()) / 86400000);
  return Number.isFinite(nights) && nights > 0 ? nights : 1;
}

export function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export function calculatePrice(state: BookingState) {
  const room = sampleRooms.find((item) => item.id === state.roomId) ?? sampleRooms[0];
  const plan = sampleRatePlans.find((item) => item.id === state.ratePlanId) ?? sampleRatePlans[1];
  const nights = nightsBetween(state.search.checkin, state.search.checkout);
  const roomSubtotal = room.baseNightlyRate * nights * state.search.rooms;
  const mealSubtotal = plan.nightlySurcharge * nights * state.search.rooms;
  const taxes = Math.round((roomSubtotal + mealSubtotal) * 0.12);
  return {
    room,
    plan,
    nights,
    roomSubtotal,
    mealSubtotal,
    taxes,
    total: roomSubtotal + mealSubtotal + taxes,
  };
}

export function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
