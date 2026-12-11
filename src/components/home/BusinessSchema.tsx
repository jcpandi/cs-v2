import { PHONE_HREF, SERVICE_AREA, SERVICES } from "@/lib/site";
import { SITE_URL } from "@/lib/seo";

/**
 * LocalBusiness structured data for search engines. It uses only what the page already says.
 * PLACEHOLDERS: the phone (lib/site.ts) and the domain (NEXT_PUBLIC_SITE_URL) must be the real
 * ones before launch. The Google rating is left out on purpose: it is a placeholder, and review
 * markup has to match real reviews.
 */
export default function BusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "CS Septic & Services",
    description: "Septic repair, new septic systems, drain fields, aerobic systems, pumps & lift stations, and risers & lids.",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-cs-green.png`,
    image: `${SITE_URL}/photos/hero-truck.webp`,
    telephone: PHONE_HREF.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressRegion: "SC", addressCountry: "US" },
    areaServed: SERVICE_AREA.map((town) => ({ "@type": "City", name: `${town}, SC` })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Septic services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
