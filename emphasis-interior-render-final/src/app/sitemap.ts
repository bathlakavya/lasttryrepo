import type { MetadataRoute } from "next";
import { STUDIO } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/projects",
    "/services",
    "/about",
    "/process",
    "/consultation",
    "/contact",
    "/privacy",
  ];
  return routes.map((route) => ({
    url: `${STUDIO.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/projects" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
