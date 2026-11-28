import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Command Center — Katella Digital",
  description: "Private leads CRM & dual-provider email outreach console.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function SecretAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}
