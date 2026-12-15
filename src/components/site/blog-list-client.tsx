"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/data/blog";

const categories = [
  "All",
  "Marketing",
  "AI Search (GEO)",
  "Web & Tech",
  "Branding",
  "Strategy",
] as const;

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const featured = posts.find((p) => p.featured) || posts[0];
  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const countFor = (cat: string) =>
    cat === "All"
      ? posts.length
      : posts.filter((p) => p.category === cat).length;

  return (
    <div className="space-y-12">
      {/* Featured Article Card */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group kd-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-neutral-100">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-5 left-5 rounded-full bg-[#D61B44] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Featured
            </span>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 bg-white">
            <div className="space-y-4">
              <div className="font-mono text-xs text-[#D61B44] font-semibold">
                {featured.category} · {featured.readTime} · {featured.date}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-neutral-950 leading-tight tracking-tight group-hover:text-[#D61B44] transition-colors">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed line-clamp-3">
                {featured.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
              <div>
                <p className="text-sm font-semibold text-neutral-950">
                  {featured.author.name}
                </p>
                <p className="text-xs text-neutral-500">{featured.author.role}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D61B44]">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-neutral-950 text-white"
                  : "bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-950 hover:border-neutral-400"
              }`}
            >
              {cat} ({countFor(cat)})
            </button>
          );
        })}
      </div>

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group kd-card rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 border border-neutral-200 px-3 py-1 text-[11px] font-semibold text-neutral-900">
                  {post.category}
                </span>
              </div>
              <div className="p-6 space-y-2.5">
                <p className="font-mono text-[11px] text-neutral-500">
                  {post.readTime} · {post.date}
                </p>
                <h3 className="font-display font-bold text-lg text-neutral-950 group-hover:text-[#D61B44] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-700 group-hover:text-[#D61B44]">
              <span>Read playbook</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
