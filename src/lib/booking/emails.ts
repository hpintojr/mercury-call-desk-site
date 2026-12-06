/**
 * Branded booking emails, in the approved Mercury CRM template (navy header with the white PNG
 * logo, "MERCURY CRM · X" eyebrow, #0EA5E9 buttons, navy footer). Same layout as the contact-form
 * thank-you email in the CRM.
 */
import type { BookingCalendar } from "./config";
import { formatShortDate, formatWhen, googleCalendarUrl, icsUrl, manageUrl } from "./links";

export type EmailKind = "confirmed" | "rescheduled" | "cancelled" | "reminder";

export type EmailInput = {
  kind: EmailKind;
  cal: BookingCalendar;
  appointmentId: string;
  firstName: string;
  start: string | number;
  end: string | number;
  tz: string;
  /** For reminders: minutes before the start */
  minutesBefore?: number;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function lead(m: number) {
  if (m >= 24 * 60) return m === 24 * 60 ? "tomorrow" : `in ${Math.round(m / 1440)} days`;
  if (m >= 60) return m === 60 ? "in 1 hour" : `in ${Math.round(m / 60)} hours`;
  return `in ${m} minutes`;
}

function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 12px 12px 0;display:inline-table;"><tr><td style="border-radius:8px;background-color:#0EA5E9;"><a href="${href}" style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:8px;">${label}</a></td></tr></table>`;
}

function detailsBox(when: string, cal: BookingCalendar) {
  const row = (k: string, v: string, last = false) =>
    `<p style="margin:0 0 ${last ? 0 : 8}px;color:#0B1628;font-size:14px;line-height:22px;"><strong>${k}:</strong> ${v}</p>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;border-radius:8px;margin:0 0 20px;"><tr><td style="padding:20px 24px;">${row("Date &amp; Time", esc(when))}${row("Where", "Google Meet &mdash; the join link is in your calendar invite")}${row("Duration", `${cal.durationMin} minutes`, true)}</td></tr></table>`;
}

function shell(eyebrow: string, h1: string, inner: string, footerWhy: string) {
  return `<div style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 0;"><tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;"><tr><td style="background-color:#0B1628;padding:28px 32px;text-align:left;"><a href="https://getmercurycrm.com" style="text-decoration:none;"><img src="https://getmercurycrm.com/brand/mercury-crm-logo-white.png" alt="Mercury CRM" width="200" style="display:block;border:0;width:200px;height:auto;" /></a></td></tr><tr><td style="padding:36px 40px;"><p style="margin:0 0 8px;color:#64748b;font-size:11px;font-weight:bold;letter-spacing:1.6px;">MERCURY CRM &middot; ${eyebrow}</p><h1 style="margin:0 0 16px;color:#0B1628;font-size:22px;line-height:28px;">${h1}</h1>${inner}<p style="margin:8px 0 0;color:#334155;font-size:15px;line-height:24px;">The Mercury CRM Team</p></td></tr><tr><td style="background-color:#0B1628;padding:24px 40px;"><p style="margin:0 0 6px;color:#9fb0c3;font-size:12px;line-height:18px;">Mercury CRM &middot; 231 E Alessandro Blvd A-208, Riverside, CA 92508</p><p style="margin:0 0 6px;color:#9fb0c3;font-size:12px;line-height:18px;">hello@getmercurycrm.com &middot; getmercurycrm.com</p><p style="margin:0;color:#64768c;font-size:11px;line-height:16px;">${footerWhy}</p></td></tr></table></td></tr></table></div>`;
}

const p = (html: string) => `<p style="margin:0 0 16px;color:#334155;font-size:15px;line-height:24px;">${html}</p>`;
const link = (href: string, label: string) => `<a href="${href}" style="color:#0EA5E9;">${label}</a>`;

export function buildEmail(i: EmailInput): { subject: string; html: string; text: string } {
  const name = esc(i.firstName || "there");
  const when = formatWhen(i.start, i.tz);
  const short = formatShortDate(i.start, i.tz);
  const callName = i.cal.name;
  const why = `You're receiving this email because you booked a ${esc(callName)} with Mercury CRM.`;
  const resched = manageUrl(i.appointmentId, "reschedule");
  const cancel = manageUrl(i.appointmentId, "cancel");
  const gcal = googleCalendarUrl({ title: callName, start: i.start, end: i.end, details: `${i.cal.summary}\n\nReschedule or cancel: ${manageUrl(i.appointmentId)}` });
  const addCal = p(`Add it to your calendar: ${link(gcal, "Google")} &middot; ${link(icsUrl(i.appointmentId), "Apple / Outlook (.ics)")}`);
  const changeLine = p(`Need a different time? ${link(resched, "Reschedule")} &middot; ${link(cancel, "Cancel")}`);

  switch (i.kind) {
    case "confirmed": {
      const subject = `Mercury CRM | Your ${callName} is confirmed: ${short}`;
      const html = shell(i.cal.eyebrow, `You're confirmed, ${name}!`,
        p(`Your ${esc(callName)} is booked. ${esc(i.cal.summary)}`) + detailsBox(when, i.cal) + addCal + changeLine, why);
      const text = `You're confirmed, ${i.firstName}!\n\nYour ${callName} is booked.\n\nDate & Time: ${when}\nWhere: Google Meet (join link in your calendar invite)\nDuration: ${i.cal.durationMin} minutes\n\nReschedule: ${resched}\nCancel: ${cancel}\n\nThe Mercury CRM Team`;
      return { subject, html, text };
    }
    case "rescheduled": {
      const subject = `Mercury CRM | ${callName} rescheduled: ${short}`;
      const html = shell(i.cal.eyebrow, `You're all set, ${name}`,
        p(`Your ${esc(callName)} has been moved. Here is your new time.`) + detailsBox(when, i.cal) + addCal + changeLine, why);
      const text = `Your ${callName} has been rescheduled.\n\nNew time: ${when}\n\nReschedule: ${resched}\nCancel: ${cancel}\n\nThe Mercury CRM Team`;
      return { subject, html, text };
    }
    case "cancelled": {
      const subject = `Mercury CRM | ${callName} cancelled: ${short}`;
      const html = shell(i.cal.eyebrow, `Your call is cancelled, ${name}`,
        p(`Your ${esc(callName)} on ${esc(when)} has been cancelled.`) + p("If that was a mistake or you'd like a new time, you can book again in a few clicks.") + button(i.cal.bookUrl, "Book a new time"), why);
      const text = `Your ${callName} on ${when} has been cancelled.\n\nBook a new time: ${i.cal.bookUrl}\n\nThe Mercury CRM Team`;
      return { subject, html, text };
    }
    case "reminder": {
      const l = lead(i.minutesBefore ?? 60);
      const subject = l === "tomorrow" ? `Mercury CRM | Your ${callName} is tomorrow` : `Mercury CRM | Your ${callName} starts ${l}`;
      const html = shell(i.cal.eyebrow, `See you soon, ${name}`,
        p(`Quick reminder: your ${esc(callName)} is ${l === "tomorrow" ? "tomorrow" : `coming up ${l}`}.`) + detailsBox(when, i.cal) +
        p(`Can't make it? No problem. ${link(resched, "Reschedule here")} and pick a better time, or ${link(cancel, "cancel")}.`), why);
      const text = `Quick reminder: your ${callName} is ${l === "tomorrow" ? "tomorrow" : `coming up ${l}`}.\n\nDate & Time: ${when}\nWhere: Google Meet (join link in your calendar invite)\n\nReschedule: ${resched}\nCancel: ${cancel}\n\nThe Mercury CRM Team`;
      return { subject, html, text };
    }
  }
}
