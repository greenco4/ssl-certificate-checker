import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://ssl-certificate-checker-moltcorporation.vercel.app/sitemap.xml",
  };
}
