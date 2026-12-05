/**
 * Workshop registration in the browser: details, then payment (PayPal, or a
 * test button while the booking backend runs in demo mode), then the
 * confirmation with the booking code.
 *
 * The amount shown here is informative only; the backend takes the price from
 * its own date when it creates the payment.
 */
import { useEffect, useRef, useState } from "preact/hooks";
import type { RegistrationTexts } from "./workshop";

export interface RegistrationFormProps {
  locale: "de" | "en";
  /** Id of the date in the booking backend. */
  eventId: string;
  priceCents: number;
  /** Most seats one registration may take (already capped by the seats left). */
  maxSeats: number;
  holdMinutes: number;
  demoPayments: boolean;
  paypalClientId: string;
  privacyHref: string;
  closedText: string;
  texts: RegistrationTexts;
}

interface Confirmation {
  code: string;
  name: string;
  email: string;
  seats: number;
  amountCents: number;
}

interface PayPalButtons {
  render(target: HTMLElement): Promise<void>;
}

interface PayPalSdk {
  Buttons(options: {
    style?: Record<string, string>;
    createOrder: () => string;
    onApprove: () => Promise<void>;
    onCancel: () => void;
    onError: () => void;
  }): PayPalButtons;
}

declare global {
  interface Window {
    paypal?: PayPalSdk;
  }
}

const API = "/api/workshops";

interface ApiResult {
  ok: boolean;
  status: number;
  data: Record<string, unknown>;
}

async function post(path: string, body?: unknown): Promise<ApiResult> {
  try {
    const res = await fetch(`${API}/${path}`, {
      method: "POST",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: {} };
  }
}

let paypalSdk: Promise<PayPalSdk> | null = null;

/** Loaded only when the payment step opens, so no request goes to PayPal before. */
function loadPayPal(clientId: string, locale: "de" | "en"): Promise<PayPalSdk> {
  paypalSdk ??= new Promise<PayPalSdk>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=EUR&intent=capture&locale=${locale === "en" ? "en_GB" : "de_DE"}`;
    script.onload = () => (window.paypal ? resolve(window.paypal) : reject(new Error("paypal")));
    script.onerror = () => reject(new Error("paypal"));
    document.head.append(script);
  });
  paypalSdk.catch(() => {
    paypalSdk = null;
  });
  return paypalSdk;
}

const fieldClass =
  "mt-1 block w-full rounded border border-black/25 bg-white px-3 py-2 text-black focus:border-black focus:outline-none";
const buttonClass =
  "w-full rounded bg-[#F5B619] px-5 py-3 font-bold text-black transition-colors hover:bg-[#dda310] disabled:cursor-not-allowed disabled:opacity-50";

export default function RegistrationForm(props: RegistrationFormProps) {
  const { locale, texts, priceCents } = props;
  const [step, setStep] = useState<"details" | "payment" | "done">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [seats, setSeats] = useState(1);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const paypalTarget = useRef<HTMLDivElement>(null);

  const money = (cents: number) =>
    cents
      ? new Intl.NumberFormat(locale === "en" ? "en-GB" : "de-DE", {
          style: "currency",
          currency: "EUR",
        }).format(cents / 100)
      : texts.free;
  const total = priceCents * seats;
  const [consentBefore = "", consentAfter = ""] = texts.consent.split("{link}");

  /** The backend answers in German; other languages get a text of their own per case. */
  function errorText(result: ApiResult, during: "details" | "payment"): string {
    const fromBackend = typeof result.data.error === "string" ? result.data.error : "";
    const reachedBackend = result.status !== 0 && result.status !== 413 && result.status !== 503;
    if (locale === "de" && fromBackend && reachedBackend) return fromBackend;
    if (during === "details") {
      if (result.status === 409) return texts.errorSeats;
      if (result.status === 404) return props.closedText;
      return texts.errorGeneric;
    }
    if (result.status === 409 || result.status === 404) return texts.errorExpired;
    return texts.errorPayment;
  }

  function showConfirmation(data: Record<string, unknown>) {
    setConfirmation(data.booking as Confirmation);
    setError("");
    setStep("done");
  }

  async function submitDetails(event: Event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const result = await post("bookings", {
      eventId: props.eventId,
      name,
      email,
      phone,
      seats,
      acceptTerms: consent,
    });
    setBusy(false);
    if (!result.ok) {
      setError(errorText(result, "details"));
      return;
    }
    if (result.data.confirmed) {
      showConfirmation(result.data); // free date: registered without payment
      return;
    }
    setBookingId(String(result.data.bookingId));
    setOrderId(typeof result.data.orderId === "string" ? result.data.orderId : "");
    setStep("payment");
  }

  async function finishPayment(action: "capture" | "demo-pay") {
    setError("");
    setBusy(true);
    const result = await post(`bookings/${bookingId}/${action}`);
    setBusy(false);
    if (result.ok) showConfirmation(result.data);
    else setError(errorText(result, "payment"));
  }

  /** Back to the details: release the reserved seats right away. */
  function backToDetails() {
    void post(`bookings/${bookingId}/cancel`);
    setBookingId("");
    setOrderId("");
    setError("");
    setStep("details");
  }

  // The PayPal buttons belong to one order: render them once per order, not on every state change.
  useEffect(() => {
    if (step !== "payment" || props.demoPayments || !orderId) return;
    let stale = false;
    loadPayPal(props.paypalClientId, locale)
      .then((paypal) => {
        const target = paypalTarget.current;
        if (stale || !target) return;
        target.replaceChildren();
        return paypal
          .Buttons({
            style: { layout: "vertical", shape: "rect", label: "pay" },
            createOrder: () => orderId,
            onApprove: () => finishPayment("capture"),
            onCancel: () => setError(texts.paymentCancelled),
            onError: () => setError(texts.errorPayment),
          })
          .render(target);
      })
      .catch(() => {
        if (!stale) setError(texts.errorPaypalLoad);
      });
    return () => {
      stale = true;
    };
  }, [step, orderId]);

  const errorBox = error && (
    <p
      class="rounded border border-red-700/40 bg-red-50 px-4 py-3 text-base text-red-800"
      role="alert"
    >
      {error}
    </p>
  );

  if (step === "done" && confirmation) {
    return (
      <div class="space-y-6">
        <h2 class="text-2xl font-bold">{texts.stepDone}</h2>
        <p>{texts.doneLead}</p>
        <p class="rounded border border-black/15 bg-black/[0.03] px-4 py-3">
          <span class="block text-sm text-black/60">{texts.bookingCode}</span>
          <strong class="text-2xl tracking-wide">{confirmation.code}</strong>
        </p>
        <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-base">
          <dt class="text-black/60">{texts.name}</dt>
          <dd>{confirmation.name}</dd>
          <dt class="text-black/60">{texts.email}</dt>
          <dd class="break-all">{confirmation.email}</dd>
          <dt class="text-black/60">{texts.seats}</dt>
          <dd>{confirmation.seats}</dd>
          <dt class="text-black/60">{texts.paid}</dt>
          <dd>{money(confirmation.amountCents)}</dd>
        </dl>
        <p class="text-base text-black/70">{texts.doneNote}</p>
      </div>
    );
  }

  const demoBanner = props.demoPayments && priceCents > 0 && (
    <p class="rounded border border-[#F5B619] bg-[#F5B619]/10 px-4 py-3 text-base">
      {texts.demoBanner}
    </p>
  );

  if (step === "payment") {
    return (
      <div class="space-y-6">
        <h2 class="text-2xl font-bold">{texts.stepPayment}</h2>
        {demoBanner}
        <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-base">
          <dt class="text-black/60">{texts.name}</dt>
          <dd>{name.trim()}</dd>
          <dt class="text-black/60">{texts.email}</dt>
          <dd class="break-all">{email.trim()}</dd>
          <dt class="text-black/60">{texts.seats}</dt>
          <dd>{seats}</dd>
          <dt class="text-black/60">{texts.total}</dt>
          <dd class="font-bold">{money(total)}</dd>
        </dl>
        <p class="text-base text-black/70">
          {texts.holdNotice.replace("{minutes}", String(props.holdMinutes))}
        </p>
        {props.demoPayments ? (
          <button
            type="button"
            class={buttonClass}
            disabled={busy}
            onClick={() => finishPayment("demo-pay")}
          >
            {texts.demoPay}
          </button>
        ) : (
          <div ref={paypalTarget} class="min-h-12" />
        )}
        {errorBox}
        <button
          type="button"
          class="font-bold text-black/70 hover:text-black"
          disabled={busy}
          onClick={backToDetails}
        >
          {texts.back}
        </button>
      </div>
    );
  }

  return (
    <form class="space-y-5" onSubmit={submitDetails}>
      <h2 class="text-2xl font-bold">{texts.stepDetails}</h2>
      {demoBanner}
      <label class="block text-base font-bold">
        {texts.name}
        <input
          class={fieldClass}
          type="text"
          name="name"
          autocomplete="name"
          required
          minLength={2}
          maxLength={100}
          value={name}
          onInput={(e) => setName(e.currentTarget.value)}
        />
      </label>
      <label class="block text-base font-bold">
        {texts.email}
        <input
          class={fieldClass}
          type="email"
          name="email"
          autocomplete="email"
          required
          maxLength={160}
          value={email}
          onInput={(e) => setEmail(e.currentTarget.value)}
        />
        <span class="mt-1 block text-sm font-normal text-black/60">{texts.emailHint}</span>
      </label>
      <div class="grid gap-5 sm:grid-cols-[1fr_8rem]">
        <label class="block text-base font-bold">
          {texts.phone} <span class="font-normal text-black/60">{texts.optional}</span>
          <input
            class={fieldClass}
            type="tel"
            name="phone"
            autocomplete="tel"
            maxLength={40}
            value={phone}
            onInput={(e) => setPhone(e.currentTarget.value)}
          />
        </label>
        <label class="block text-base font-bold">
          {texts.seats}
          <select
            class={fieldClass}
            name="seats"
            value={seats}
            onChange={(e) => setSeats(Number(e.currentTarget.value))}
          >
            {Array.from({ length: props.maxSeats }, (_, i) => (
              <option value={i + 1}>{i + 1}</option>
            ))}
          </select>
        </label>
      </div>
      <label class="flex items-start gap-3 text-base">
        <input
          class="mt-1.5 size-4 shrink-0 accent-black"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.currentTarget.checked)}
        />
        <span>
          {consentBefore}
          <a
            class="font-bold text-black underline hover:no-underline"
            href={props.privacyHref}
            target="_blank"
            rel="noopener"
          >
            {texts.consentLink}
          </a>
          {consentAfter}
        </span>
      </label>
      <p class="flex items-baseline justify-between border-t border-black/15 pt-4">
        <span>{texts.total}</span>
        <strong class="text-2xl">{money(total)}</strong>
      </p>
      {errorBox}
      <button type="submit" class={buttonClass} disabled={busy}>
        {total ? texts.toPayment : texts.registerFree}
      </button>
    </form>
  );
}
