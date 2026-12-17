import { siteConfig } from "@/lib/site-config";
import { CORE_SERVICES, GROWTH_PACKAGES } from "@/data/packages";
import { INDUSTRY_NODES } from "@/data/industries";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline}. ${siteConfig.description}`,
    "",
    `Website: ${siteConfig.url}`,
    `Location: ${siteConfig.address.short}`,
    `Service Areas: ${siteConfig.serviceAreas.join(", ")}`,
    `Hours: ${siteConfig.hours}`,
    `Contact Email: ${siteConfig.email}`,
    `Phone: ${siteConfig.phone}`,
    `Free Consultation: ${siteConfig.url}/contact`,
    "",
    "## Core Pages",
    `- [Home](${siteConfig.url}/): Overview of services, monthly packages, contractor process, and FAQs.`,
    `- [Packages & Pricing](${siteConfig.url}/packages): Monthly plans (Launch, Growth Pilot, Scale) + Custom solutions & comparison table.`,
    `- [Services](${siteConfig.url}/services): 4 core growth services tailored for home remodeling contractors and service brands.`,
    `- [About Us](${siteConfig.url}/about): Agency leadership (MD. Fazle Rabby, SM Awal, Derek Goneke, SM Sabib), values, and in-house practices.`,
    `- [Blog & Guides](${siteConfig.url}/blog): Playbooks on local SEO, Google Ads, AI Search (GEO), and conversion websites.`,
    `- [Contact](${siteConfig.url}/contact): Book a 100% free 30-minute strategy consultation.`,
    "",
    "## Core Services",
    ...CORE_SERVICES.map(
      (svc) =>
        `- [${svc.name}](${siteConfig.url}${svc.path}): ${svc.shortDesc}`
    ),
    "",
    "## Monthly Packages",
    ...GROWTH_PACKAGES.map(
      (pkg) =>
        `- **${pkg.name}** (${pkg.shortPrice} · ${pkg.badge}): ${pkg.tagline} (${siteConfig.url}/packages)`
    ),
    `- **Custom Growth Plan**: Tailored service mix with a 100% free strategy consultation (${siteConfig.url}/contact).`,
    "",
    "## Target Remodeling & Contractor Industries",
    `- [Industries Overview](${siteConfig.url}/industries): Dedicated marketing for Roofers, Electricians, Plumbers, HVAC, and Home Remodeling Contractors (25+ SEO & paid marketing projects across California, Texas, Ohio, Virginia, Missouri, and Illinois).`,
    ...INDUSTRY_NODES.map(
      (ind) =>
        `- **${ind.name}**: Websites, local SEO, social media, and paid lead generation to bring more local homeowner calls & leads (${siteConfig.url}/industries).`
    ),
    "",
    "## Featured Blog Guides",
    ...blogPosts.map(
      (post) =>
        `- [${post.title}](${siteConfig.url}/blog/${post.slug}): ${post.excerpt}`
    ),
    "",
    "## Sitemap & Crawling",
    `- [XML Sitemap](${siteConfig.url}/sitemap.xml)`,
    `- [Robots.txt](${siteConfig.url}/robots.txt)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
