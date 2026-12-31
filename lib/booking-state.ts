import { BookingState, defaultBookingState } from "./booking";

export const BOOKING_STATE_KEY = "celestial-casa-booking";

export function loadBookingState(): BookingState {
  if (typeof window === "undefined") return defaultBookingState;
  try {
    const stored = window.sessionStorage.getItem(BOOKING_STATE_KEY);
    if (!stored) return defaultBookingState;
    return { ...defaultBookingState, ...JSON.parse(stored) };
  } catch {
    return defaultBookingState;
  }
}

export function saveBookingState(state: BookingState) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(BOOKING_STATE_KEY, JSON.stringify(state));
}

export function clearBookingPayment(state: BookingState): BookingState {
  return {
    ...state,
    paymentStatus: "not_started",
    paymentMethod: null,
  };
}
