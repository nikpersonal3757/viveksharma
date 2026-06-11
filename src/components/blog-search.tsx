"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { BookCoverArt } from "@/components/book-cover-art";

export function BlogSearch({ compact }: { compact?: boolean }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return compact ? [] : blogPosts;
    return blogPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.description.toLowerCase().includes(needle) ||
        p.category.toLowerCase().includes(needle) ||
        p.keywords.some((k) => k.toLowerCase().includes(needle)),
    );
  }, [q, compact]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-deep-navy/35" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search topics — stress, exams, parenting, focus…"
          className="w-full rounded-2xl border border-black/10 bg-white py-4 pl-14 pr-6 text-deep-navy shadow-inner outline-none ring-gold/40 placeholder:text-deep-navy/35 focus:ring-2"
        />
      </div>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex gap-4 overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:border-gold/40 hover:-translate-y-1"
            >
              <div className="relative hidden h-[100px] w-[72px] shrink-0 sm:block md:h-[110px] md:w-[78px]">
                <BookCoverArt fill className="rounded-l-2xl rounded-r-none object-cover" />
              </div>
              <div className="min-w-0 flex-1 p-6 sm:pl-4">
              <p className="text-xs font-bold uppercase tracking-widest text-gold">{post.category}</p>
              <h4 className="mt-2 font-serif text-xl font-bold text-deep-navy group-hover:text-gold">{post.title}</h4>
              <p className="mt-3 line-clamp-3 text-sm text-deep-navy/65">{post.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold">
                Read <ArrowRight className="h-4 w-4" />
              </span>
              </div>
            </Link>
          ))}
        </div>
      ) : null}
      {filtered.length === 0 ? (
        <p className="text-center text-deep-navy/60">
          {compact && !q.trim() ? "Type to filter articles below." : "No articles match yet — try another keyword."}
        </p>
      ) : null}
    </div>
  );
}
