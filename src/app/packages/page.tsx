import type { Metadata } from "next";
import PageShell from "@/components/site/page-shell";
import PackagesPageClient from "@/components/site/packages-page-client";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Best Contractor Marketing Packages in Orange County, California",
  description:
    "Proven contractor marketing packages in Orange County, California starting at $1,000/mo. Top SEO, web design & ads with a 100% free strategy consultation.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <PageShell>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Packages", path: "/packages" },
        ])}
      />
      <PackagesPageClient />
    </PageShell>
  );
}
