import type { MetadataRoute } from "next";
import { SITIO } from "@/utils/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/checkout", "/cuenta", "/pago"] }],
    sitemap: `${SITIO}/sitemap.xml`,
  };
}
