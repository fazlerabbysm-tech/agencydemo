import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { SERVICE_ROUTES } from "@/lib/service-routes";
import { INDUSTRY_NODES } from "@/data/industries";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteConfig.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteConfig.url}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteConfig.url}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteConfig.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_ROUTES.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r.isPillar ? 0.95 : 0.9,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRY_NODES.map((n) => ({
    url: `${siteConfig.url}/industries/${n.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.82,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((b) => ({
    url: `${siteConfig.url}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.78,
  }));

  return [...coreRoutes, ...serviceRoutes, ...industryRoutes, ...blogRoutes];
}
