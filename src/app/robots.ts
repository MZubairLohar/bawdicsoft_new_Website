import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/employee", "/auth", "/login", "/signup", "/api/", "/blogs/create"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
