import type { Metadata, Viewport } from "next";
import AdminDashboard from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katella Digital · Command Center",
  description: "Private leads, newsletter, and outreach dashboard.",
  manifest: "/admin-manifest.webmanifest",
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Katella CRM",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#9A0E28",
};

export default function SecretAdminPage() {
  return <AdminDashboard />;
}
