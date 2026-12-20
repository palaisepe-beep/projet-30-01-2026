import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const pages = ["", "/association", "/evenements", "/impact", "/equipe", "/partenaires", "/actualites", "/adhesion", "/don", "/benevole", "/contact", "/confidentialite"];
  const [events, news] = await Promise.all([getContent("events"), getContent("news")]);
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...events.filter((e) => e.published).map((e) => ({ url: `${base}/evenements/${e.slug}`, priority: 0.6 })),
    ...news.filter((n) => n.published).map((n) => ({ url: `${base}/actualites/${n.slug}`, lastModified: n.date, priority: 0.5 })),
  ];
}
