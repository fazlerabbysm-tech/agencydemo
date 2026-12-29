import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoPreviewClient from "@/components/site/demo-preview-client";
import { getWebDemoBySlug, WEB_DEMO_TEMPLATES } from "@/data/web-demos";

export function generateStaticParams() {
  return WEB_DEMO_TEMPLATES.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getWebDemoBySlug(slug);
  if (!demo) {
    return {
      title: "Preview Not Found",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${demo.title} — Live Demo Preview`,
    description: demo.tagline,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  };
}

export default async function DemoPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getWebDemoBySlug(slug);
  if (!demo) notFound();

  return <DemoPreviewClient demo={demo} />;
}
