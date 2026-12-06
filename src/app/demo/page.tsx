import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";
import BookEmbed from "@/components/landing/BookEmbed";
import { site, aiLine } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Demo - Mercury CRM",
  description:
    "Book a 30-minute live demo of Mercury CRM. See the AI front desk answer live, watch the dialer and CRM in action, and get pricing for your business.",
  alternates: { canonical: "https://getmercurycrm.com/demo" },
};

const whatYouWillSee = [
  "See the AI front desk answer a live call and book the job",
  "Watch the dialer, phone system and CRM work in one place",
  "Get pricing for your business and answers to your questions",
];

export default function DemoPage() {
  return (
    <>
      <PageHero
        crumb="Book a Demo"
        title="Book your Mercury CRM demo"
        body="In 30 minutes we'll show you live exactly how Mercury CRM, the dialer, and the AI front desk answer, qualify, and book calls for your business."
      />

      <section id="book" className="scroll-mt-24 py-14 sm:py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Live demo"
              title="Pick a time that works for you"
              body="Choose a 30-minute slot below. You'll get a calendar invite with a Google Meet link, and a confirmation email from Mercury CRM."
            />
            <ul className="mt-8 space-y-3 text-sm text-mcd-ink">
              {whatYouWillSee.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mcd-blue" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-mcd-muted">
              Prefer to talk now? Call the AI demo line at{" "}
              <a href={aiLine.href} className="font-semibold text-mcd-blue hover:underline">
                {aiLine.display}
              </a>{" "}
              or reach the team at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-mcd-blue hover:underline">
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <BookEmbed slug="demo" />
          </div>
        </div>
      </section>
    </>
  );
}
