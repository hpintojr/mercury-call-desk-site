/**
 * Native booking (getmercurycrm.com) → Mercury CRM calendars.
 * Each bookable calendar the site offers. IDs come from the CRM admin sub-account.
 */
export type CalendarKey = "demo" | "partner";

export type BookingCalendar = {
  key: CalendarKey;
  /** Shown in the widget and emails */
  name: string;
  /** Eyebrow in emails: "MERCURY CRM · DEMO CALL" */
  eyebrow: string;
  calendarId: string;
  appointmentTypeId: string;
  durationMin: number;
  /** Calendar's own time zone (availability dates are asked in this zone) */
  timezone: string;
  /** Where to send people to book again */
  bookUrl: string;
  /** One-line "what happens on the call" for emails */
  summary: string;
  /** Reminder emails before the start, in minutes */
  reminders: number[];
  /** Tags the contact gets */
  tags: string[];
  /** Days ahead the widget shows (CRM maxAdvance is 60) */
  maxDays: number;
};

export const calendars: Record<CalendarKey, BookingCalendar> = {
  demo: {
    key: "demo",
    name: "Mercury CRM demo",
    eyebrow: "DEMO CALL",
    calendarId: "n97fea0q5wdthxn0ckq6eh1rax8djtr5",
    appointmentTypeId: "kn7frdjcvp02mwgk2t1tkycq2n8ds24z",
    durationMin: 30,
    timezone: "America/Los_Angeles",
    bookUrl: "https://getmercurycrm.com/demo",
    summary: "We'll show you live how Mercury CRM, the dialer and the AI front desk answer, qualify and book calls for your business.",
    reminders: [24 * 60, 2 * 60, 60, 20],
    tags: ["demo-booked", "MC website booking"],
    maxDays: 60,
  },
  partner: {
    key: "partner",
    name: "Agency Partner Call",
    eyebrow: "AGENCY PARTNER CALL",
    calendarId: "n971ghdnahkwztrf4cfxbhzsn58g6rmv",
    appointmentTypeId: "kn73gp63yf5y987yd7qfyk6s098g6kxe",
    durationMin: 30,
    timezone: "America/Los_Angeles",
    bookUrl: "https://getmercurycrm.com/partner",
    summary: "We'll walk through white-labeling Mercury CRM, the AI receptionist and the dialer under your own brand, plus pricing and rebilling.",
    reminders: [24 * 60, 60],
    tags: ["partner-call-booked", "MC website booking"],
    maxDays: 60,
  },
};

export function getCalendar(key: unknown): BookingCalendar | null {
  return typeof key === "string" && key in calendars ? calendars[key as CalendarKey] : null;
}

export function calendarById(calendarId: string): BookingCalendar | null {
  return Object.values(calendars).find((c) => c.calendarId === calendarId) ?? null;
}
