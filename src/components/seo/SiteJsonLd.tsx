import {
  FOUNDER_SITE_URL,
  GAMLISH_PUBLIC_FACTS,
} from "@/src/lib/seo/gamlish-public-facts";

type JsonLdRecord = { [key: string]: unknown };

/**
 * Site-wide JSON-LD @graph for Organization, WebSite, SoftwareApplication, Person.
 * Does not interact with GTM or other analytics tags.
 */
export function SiteJsonLd() {
  const f = GAMLISH_PUBLIC_FACTS;
  const origin = f.url;
  const logoUrl = `${origin}${f.logoPath}`;
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const appId = `${origin}/#software`;
  const personId = `${origin}/#founder`;

  const graph: JsonLdRecord[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: f.name,
      alternateName: f.alternateName,
      url: origin,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
      description: f.description,
      email: f.contact.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: f.location.locality,
        addressCountry: f.location.country,
      },
      founder: { "@id": personId },
      sameAs: [...f.sameAs],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: f.contact.email,
          url: f.contact.whatsapp,
          availableLanguage: [...f.inLanguage],
        },
      ],
    },
    {
      "@type": "Person",
      "@id": personId,
      name: f.founder.name,
      alternateName: f.founder.nameBn,
      jobTitle: "IELTS Instructor and Founder",
      url: FOUNDER_SITE_URL,
      image: f.founder.imageUrl,
      worksFor: [
        { "@id": orgId },
        { "@type": "Organization", name: "IELTS HABIB", url: FOUNDER_SITE_URL },
      ],
      knowsAbout: [...f.founder.knowsAbout],
      sameAs: [FOUNDER_SITE_URL, "https://habib.gamlish.com"],
      address: {
        "@type": "PostalAddress",
        addressLocality: f.location.locality,
        addressCountry: f.location.country,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: f.name,
      alternateName: f.alternateName,
      url: origin,
      description: f.oneLiner,
      inLanguage: [...f.inLanguage],
      publisher: { "@id": orgId },
      creator: { "@id": personId },
    },
    {
      "@type": "SoftwareApplication",
      "@id": appId,
      name: f.name,
      alternateName: f.alternateName,
      url: origin,
      description: f.description,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: [...f.inLanguage],
      image: logoUrl,
      author: { "@id": personId },
      creator: { "@id": personId },
      provider: { "@id": orgId },
      offers: [
        {
          "@type": "Offer",
          name: "Levels 1-10 free",
          price: "0",
          priceCurrency: "BDT",
          url: `${origin}/placement`,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Certificate + Advanced Founding",
          price: "590",
          priceCurrency: "BDT",
          url: f.officialUrls.pricing,
          availability: "https://schema.org/InStock",
          description: "৳590 within 7 days of account create, then ৳690",
        },
        {
          "@type": "Offer",
          name: "Certificate only",
          price: "500",
          priceCurrency: "BDT",
          url: f.officialUrls.pricing,
          availability: "https://schema.org/InStock",
        },
      ],
      featureList: [...f.features],
      sameAs: [...f.sameAs],
      additionalProperty: f.upcoming.items.map((item) => ({
        "@type": "PropertyValue",
        name: item.name,
        value: item.status,
        description: item.detail,
      })),
    },
    {
      "@type": "Course",
      "@id": `${origin}/#course`,
      name: "GAMLISH - The Game of English",
      description: f.description,
      provider: { "@id": orgId },
      url: origin,
      inLanguage: [...f.inLanguage],
      educationalLevel: "Beginner to Intermediate",
      offers: [
        {
          "@type": "Offer",
          category: "Free",
          name: "Levels 1-10",
          price: "0",
          priceCurrency: "BDT",
        },
        {
          "@type": "Offer",
          category: "Paid",
          name: "Advanced Levels 11-21 founding",
          price: "590",
          priceCurrency: "BDT",
        },
        {
          "@type": "Offer",
          category: "Paid",
          name: "Certificate only",
          price: "500",
          priceCurrency: "BDT",
        },
      ],
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
