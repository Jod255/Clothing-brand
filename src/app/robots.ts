import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/account", "/api/", "/auth/", "/checkout/"] },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
