import { site } from "@/content/site";

// Generadores JSON-LD por tipo de página (DEV-SPEC §14).

export function dentistSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site.url}#organization`,
    name: site.name,
    url: site.url,
    image: `${site.url}/imagenes/hero.png`,
    logo: `${site.url}/imagenes/logo.png`,
    telephone: site.phoneRaw,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Pdte. Kennedy Lateral 7120, Oficina 101",
      addressLocality: "Vitacura",
      addressRegion: "Región Metropolitana",
      postalCode: "",
      addressCountry: "CL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -33.3937577,
      longitude: -70.5605437,
    },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.trust.rating.replace(",", "."),
      reviewCount: site.trust.reviewCount,
    },
    sameAs: [site.instagram, site.facebook],
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function physicianSchema(opts: {
  name: string;
  medicalSpecialty: string;
  credentials?: string[];
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: opts.name,
    url: opts.url,
    image: opts.image ? `${site.url}${opts.image}` : undefined,
    medicalSpecialty: opts.medicalSpecialty,
    worksFor: { "@type": "Dentist", name: site.name, url: site.url },
    hasCredential: opts.credentials?.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: c,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function medicalProcedureSchema(opts: {
  name: string;
  url: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: opts.name,
    url: opts.url,
    description: opts.description,
    procedureType: "TherapeuticProcedure",
  };
}