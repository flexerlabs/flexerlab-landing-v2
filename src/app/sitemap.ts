import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import  { DATABASE, } from "@/db/data";

const ROUTE_META: Record<
  string,
  {
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }
> = {
  "/": { changeFrequency: "weekly", priority: 1.0 },
  "/services": { changeFrequency: "monthly", priority: 0.9 },
  "/projects": { changeFrequency: "monthly", priority: 0.9 },
  "/contact-us": { changeFrequency: "monthly", priority: 0.8 },
  "/privacy-policy": { changeFrequency: "yearly", priority: 0.4 },
  "/refund-policy": { changeFrequency: "yearly", priority: 0.4 },
  "/tnc": { changeFrequency: "yearly", priority: 0.4 },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const siteDatabase = DATABASE.site
  const siteNavigation = DATABASE.navigation
  const baseUrl = (siteConfig.frontendUrl || siteDatabase.url).replace(
    /\/$/,
    ""
  );
  const lastModified = new Date();

  const routes = Array.from(
    new Set([
      ...siteNavigation.primary.map((link) => link.href),
      ...siteNavigation.legal.map((link) => link.href),
    ])
  );

  return routes.map((route) => {
    const meta = ROUTE_META[route] ?? {
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };

    return {
      url: route === "/" ? baseUrl : `${baseUrl}${route}`,
      lastModified,
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
    };
  });
}
