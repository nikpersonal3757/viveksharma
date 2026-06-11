import { Metadata } from "next";
import Link from "next/link";
import { Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Vivek Sharma — Shri Ram Teachings",
  description:
    "About Vivek Sharma: devoted speaker and interpreter of Shri Ram through Ramcharitmanas, Valmiki Ramayana, Adhyatma Ramayana, and sant literature.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const scriptures = [
  "Ramcharitmanas",
  "Valmiki Ramayana",
  "Adhyatma Ramayana",
  "Anand Ramayana",
  "Ramopakhyana",
  "Works of Goswami Tulsidas",
  "Traditional Commentaries and Sant Literature",
];

const uniquePoints = [
  "Practical interpretation of scriptures",
  "Simple and relatable language",
  "Research-backed references",
  "Real-life examples",
  "Inspirational storytelling",
  "Youth-focused learning",
  "Family-oriented values",
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      description:
        "Devoted speaker, researcher, and interpreter of Shri Ram's teachings through Ramayana, Ramcharitmanas, and sacred scriptures.",
      url: siteConfig.url,
    },
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="relative flex min-h-[60svh] items-center justify-center overflow-hidden pt-28">
        <div className="absolute inset-0 bg-deep-navy">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,154,90,0.25),transparent_60%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-deep-navy/30 to-deep-navy/95" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-6">
          <AnimatedSection playOnLoad className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md">
            <Sparkles className="h-4 w-4" /> About
          </AnimatedSection>
          <AnimatedSection playOnLoad delay={0.15}>
            <h1 className="mt-8 font-serif text-5xl font-bold leading-tight text-cream md:text-7xl">
              About {siteConfig.name}
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-xl text-cream/85">
              Dedicated to studying and presenting the teachings of Shri Ram—for individuals, families, and society.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-24 md:px-6">
        <AnimatedSection>
          <div className="flex gap-5">
            <Heart className="mt-1 h-8 w-8 shrink-0 text-gold" />
            <div>
              <h2 className="font-serif text-3xl font-bold">Scriptures &amp; study</h2>
              <p className="mt-6 text-lg leading-relaxed text-deep-navy/75">
                {siteConfig.name} is dedicated to studying and presenting the teachings of Shri Ram through various scriptures including:
              </p>
              <ul className="mt-8 space-y-3">
                {scriptures.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-lg text-deep-navy/80">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-lg leading-relaxed text-deep-navy/75">
                His discourses are designed not only to explain scripture but to demonstrate how these teachings can transform daily life.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-deep-navy/75">
                He believes that Ramayana is not merely a story of the past—it is a guidebook for ethical leadership, family harmony,
                personal development, and spiritual awakening.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-20">
          <h2 className="font-serif text-3xl font-bold">What makes his sessions unique</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {uniquePoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white px-6 py-4 shadow-sm"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                <span className="font-medium text-deep-navy/85">{point}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.4} className="mt-20 rounded-[2rem] border border-black/5 bg-white p-10 text-center shadow-xl">
          <h3 className="font-serif text-3xl font-bold">Invite for a discourse or program</h3>
          <p className="mx-auto mt-4 max-w-2xl text-deep-navy/70">
            Ram Katha, pravachan, spiritual seminars, youth programs, educational sessions, or community events—our team will connect with you regarding scheduling.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact#speaking" variant="gold" size="lg" className="px-10 py-6">
              Invite for a Program
            </Button>
            <Button href="/media" variant="outline" size="lg" className="border-deep-navy/15 px-10 py-6 text-deep-navy hover:border-gold">
              Watch discourses
            </Button>
          </div>
        </AnimatedSection>

        <Link href="/" className="mt-16 block text-center text-sm font-semibold uppercase tracking-widest text-gold hover:underline">
          ← Back home
        </Link>
      </section>

      <Footer />
    </main>
  );
}
