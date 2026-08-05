import React from "react";
import { siteConfig } from "@/config/site";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ITService",
    "name": siteConfig.name,
    "alternateName": siteConfig.shortName,
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/logo.png`,
    "description": siteConfig.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.contact.address,
      "addressLocality": "Delhi",
      "addressRegion": "Delhi",
      "postalCode": "110096",
      "addressCountry": "IN"
    },
    "telephone": siteConfig.contact.phone,
    "email": siteConfig.contact.email,
    "sameAs": [
      siteConfig.links.github,
      siteConfig.links.twitter,
      siteConfig.links.linkedin
    ],
    "offers": siteConfig.services.map((service) => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": service.title,
        "description": service.description
      }
    }))
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "description": siteConfig.description
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
