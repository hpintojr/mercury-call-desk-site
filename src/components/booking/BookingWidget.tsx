"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { links } from "@/config/site";
import { track } from "@/lib/track";
import SlotPicker, { detectTz, fmtLong, fmtTime, type Slot } from "./SlotPicker";

const field =
  "mt-1 w-full rounded-lg border border-mcd-line bg-white px-3.5 py-2.5 text-[15px] text-mcd-ink placeholder:text-mcd-muted/60 focus:border-mcd-blue focus:outline-none focus:ring-2 focus:ring-mcd-sky/40";

const META = {
  demo: { title: "Mercury CRM demo", blurb: "30-minute live demo on Google Meet" },
  partner: { title: "Agency Partner Call", blurb: "30-minute partner call on Google Meet" },
} as const;

const DEMO_QUESTIONS: { label: string; options: string[] }[] = [
  { label: "What's the goal?", options: ["Stop missing calls", "After-hours coverage", "Book more appointments", "Free up staff", "Not sure"] },
  { label: "How soon are you looking to get started?", options: ["ASAP", "This month", "Just researching"] },
];

const PARTNER_QUESTIONS: { label: string; options: string[] }[] = [
  { label: "How many clients do you serve today?", options: ["Just starting", "1-10", "11-50", "50+"] },
  { label: "What do you use today?", options: ["HighLevel", "Another CRM", "Nothing yet"] },
];

type Step = "pick" | "details" | "done";

/**
 * Native booking widget: open times come from the Mercury CRM calendar through /api/booking,
 * the booking is created in the CRM, and the branded confirmation email is sent from there.
 */
export default function BookingWidget({ cal = "demo", placement }: { cal?: "demo" | "partner"; placement: string }) {
  const [tz, setTz] = useState("America/Los_Angeles");
  const [slot, setSlot] = useState<Slot | null>(null);
  const [step, setStep] = useState<Step>("pick");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerKey, setPickerKey] = useState(0);
  const meta = META[cal];
  const questions = cal === "partner" ? PARTNER_QUESTIONS : DEMO_QUESTIONS;

  useEffect(() => setTz(detectTz()), []);

  // Keep the widget in view when the step changes (the form is taller than the picker)
  const boxRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    const el = boxRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  function choose(s: Slot) {
    setSlot(s);
    setError(null);
    setStep("details");
    track("book_slot_selected", { placement });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const f = new FormData(e.currentTarget);
    const answers: Record<string, string> = {};
    questions.forEach((q, i) => {
      const v = f.get(`q${i}`);
      if (typeof v === "string" && v) answers[q.label] = v;
    });
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          cal,
          placement,
          start: slot.start,
          tz,
          firstName: f.get("firstName"),
          lastName: f.get("lastName"),
          email: f.get("email"),
          phone: f.get("phone"),
          company: f.get("company"),
          site: f.get("site"),
          message: f.get("message"),
          website_hp: f.get("website_hp"),
          answers,
        }),
      });
      const d = await res.json();
      if (!d.ok) {
        setError(d.error ?? "Something went wrong. Please try again.");
        if (res.status === 409) {
          setSlot(null);
          setStep("pick");
          setPickerKey((k) => k + 1);
        }
        return;
      }
      setStep("done");
      track("book_complete", { placement, calendar: cal });
      try {
        window.fbq?.("track", "Schedule", { content_name: cal });
        window.gtag?.("event", "book_appointment", { placement, calendar: cal });
      } catch {}
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div ref={boxRef} className="scroll-mt-24 overflow-hidden rounded-xl2 border border-mcd-line bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-mcd-line bg-mcd-navy px-5 py-4 text-white sm:px-6">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
          <Icon name="calendar" className="h-5 w-5 text-mcd-cyan" />
        </span>
        <div>
          <p className="text-sm font-bold">{meta.title}</p>
          <p className="flex items-center gap-1 text-xs text-white/70"><Icon name="clock" className="h-3.5 w-3.5" /> {meta.blurb}</p>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {step === "pick" && (
          <>
            {error && <p role="alert" className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{error}</p>}
            <SlotPicker key={pickerKey} cal={cal} tz={tz} onTzChange={setTz} selected={slot?.start ?? null} onSelect={choose} />
          </>
        )}

        {step === "details" && slot && (
          <form onSubmit={onSubmit}>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-mcd-surface px-4 py-3">
              <p className="text-sm font-semibold text-mcd-navy">
                {fmtLong(slot.start, tz)} · {fmtTime(slot.start, tz)} to {fmtTime(slot.end, tz)}
              </p>
              <button type="button" onClick={() => setStep("pick")} className="text-sm font-semibold text-mcd-blue hover:underline">Change time</button>
            </div>

            <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-mcd-navy">First name<span className="text-mcd-blue">*</span>
                <input name="firstName" required autoComplete="given-name" className={field} />
              </label>
              <label className="block text-sm font-semibold text-mcd-navy">Last name<span className="text-mcd-blue">*</span>
                <input name="lastName" required autoComplete="family-name" className={field} />
              </label>
              <label className="block text-sm font-semibold text-mcd-navy">Email<span className="text-mcd-blue">*</span>
                <input name="email" type="email" required autoComplete="email" inputMode="email" className={field} />
              </label>
              <label className="block text-sm font-semibold text-mcd-navy">Phone<span className="text-mcd-blue">*</span>
                <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
              </label>
              <label className="block text-sm font-semibold text-mcd-navy">{cal === "partner" ? "Agency name" : "Company"}
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <label className="block text-sm font-semibold text-mcd-navy">Website
                <input name="site" autoComplete="url" placeholder="example.com" className={field} />
              </label>
              {questions.map((q, i) => (
                <label key={q.label} className="block text-sm font-semibold text-mcd-navy">{q.label}
                  <select name={`q${i}`} defaultValue="" className={field}>
                    <option value="">Choose one</option>
                    {q.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
              ))}
              <label className="block text-sm font-semibold text-mcd-navy sm:col-span-2">Anything we should know?
                <textarea name="message" rows={3} className={field} />
              </label>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-mcd-muted">
              By booking you agree to our <Link href={links.legal.terms} className="underline">Terms</Link> and <Link href={links.legal.privacy} className="underline">Privacy Policy</Link>. We&apos;ll email your confirmation and reminders.
            </p>
            {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={sending}
              className="tap mt-5 w-full rounded-full bg-gradient-to-r from-mcd-blue via-mcd-sky to-mcd-cyan px-7 py-3.5 text-base font-semibold text-mcd-navy shadow-lg shadow-mcd-sky/30 transition hover:brightness-110 disabled:opacity-60">
              {sending ? "Booking…" : "Confirm booking"}
            </button>
          </form>
        )}

        {step === "done" && slot && (
          <div className="py-6 text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-mcd-blue to-mcd-cyan text-white">
              <Icon name="check" className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-mcd-navy">You&apos;re booked!</h3>
            <p className="mt-2 text-mcd-ink">{fmtLong(slot.start, tz)} at {fmtTime(slot.start, tz)}</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-mcd-muted">
              Your confirmation is on its way from Mercury CRM, with links to add it to your calendar, reschedule or cancel.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
