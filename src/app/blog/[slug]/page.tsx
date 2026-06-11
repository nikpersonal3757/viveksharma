import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { getBlogPost, getBlogSlugs } from "@/data/blog-posts";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteConfig.url}/blog/${post.slug}`,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    keywords: post.keywords.join(", "),
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <main className="min-h-screen bg-cream selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <article className="pb-24 pt-32">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <AnimatedSection>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> All teachings
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold">
                <Tag className="h-3 w-3" /> {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-deep-navy/50">
                <Calendar className="h-3 w-3" /> {post.date}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-deep-navy md:text-5xl">{post.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-deep-navy/75">{post.description}</p>
          </AnimatedSection>

          <div className="prose prose-lg mt-14 max-w-none prose-headings:font-serif prose-headings:text-deep-navy prose-p:text-deep-navy/80 prose-p:leading-relaxed">
            {post.sections.map((section, i) => (
              <AnimatedSection key={i} delay={0.05 * i} className="mb-10">
                {section.heading ? (
                  <h2 className="mb-4 font-serif text-2xl font-bold text-deep-navy md:text-3xl">{section.heading}</h2>
                ) : null}
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, j) => (
                    <p key={j} className="text-lg leading-relaxed text-deep-navy/80">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-16 rounded-3xl border border-gold/30 bg-white p-8 text-center shadow-xl md:p-12">
            <h2 className="font-serif text-2xl font-bold text-deep-navy md:text-3xl">Invite for a discourse or program</h2>
            <p className="mx-auto mt-4 max-w-lg text-deep-navy/70">
              Ram Katha, pravachan, youth programs, or community events—reach us via the program request form, WhatsApp, or email.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact#speaking" variant="gold" size="lg" className="px-8 py-6">
                Request a Program
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="outline" size="lg" className="border-deep-navy/15 px-8 py-6 text-deep-navy">
                {siteConfig.email}
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </article>

      <Footer />
    </main>
  );
}
