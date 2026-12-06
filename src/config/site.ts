/**
 * Single source of truth for brand info and external links.
 * TODO items are placeholders — fill before launch.
 */
export const site = {
  name: "Mercury CRM",
  shortName: "Mercury",
  tagline: "Never miss a call again!",
  description:
    "Mercury CRM: your customer database, full dialer and phone system, and Mercury AI assistants that answer, call, book, and follow up, 24/7.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://getmercurycrm.com",
  legalName: "Benny & Penny | A Tech Company d/b/a Mercury CRM",
  legalUpdated: "September 4, 2026",
  phone: "(949) 775-0451",
  phoneHref: "tel:+19497750451",
  email: "hello@mercurycalldesk.com",
  address: ["231 E Alessandro Blvd A-208", "Riverside, CA 92508, USA"],
  hours: "Monday - Friday: 8AM - 5PM PT",
  social: {
    facebook: "#", // TODO
    instagram: "#", // TODO
    x: "#", // TODO
    youtube: "#", // TODO
    linkedin: "#", // TODO
  },
};

/** Public AI demo line (answered by the MCD assistant). Used on landing pages and "Call the AI" CTAs. */
export const aiLine = {
  display: "(949) 775-0451",
  href: "tel:+19497750451",
  e164: "+19497750451",
};

export const links = {
  demo: "/demo", // On-site booking page (embeds the Sulus calendar); CTAs stay on getmercurycrm.com
  demoEmbed: "https://crm.sulus.ai/b/demo-call-calendar", // Sulus CRM "Demo Call Calendar" public booking page - embed src only, never linked directly
  partnerCall: "https://crm.sulus.ai/b/agency-partner-call", // Sulus CRM "Agency Partner Call" booking page (/partner)
  demoCall: "tel:+19497750451", // number that rings the Mercury demo assistant
  login: "https://login.getmercurycrm.com/", // customer dashboard login
  /** Affiliate program (footer). */
  affiliate: "/partner",
  affiliateAgreement: "/affiliate-agreement",
  /**
   * Sulus CRM "Account Setup" form — the front door of the purchase flow.
   * Collects minimal info, pre-selects package/billing via query params
   * (?package=Starter|Professional|Agencies&billing=Monthly|Annual),
   * then on submit redirects to /checkout (Next.js) → the matching Stripe
   * Payment Link below, with the buyer's email pre-filled.
   */
  accountSetup: "https://crm.sulus.ai/f/z171kgj1xdd9cxpsev4arn74k18dtwws",
  /** Stripe Payment Links (acct_1UBLNoPcxhBvixve). Monthly vs annual is chosen by the pricing toggle. */
  checkout: {
    starter: { monthly: "https://buy.stripe.com/3cI5kF1lG4K2gV0fKj9R600", annual: "https://buy.stripe.com/4gM28t8O83FY0W21Tt9R601" },
    growth: { monthly: "https://buy.stripe.com/cNifZjggA6SaawC1Tt9R602", annual: "https://buy.stripe.com/7sYfZj6G05O6awC1Tt9R603" },
    pro: { monthly: "https://buy.stripe.com/3cI3cxd4o90i0W20Pp9R604", annual: "https://buy.stripe.com/6oU00laWg0tMfQWapR605" },
  },
  /**
   * Mercury CRM native self-serve checkout (Sulus CRM Plans page, login.getmercurycrm.com).
   * One link per package and billing cycle. Buyer pays, then sets up their own CRM account.
   * Keys match TierId in src/content/pricing.ts. Enterprise stays quote-only (links.demo).
   */
  crmCheckout: {
    starter: {
      monthly: "https://login.getmercurycrm.com/checkout/gX7Ulr93ZCpbOJk58tVo?cycle=monthly",
      annual: "https://login.getmercurycrm.com/checkout/gX7Ulr93ZCpbOJk58tVo?cycle=annual",
    },
    professional: {
      monthly: "https://login.getmercurycrm.com/checkout/bVLPOBEASSkHM8l7DaAJ?cycle=monthly",
      annual: "https://login.getmercurycrm.com/checkout/bVLPOBEASSkHM8l7DaAJ?cycle=annual",
    },
    agencies: {
      monthly: "https://login.getmercurycrm.com/checkout/mot1UjYyPPxQB42DYnkN?cycle=monthly",
      annual: "https://login.getmercurycrm.com/checkout/mot1UjYyPPxQB42DYnkN?cycle=annual",
    },
  },
  legal: {
    terms: "/terms",
    privacy: "/privacy",
  },
};

export const nav = [
  { label: "Platform", href: "/platform" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ's", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
