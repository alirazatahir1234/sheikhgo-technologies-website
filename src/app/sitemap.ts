import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { insightsData } from "@/data/content";
import { servicesCatalog } from "@/lib/constants/companyData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/services",
    "/products",
    "/solutions",
    "/industries",
    "/about",
    "/team",
    "/careers",
    "/portfolio",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route === "/insights" ? ("weekly" as const) : ("monthly" as const),
    priority:
      route === ""
        ? 1.0
        : route === "/products" || route === "/services"
        ? 0.95
        : 0.8,
  }));

  const serviceRoutes = servicesCatalog.map((srv) => ({
    url: `${baseUrl}/services/${srv.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const articleRoutes = insightsData.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
