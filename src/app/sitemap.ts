import type { MetadataRoute } from "next";
import { categories } from "@/content/portfolio";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/portfolio",
    "/portfolio/video",
    "/about",
    "/services",
    "/coaching",
    "/book",
    "/testimonials",
    "/collabs",
    "/links",
    "/contact",
  ];

  const categoryRoutes = categories.map((c) => `/portfolio/${c.slug}`);

  return [...staticRoutes, ...categoryRoutes].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/book" ? 0.9 : 0.7,
  }));
}
