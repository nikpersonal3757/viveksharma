import { Metadata } from "next";
import Image from "next/image";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Scriptures & Sources — Ramayana & Sacred Texts",
  description:
    "Scriptures and sources that inspire Vivek Sharma's teachings: Ramcharitmanas, Valmiki Ramayana, Adhyatma Ramayana, Bhagavad Gita, Upanishadic wisdom, and sant literature.",
  alternates: { canonical: `${siteConfig.url}/mini-bus` },
};

const scriptures = [
  "Ramcharitmanas",
  "Valmiki Ramayana",
  "Adhyatma Ramayana",
  "Anand Ramayana",
  "Bhagavad Gita",
  "Upanishadic Wisdom",
  "Sant Literature",
  "Traditional Hindu Scriptures",
];

export default function ScripturesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Scriptures and Sources",
    author: { "@type": "Person", name: siteConfig.name },
    description: "Sacred texts that provide timeless guidance for personal and societal development through Shri Ram's teachings.",
    url: `${siteConfig.url}/mini-bus`,
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="relative min-h-[70svh] overflow-hidden pt-24">
        <div className="absolute inset-0 bg-deep-navy">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,122,51,0.45),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-deep-navy/40 to-deep-navy/95" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="text-center lg:text-left">
            <AnimatedSection playOnLoad className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md">
              Sacred sources
            </AnimatedSection>
            <AnimatedSection playOnLoad delay={0.15}>
              <h1 className="mt-8 font-serif text-5xl font-bold leading-tight text-cream md:text-7xl">
                Scriptures &amp; Sources
              </h1>
              <p className="mt-8 text-xl leading-relaxed text-cream/85">
                The teachings are inspired by the study of timeless scriptures that guide personal and societal development through the life of Shri Ram.
              </p>
            </AnimatedSection>
            <AnimatedSection playOnLoad delay={0.3} className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Button href="/medium-bus" variant="gold" size="lg" className="h-auto px-10 py-6 text-lg">
                Explore discourses
              </Button>
              <Button href="/about" variant="outline" size="lg" className="h-auto border-cream/25 px-10 py-6 text-lg text-cream hover:bg-white/10 hover:text-gold">
                About Vivek Sharma
              </Button>
            </AnimatedSection>
          </div>
          <AnimatedSection playOnLoad delay={0.2} direction="right" className="mx-auto w-full max-w-sm lg:max-w-md">
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-2 ring-white/10">
              <Image
                src={siteConfig.bookCoverImage}
                alt={siteConfig.bookCoverAlt}
                width={640}
                height={960}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-4 py-24 lg:grid-cols-2 lg:items-start md:px-6">
        <AnimatedSection direction="left">
          <div className="overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-black/10">
            <Image
              src={siteConfig.bookPromoImage}
              alt={siteConfig.bookPromoAlt}
              width={819}
              height={1024}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </AnimatedSection>
        <AnimatedSection direction="right">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10">
            <BookOpen className="h-7 w-7 text-gold" />
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Inspired by sacred study</p>
          <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">Timeless guidance for life</h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-deep-navy/75">
            <p>
              These sacred texts provide timeless guidance for personal and societal development. Every discourse by Vivek Sharma
              draws from deep study and reverence for the scriptures—not as distant history, but as living wisdom for today.
            </p>
            <p>
              From the verses of Goswami Tulsidas to the narratives of Valmiki and Adhyatma Ramayana, the sources below shape how
              Shri Ram&apos;s ideals of truth, compassion, duty, and service are shared with audiences across ages.
            </p>
          </div>
          <ul className="mt-10 space-y-4">
            {scriptures.map((item) => (
              <li key={item} className="flex items-center gap-3 text-lg font-medium text-deep-navy/85">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                {item}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </section>

      <section className="border-y border-black/5 bg-deep-navy py-24 text-cream">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h3 className="font-serif text-4xl font-bold">Experience these teachings in discourse</h3>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-cream/75">
            Join Ram Katha, Ramcharitmanas pravachan, or community programs where scripture meets daily life.
          </p>
          <Button href="/contact#speaking" variant="gold" size="lg" className="mt-10 px-12 py-6 text-lg">
            Invite for a Program
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
