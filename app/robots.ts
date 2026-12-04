import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/merci", "/espace", "/connexion", "/mot-de-passe-oublie", "/auth"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
