import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import PageShell from "@/components/site/page-shell";
import InlineContactForm from "@/components/site/inline-contact-form";
import ContactFaq from "@/components/site/contact-faq";
import { blogPosts } from "@/data/blog";
import {
  JsonLd,
  getArticleSchema,
  getBreadcrumbSchema,
  getFaqSchema,
} from "@/components/seo/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${post.slug}`,
      images: [post.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const sameCategory = blogPosts.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  const others = blogPosts.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <PageShell>
      <JsonLd
        data={getArticleSchema({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          image: post.image,
          datePublished: post.date,
          authorName: post.author.name,
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      {post.faqs.length > 0 && <JsonLd data={getFaqSchema(post.faqs)} />}

      <article className="pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Header */}
        <section className="pb-10">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500 mb-6"
            >
              <Link href="/" className="hover:text-neutral-950 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <Link
                href="/blog"
                className="hover:text-neutral-950 transition-colors"
              >
                Blog
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#D61B44] font-semibold">{post.category}</span>
            </nav>

            <header className="space-y-5 mb-8">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-neutral-500">
                <span className="rounded-full bg-[#D61B44]/10 border border-[#D61B44]/25 px-3 py-1 text-[#D61B44] font-semibold">
                  {post.category}
                </span>
                {post.region && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-neutral-200 px-3 py-1 text-neutral-700">
                    <MapPin className="h-3 w-3 text-[#D61B44]" />
                    {post.region}
                  </span>
                )}
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-3xl sm:text-5xl text-neutral-950">
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="pt-1 text-xs text-neutral-500">
                By <strong className="text-neutral-950">{post.author.name}</strong>{" "}
                · {post.author.role}
              </div>
            </header>

            <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-white shadow-xs">
              <img
                src={post.image}
                alt={post.title}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="pb-12">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 lg:p-12 space-y-10 shadow-xs">
              {/* Takeaways + TOC */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-neutral-100">
                {post.keyTakeaways.length > 0 && (
                  <div className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D61B44] font-semibold">
                      <Sparkles className="h-3.5 w-3.5" />
                      Key Takeaways
                    </div>
                    <ul className="space-y-2.5">
                      {post.keyTakeaways.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#D61B44] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-[#FAF9F6] p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                    <BookOpen className="h-3.5 w-3.5 text-[#D61B44]" />
                    In This Guide
                  </div>
                  <ol className="space-y-2 text-sm">
                    {post.sections.map((section, idx) => (
                      <li key={section.heading}>
                        <a
                          href={`#section-${idx + 1}`}
                          className="group flex items-start gap-2.5 text-neutral-600 hover:text-neutral-950 transition-colors"
                        >
                          <span className="font-mono text-[11px] text-[#D61B44] font-semibold pt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="leading-snug group-hover:text-[#D61B44] transition-colors">
                            {section.heading}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Sections */}
              {post.sections.map((section, idx) => (
                <div
                  key={section.heading}
                  id={`section-${idx + 1}`}
                  className="scroll-mt-24 space-y-4"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D61B44] font-semibold">
                    Section 0{idx + 1}
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-950 tracking-tight leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((para) => (
                    <p
                      key={para}
                      className="text-base text-neutral-700 leading-[1.8]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="rounded-xl border border-neutral-200 bg-[#FAF9F6] p-4 flex items-start gap-3 text-sm sm:text-base text-neutral-700 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D61B44] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="pt-2 space-y-2">
                      {section.table.caption && (
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                          {section.table.caption}
                        </p>
                      )}
                      <div className="rounded-2xl border border-neutral-200 overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[580px]">
                          <thead>
                            <tr className="border-b border-neutral-200 bg-neutral-50">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D61B44] font-semibold"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-100 text-sm">
                            {section.table.rows.map((row, rowIdx) => (
                              <tr key={rowIdx} className="hover:bg-neutral-50">
                                {row.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className={`px-4 py-3 align-top leading-relaxed ${
                                      cellIdx === 0
                                        ? "font-semibold text-neutral-950"
                                        : "text-neutral-600"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {section.callout && (
                    <div className="mt-3 rounded-2xl border border-[#D61B44]/25 bg-[#D61B44]/[0.04] p-5 space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D61B44] font-semibold">
                        {section.callout.label}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                        {section.callout.body}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* FAQs */}
              {post.faqs.length > 0 && (
                <div id="article-faqs" className="pt-8 border-t border-neutral-100 space-y-5">
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-950">
                    Frequently Asked Questions
                  </h2>
                  <ContactFaq faqs={post.faqs} />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="pb-14">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl text-neutral-950">
                Related guides
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-[#D61B44]"
              >
                <ArrowLeft className="h-4 w-4" />
                All Articles
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group kd-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D61B44] font-semibold">
                      {item.category}
                    </p>
                    <h3 className="font-display font-bold text-base text-neutral-950 group-hover:text-[#D61B44] mt-1.5 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 group-hover:text-[#D61B44]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <InlineContactForm
              heading="Need help implementing this?"
              subheading="Book a free 30-minute audit or start with our $1,000/mo Growth Pilot."
              ctaLabel="Request Free Audit"
            />
          </div>
        </section>
      </article>
    </PageShell>
  );
}
