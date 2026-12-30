import type { Metadata } from "next";
import { SITE_URL, company, socials } from "@/content/company";

export const shareImage = { url: "/og.png", width: 1200, height: 630, alt: "BawdicSoft. You bring the idea. We build the product." };

export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const images = [image ? { url: image, width: 1600, height: 1000 } : shareImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: company.name, type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: company.description,
  foundingDate: String(company.founded),
  email: company.email,
  telephone: company.phone,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  sameAs: socials.map((social) => social.href),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: company.email, telephone: company.phone, availableLanguage: "English" },
};

export type Crumb = { name: string; href: string };

export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", href: "" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
