import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { DATABASE, LEGAL_NAV_LINKS, PRIMARY_NAV_LINKS, } from "@/db/data";

export default function robots(): MetadataRoute.Robots {
  const siteDatabase = DATABASE.site
  const baseUrl = (siteConfig.frontendUrl || siteDatabase.url).replace(
    /\/$/,
    ""
  );

  const allowedRoutes = [
    ...PRIMARY_NAV_LINKS.map((link) => link.href),
    ...LEGAL_NAV_LINKS.map((link) => link.href),
  ];

  return {
    rules: {
      userAgent: "*",
      allow: allowedRoutes,
      disallow: ["/api/", "/_next/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
