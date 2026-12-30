import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://shanghaicity.ir";

  // Omit lastModified until page-specific content revision dates are maintained.
  // A build timestamp would incorrectly imply that every page's content changed.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/import-from-shanghai`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/import-from-shanghai/finding-suppliers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/quality-control-guide`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/payment-methods`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/import-costs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/buy-from-alibaba`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/yiwu-market`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/import-machinery`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/import-from-shanghai/import-electronics`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/company-registration-shanghai`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/shipping-logistics`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/shipping-logistics/sea-freight-costs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/shipping-logistics/air-freight`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/shipping-logistics/incoterms-fob-cif`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/shipping-logistics/china-iran-transit`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/shipping-logistics/customs-clearance`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/news-events`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/news-events/ciie-2026`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/news-events/tariff-changes-2026`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/news-events/canton-fair-supplier-guide`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.6 },
  ];

  return staticPages;
}
