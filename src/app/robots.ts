import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { LEGAL_NAV_LINKS, PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/db/data";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (siteConfig.frontendUrl || SITE_CONFIG.url).replace(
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
