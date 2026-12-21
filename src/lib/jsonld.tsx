import { site } from "@/config/site";

/** Renders one JSON-LD block. Escapes "<" so content can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORG_ID = `${site.url}/#organization`;
export const SITE_ID = `${site.url}/#website`;
export const FOUNDER = {
  "@type": "Person",
  "@id": "https://hamiltonpinto.com/#person",
  name: "Hamilton Pinto Jr.",
  url: "https://hamiltonpinto.com",
};

/** Site-wide entity graph: Organization, WebSite, SoftwareApplication. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/brand/mcd-icon.svg`,
      description: site.description,
      email: site.email,
      telephone: "+1-949-775-0451",
      address: {
        "@type": "PostalAddress",
        streetAddress: "231 E Alessandro Blvd A-208",
        addressLocality: "Riverside",
        addressRegion: "CA",
        postalCode: "92508",
        addressCountry: "US",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+1-949-775-0451",
        email: site.email,
        areaServed: "US",
        availableLanguage: ["English"],
      },
      founder: FOUNDER,
      parentOrganization: { "@type": "Organization", name: "Benny & Penny | A Tech Company" },
      sameAs: ["https://www.crunchbase.com/organization/mercury-call-desk"],
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${site.url}/#software`,
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      url: site.url,
      description:
        "All-in-one CRM for local service businesses and agencies with AI voice assistants that answer every call 24/7, a full outbound dialer, phone system, SMS and email follow-up, and white-label sub-accounts.",
      publisher: { "@id": ORG_ID },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: "99",
        highPrice: "399",
        offerCount: 3,
        url: `${site.url}/pricing`,
      },
    },
  ],
};

/** FAQPage schema from the site's {q, a} FAQ items. */
export function faqLd(items: { q: string; a: string | string[] }[], url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url,
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: (Array.isArray(it.a) ? it.a : [it.a]).join("\n\n") },
    })),
  };
}

/** BreadcrumbList from [name, path] pairs, starting after Home. */
export function breadcrumbLd(trail: [string, string][]) {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${site.url}${path === "/" ? "" : path}`,
    })),
  };
}
