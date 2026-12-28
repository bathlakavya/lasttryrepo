import type { MetadataRoute } from "next";
import { STUDIO } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/auth"],
      },
    ],
    sitemap: `${STUDIO.siteUrl}/sitemap.xml`,
  };
}
