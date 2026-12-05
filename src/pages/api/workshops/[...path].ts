/**
 * Workshop registration: passes the calls of the registration form on to the
 * booking backend, so the browser only ever talks to this site.
 *
 *   POST /api/workshops/bookings                 reserve seats, start the payment
 *   POST /api/workshops/bookings/{id}/capture    PayPal payment approved
 *   POST /api/workshops/bookings/{id}/demo-pay   test payment (backend in demo mode only)
 *   POST /api/workshops/bookings/{id}/cancel     release the reserved seats
 */
import type { APIRoute } from "astro";
import { bookingFetch, forgetBookingState } from "../../../features/workshops/booking";

export const prerender = false;

const ALLOWED_PATH = /^bookings(\/[a-f0-9]{32}\/(capture|demo-pay|cancel))?$/;
const MAX_BODY_BYTES = 4000;

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const POST: APIRoute = async (context) => {
  const path = context.params.path ?? "";
  if (!ALLOWED_PATH.test(path)) return json(404, { error: "Not found" });

  let body: string | undefined;
  if (path === "bookings") {
    body = await context.request.text();
    if (body.length > MAX_BODY_BYTES) return json(413, { error: "Request too large" });
  }

  try {
    const res = await bookingFetch(`/api/${path}`, {
      method: "POST",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body,
    });
    forgetBookingState();
    return new Response(await res.text(), {
      status: res.status,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Booking backend unavailable:", error instanceof Error ? error.message : error);
    return json(503, { error: "Booking backend unavailable" });
  }
};
