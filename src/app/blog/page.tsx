import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Tag, BookOpen } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { BlogSearch } from "@/components/blog-search";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Teachings & Reflections — Ramayana Wisdom",
  description:
    "Articles and reflections on Ramayana, Ramcharitmanas, Shri Ram's teachings, family values, youth character, and dharma—for modern life by Vivek Sharma.",
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export default function BlogPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Teachings", item: `${siteConfig.url}/blog` },
    ],
  };

  return (
    <main className="min-h-screen bg-cream selection:bg-gold selection:text-deep-navy">
      <StructuredData data={breadcrumbJsonLd} />
      <Navbar />

      <section className="relative bg-deep-navy pb-20 pt-40 text-cream">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold/15 via-deep-navy to-deep-navy" />
        <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
          <AnimatedSection>
            <h1 className="font-serif text-5xl font-bold md:text-7xl">
              Teachings &amp; <span className="text-gold">reflections</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/80 md:text-xl">
              Wisdom from Ramayana, Ramcharitmanas, and Shri Ram—for individuals, families, youth, and society.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative z-20 border-b border-black/5 bg-cream pb-12 pt-0">
        <div className="container mx-auto max-w-5xl px-4 md:px-6">
          <AnimatedSection className="-mt-10 overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-2xl md:-mt-14">
            <div className="grid gap-10 p-8 md:grid-cols-[minmax(0,220px)_1fr] md:items-center md:gap-12 md:p-12">
              <div className="relative mx-auto flex h-[220px] w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl bg-deep-navy shadow-xl ring-1 ring-black/5">
                <BookOpen className="h-20 w-20 text-gold" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">From the discourses</p>
                <h2 className="mt-3 font-serif text-3xl font-bold text-deep-navy md:text-4xl">Scripture for everyday life</h2>
                <p className="mt-4 text-lg leading-relaxed text-deep-navy/75">
                  These articles extend the themes shared in Ram Katha and pravachan—leadership, family, youth, dharma, and spiritual growth. Explore scriptures on the dedicated page or read an article below.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                  <Button href="/mini-bus" variant="gold" size="lg" className="px-8 py-6">
                    Scriptures &amp; sources
                  </Button>
                  <Button href="/media" variant="outline" size="lg" className="border-deep-navy/15 px-8 py-6 text-deep-navy">
                    Watch discourses
                  </Button>
                  <Button href="/blog/ramayana-lessons-for-modern-life" variant="outline" size="lg" className="border-gold/40 px-8 py-6 text-deep-navy hover:bg-gold/10">
                    Latest article
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-b border-black/5 bg-white py-12">
        <div className="container mx-auto max-w-5xl px-4 md:px-6">
          <BlogSearch compact />
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.slug} direction="up" delay={0.05 * i}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-black/5 bg-white shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/30"
                >
                  <div className="relative flex aspect-[2/3] w-full max-h-[280px] items-center justify-center bg-gradient-to-br from-deep-navy via-deep-navy/90 to-gold/30 sm:max-h-[320px]">
                    <BookOpen className="h-16 w-16 text-gold/80 transition duration-500 group-hover:scale-110" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-navy/50 to-transparent" />
                  </div>
                  <div className="p-8">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold">
                        <Tag className="h-3 w-3" /> {post.category}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-deep-navy/40">
                        <Calendar className="h-3 w-3" /> {post.date}
                      </span>
                    </div>
                    <h2 className="mb-4 font-serif text-2xl font-bold leading-snug text-deep-navy transition-colors group-hover:text-gold">
                      {post.title}
                    </h2>
                    <p className="mb-6 leading-relaxed text-deep-navy/65">{post.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-gold transition-all group-hover:gap-3">
                      Read article <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
