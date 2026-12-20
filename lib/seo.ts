import type { Metadata } from "next";
import { company } from "@/data/company";

export const siteUrl = "https://theveyon.com";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl).href;
  const image = { url: "/images/veyon-logo.png", alt: company.name };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: company.name, locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary", title, description, images: [image.url] },
  };
}

export const organizationId = siteUrl + "/#organization";
export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: company.name,
  alternateName: "VEYON Automation",
  url: siteUrl + "/",
  logo: siteUrl + "/images/veyon-logo.png",
  sameAs: [company.linkedin],
  description: company.about,
  telephone: company.phone.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  areaServed: { "@type": "AdministrativeArea", name: "Tamil Nadu" },
};

export const website = {
  "@type": "WebSite",
  "@id": siteUrl + "/#website",
  name: company.name,
  alternateName: "VEYON Automation",
  url: siteUrl + "/",
  publisher: { "@id": organizationId },
};

export function breadcrumbs(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: new URL(path, siteUrl).href,
    })),
  };
}
