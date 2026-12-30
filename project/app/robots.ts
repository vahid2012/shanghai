import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep Next.js static assets crawlable; block only private API routes.
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://shanghaicity.ir/sitemap.xml",
    host: "https://shanghaicity.ir",
  };
}
