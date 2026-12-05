/**
 * Server-side access to the booking backend that takes the workshop
 * registrations and the PayPal payments (the EPIK CASTING service; dates and
 * registrations are managed in its backoffice).
 *
 * BOOKING_API_URL is read at runtime. Without it, or while the backend does
 * not answer, the site keeps working and the registration page says that
 * registration is unavailable.
 */

const TIMEOUT_MS = 8000;
const CACHE_MS = 30_000;

/** A bookable date as the backend reports it. */
interface BookingEvent {
  id: string;
  date: string;
  priceCents: number;
  seatsLeft: number;
}

interface BookingConfig {
  /** True while PayPal is not set up in the backend: payments are simulated. */
  demoPayments: boolean;
  paypalClientId: string;
  holdMinutes: number;
  maxSeatsPerBooking: number;
}

interface BookingState {
  events: BookingEvent[];
  config: BookingConfig;
}

function apiBase(): string {
  return (process.env.BOOKING_API_URL ?? "").trim().replace(/\/+$/, "");
}

/** Sends a request to the backend. Throws when it is not configured or does not answer in time. */
export function bookingFetch(
  path: string,
  init: RequestInit = {},
  timeoutMs = TIMEOUT_MS,
): Promise<Response> {
  const base = apiBase();
  if (!base) return Promise.reject(new Error("BOOKING_API_URL is not set"));
  return fetch(`${base}${path}`, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}

async function getJson(path: string, timeoutMs: number): Promise<unknown> {
  const res = await bookingFetch(path, {}, timeoutMs);
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json();
}

let cache: { at: number; state: BookingState } | null = null;

/** Seats change with every booking: forget the cached state. */
export function forgetBookingState(): void {
  cache = null;
}

/**
 * Upcoming dates and the payment settings, or null while the backend is unavailable.
 * The answer is reused for a short time, so seat counts can be a few seconds old;
 * the backend checks them again when a registration is sent.
 */
export async function loadBookingState(timeoutMs = TIMEOUT_MS): Promise<BookingState | null> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.state;
  try {
    const [events, config] = await Promise.all([
      getJson("/api/events", timeoutMs),
      getJson("/api/config", timeoutMs),
    ]);
    const state = { events: events as BookingEvent[], config: config as BookingConfig };
    cache = { at: Date.now(), state };
    return state;
  } catch (error) {
    console.error("Booking backend unavailable:", error instanceof Error ? error.message : error);
    return null;
  }
}

/** The backend's date for a workshop day (YYYY-MM-DD), if it is still bookable there. */
export function findBookingEvent(state: BookingState, date: string): BookingEvent | undefined {
  return state.events.find((event) => event.date === date);
}
