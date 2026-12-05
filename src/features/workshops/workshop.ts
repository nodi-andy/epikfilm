/**
 * The current workshop: its dates and the texts of the Workshops page and the
 * registration form, in both languages.
 *
 * Registrations and payments are handled by the booking backend (see
 * ./booking.ts). A date here is matched to the backend's date by its day, so
 * every date listed below also has to exist in the backoffice.
 */
import type { Locale } from "@core/i18n";

/** Days of the workshop as YYYY-MM-DD, all at the same time (Europe/Berlin). */
export const workshopDates = ["2027-01-07", "2027-01-11", "2027-01-14", "2027-01-18"] as const;
const START_TIME = "17:00";
const END_TIME = "19:30";

export function isWorkshopDate(value: string | undefined): value is (typeof workshopDates)[number] {
  return (workshopDates as readonly string[]).includes(value ?? "");
}

/** "Donnerstag, 07.01.2027" / "Thursday, 7 January 2027" */
export function formatWorkshopDay(date: string, locale: Locale): string {
  const [year, month, day] = date.split("-").map(Number);
  // The date is a calendar day, not a moment: format it in UTC so that no time zone shifts it.
  const value = new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1));
  return locale === "en"
    ? value.toLocaleDateString("en-GB", {
        timeZone: "UTC",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : value.toLocaleDateString("de-DE", {
        timeZone: "UTC",
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
}

/** "17:00 – 19:30 Uhr" / "17:00 – 19:30 (CET)" */
export function formatWorkshopTime(locale: Locale): string {
  return `${START_TIME} – ${END_TIME} ${locale === "en" ? "(CET)" : "Uhr"}`;
}

export function formatPrice(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "en" ? "en-GB" : "de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

/** Texts of the registration form (passed to the browser component). */
export interface RegistrationTexts {
  stepDetails: string;
  stepPayment: string;
  stepDone: string;
  name: string;
  email: string;
  emailHint: string;
  phone: string;
  optional: string;
  seats: string;
  /** Sentence of the checkbox; "{link}" marks where the link to the privacy policy goes. */
  consent: string;
  consentLink: string;
  total: string;
  toPayment: string;
  registerFree: string;
  free: string;
  holdNotice: string;
  back: string;
  demoBanner: string;
  demoPay: string;
  doneLead: string;
  bookingCode: string;
  doneNote: string;
  paid: string;
  errorGeneric: string;
  errorSeats: string;
  errorExpired: string;
  errorPayment: string;
  errorPaypalLoad: string;
  paymentCancelled: string;
}

interface WorkshopTexts {
  pageTitle: string;
  heading: string;
  host: string;
  /** Text before the film titles, the two groups of titles and the word between them. */
  directorOf: string;
  films: string;
  filmsAnd: string;
  lastFilm: string;
  postersAlt: string;
  title: string;
  durationLabel: string;
  duration: string;
  topicsLabel: string;
  topics: string[];
  examplesLabel: string;
  examples: string;
  questionsLabel: string;
  questions: string;
  datesLabel: string;
  register: string;
  soldOut: string;
  upcoming: string;
  registrationTitle: string;
  backToWorkshops: string;
  online: string;
  fee: string;
  unavailable: string;
  closed: string;
  dateSoldOut: string;
  form: RegistrationTexts;
}

export const workshopTexts: Record<Locale, WorkshopTexts> = {
  de: {
    pageTitle: "Workshops",
    heading: "Workshops",
    host: "Online-Workshop mit Hüseyin Tabak",
    directorOf: "Regisseur von",
    films: "4 BLOCKS: ZERO, MAMA, BITTE LERN DEUTSCH",
    filmsAnd: "und",
    lastFilm: "OSKARS KLEID",
    postersAlt:
      "Buchcover „Mama, bitte lern Deutsch“ sowie die Plakate von „4 Blocks Zero“ und „Oskars Kleid“",
    title: "„Wie geht E-Casting?“",
    durationLabel: "Dauer:",
    duration: "150 Minuten",
    topicsLabel: "Themen:",
    topics: [
      "Wie gestalte ich ein überzeugendes „About Me“-Video?",
      "Wie bereite ich mich auf ein E-Casting vor?",
      "Wie lese, interpretiere und erarbeite ich eine Szene?",
      "Worauf kommt es bei der Aufnahme eines E-Castings an?",
      "Worauf achten Regisseur*innen bei der Besetzung?",
    ],
    examplesLabel: "Praxisbeispiele:",
    examples:
      "Anhand von erfolgreichen E-Castings für „4 BLOCKS: ZERO“, einem Tatort und einem Kinofilm werden die Aufnahmen gemeinsam analysiert, bewertet und mit den tatsächlich gedrehten Szenen verglichen. Dabei erhalten die Teilnehmer*innen einen authentischen Einblick in den Castingprozess und erfahren aus der Perspektive eines Regisseurs, worauf es bei der Besetzung einer Rolle ankommt.",
    questionsLabel: "Offene Fragerunde:",
    questions:
      "Im Anschluss beantwortet Hüseyin Tabak eine Stunde Fragen der Teilnehmer*innen rund um das Thema Casting, Schauspiel und die Zusammenarbeit mit Regisseur*innen.",
    datesLabel: "Termine",
    register: "Anmelden",
    soldOut: "Ausgebucht",
    upcoming: "In Vorbereitung: Workshop „Wie geht Live-Casting?“ im Februar 2027",
    registrationTitle: "Anmeldung",
    backToWorkshops: "← Zurück zu den Workshops",
    online: "Online-Veranstaltung",
    fee: "Teilnahmegebühr",
    unavailable:
      "Die Online-Anmeldung ist im Moment nicht erreichbar. Bitte versuche es später noch einmal oder schreibe uns:",
    closed: "Für diesen Termin ist keine Anmeldung mehr möglich.",
    dateSoldOut: "Dieser Termin ist leider ausgebucht.",
    form: {
      stepDetails: "Schritt 1 von 2: Deine Angaben",
      stepPayment: "Schritt 2 von 2: Bezahlen",
      stepDone: "Vielen Dank!",
      name: "Vor- und Nachname",
      email: "E-Mail",
      emailHint: "An diese Adresse senden wir den Zugangslink.",
      phone: "Telefon",
      optional: "(optional)",
      seats: "Plätze",
      consent: "Ich melde mich verbindlich zum Workshop an und habe die {link} gelesen.",
      consentLink: "Datenschutzerklärung",
      total: "Gesamtbetrag",
      toPayment: "Weiter zur Zahlung",
      registerFree: "Verbindlich anmelden",
      free: "Kostenlos",
      holdNotice: "Deine Plätze sind jetzt {minutes} Minuten für dich reserviert.",
      back: "← Zurück",
      demoBanner:
        "Demo-Modus: PayPal ist noch nicht eingerichtet. Es findet keine echte Zahlung statt.",
      demoPay: "Testzahlung auslösen (Demo)",
      doneLead: "Du bist angemeldet. Wir freuen uns auf dich!",
      bookingCode: "Dein Buchungscode",
      doneNote:
        "Den Zugangslink zum Online-Workshop senden wir dir rechtzeitig vor dem Termin per E-Mail. Bitte notiere dir den Buchungscode für Rückfragen.",
      paid: "Bezahlt",
      errorGeneric: "Es ist ein Fehler aufgetreten. Bitte versuche es erneut.",
      errorSeats: "Für diesen Termin sind nicht mehr genug Plätze frei.",
      errorExpired:
        "Die Reservierung ist nicht mehr gültig. Es wurde nichts abgebucht. Bitte melde dich erneut an.",
      errorPayment:
        "Die Zahlung konnte nicht abgeschlossen werden. Bitte versuche es erneut oder schreibe uns an office@epikfilm.com.",
      errorPaypalLoad:
        "PayPal konnte nicht geladen werden. Bitte prüfe deine Verbindung oder deinen Werbeblocker.",
      paymentCancelled:
        "Die Zahlung wurde abgebrochen. Du kannst es einfach noch einmal versuchen.",
    },
  },
  en: {
    pageTitle: "Workshops",
    heading: "Workshops",
    host: "Online workshop with Hüseyin Tabak",
    directorOf: "Director of",
    films: "4 BLOCKS: ZERO, MAMA, BITTE LERN DEUTSCH",
    filmsAnd: "and",
    lastFilm: "OSKARS KLEID",
    postersAlt:
      "Book cover of “Mama, bitte lern Deutsch” and the posters of “4 Blocks Zero” and “Oskars Kleid”",
    title: "“How does e-casting work?”",
    durationLabel: "Duration:",
    duration: "150 minutes",
    topicsLabel: "Topics:",
    topics: [
      "How do I create a convincing “About Me” video?",
      "How do I prepare for an e-casting?",
      "How do I read, interpret and work on a scene?",
      "What matters when recording an e-casting?",
      "What do directors look for when casting?",
    ],
    examplesLabel: "Practical examples:",
    examples:
      "Using successful e-castings for “4 BLOCKS: ZERO”, a Tatort episode and a feature film, the recordings are analysed and assessed together and compared with the scenes that were actually shot. Participants gain an authentic insight into the casting process and learn from a director's perspective what matters when casting a role.",
    questionsLabel: "Open Q&A:",
    questions:
      "Afterwards, Hüseyin Tabak spends an hour answering the participants' questions about casting, acting and working with directors.",
    datesLabel: "Dates",
    register: "Register",
    soldOut: "Fully booked",
    upcoming: "In preparation: workshop “How does live casting work?” in February 2027",
    registrationTitle: "Registration",
    backToWorkshops: "← Back to the workshops",
    online: "Online event",
    fee: "Participation fee",
    unavailable:
      "Online registration is currently unavailable. Please try again later or write to us:",
    closed: "Registration for this date is no longer possible.",
    dateSoldOut: "Unfortunately this date is fully booked.",
    form: {
      stepDetails: "Step 1 of 2: Your details",
      stepPayment: "Step 2 of 2: Payment",
      stepDone: "Thank you!",
      name: "First and last name",
      email: "E-mail",
      emailHint: "We will send the access link to this address.",
      phone: "Phone",
      optional: "(optional)",
      seats: "Seats",
      consent: "I am making a binding registration for the workshop and have read the {link}.",
      consentLink: "privacy policy",
      total: "Total",
      toPayment: "Continue to payment",
      registerFree: "Register now",
      free: "Free",
      holdNotice: "Your seats are now reserved for you for {minutes} minutes.",
      back: "← Back",
      demoBanner: "Demo mode: PayPal has not been set up yet. No real payment takes place.",
      demoPay: "Trigger test payment (demo)",
      doneLead: "You are registered. We look forward to seeing you!",
      bookingCode: "Your booking code",
      doneNote:
        "We will e-mail you the access link to the online workshop in good time before the date. Please note your booking code for any queries.",
      paid: "Paid",
      errorGeneric: "Something went wrong. Please try again.",
      errorSeats: "There are not enough seats left for this date.",
      errorExpired:
        "The reservation is no longer valid. Nothing has been charged. Please register again.",
      errorPayment:
        "The payment could not be completed. Please try again or write to office@epikfilm.com.",
      errorPaypalLoad:
        "PayPal could not be loaded. Please check your connection or your ad blocker.",
      paymentCancelled: "The payment was cancelled. You can simply try again.",
    },
  },
};
