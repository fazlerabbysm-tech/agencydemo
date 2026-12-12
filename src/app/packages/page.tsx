import type { Metadata } from "next";
import PageShell from "@/components/site/page-shell";
import PackagesPageClient from "@/components/site/packages-page-client";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Monthly Growth Packages — Launch ($1,250/mo), Growth Pilot ($1,000/mo), Scale ($2,500/mo)",
  description:
    "Clear monthly marketing packages for home remodeling contractors and service brands. Launch Plan ($1,250/mo), Growth Plan Pilot ($1,000/mo), Scale Plan ($2,500/mo), Custom Plan, and a 100% Free Strategy Consultation.",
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
