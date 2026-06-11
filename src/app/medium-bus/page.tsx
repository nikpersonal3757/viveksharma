import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { SeminarGalleryScroll } from "@/components/seminar-gallery-scroll";
import { SeminarFaqAccordion } from "@/components/seminar-faq-accordion";
import { seminarFaqs } from "@/data/seminar-faqs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Spiritual Discourses & Learning Sessions",
  description:
    "Ram Katha, Ramcharitmanas pravachan, leadership through Ramayana, youth programs, family workshops, and spiritual retreats by Vivek Sharma.",
  alternates: { canonical: `${siteConfig.url}/medium-bus` },
};

const programs = [
  {
    title: "Ram Katha",
    description: "Deep exploration of Shri Ram's life, values, and divine teachings.",
  },
  {
    title: "Ramcharitmanas Pravachan",
    description: "Verse-by-verse explanation with practical life lessons.",
  },
  {
    title: "Leadership Through Ramayana",
    description: "Special sessions for professionals, institutions, and organizations.",
  },
  {
    title: "Youth Inspiration Programs",
    description: "Helping young minds build character, confidence, and purpose.",
  },
  {
    title: "Family Value Workshops",
    description: "Strengthening relationships through teachings from Ramayana.",
  },
  {
    title: "Spiritual Retreats",
    description: "Immersive learning experiences focused on devotion, reflection, and self-transformation.",
  },
];

export default function DiscoursesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Spiritual discourses and Ramayana programs",
    provider: { "@type": "Person", name: siteConfig.name },
    areaServed: "IN",
    description:
      "Ram Katha, Ramcharitmanas pravachan, youth inspiration, family value workshops, and spiritual retreats by Vivek Sharma.",
    url: `${siteConfig.url}/medium-bus`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seminarFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: [
          ...(faq.paragraphs ?? []),
          faq.listIntro,
          ...(faq.listItems ?? []),
          faq.listOutro,
        ]
          .filter(Boolean)
          .join(" "),
      },
    })),
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <StructuredData data={faqJsonLd} />
      <Navbar />

      <section className="relative overflow-hidden pt-36 pb-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,122,51,0.2),transparent_55%)]" />
        <div className="container relative mx-auto px-4 md:px-6">
          <AnimatedSection className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Spiritual discourses</p>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Spiritual Discourses &amp; Learning Sessions
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-deep-navy/75">
              Vivek Sharma regularly conducts programs that bring the wisdom of Shri Ram into everyday life—for individuals,
              families, youth, professionals, and communities.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} className="mt-12 flex flex-wrap gap-4">
            <Button href="/contact#speaking" variant="gold" size="lg" className="px-10 py-6 text-lg">
              Invite for a Program
            </Button>
            <Button href="/media" variant="outline" size="lg" className="border-deep-navy/15 px-10 py-6 text-lg text-deep-navy hover:border-gold">
              Watch discourses
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-y border-black/5 bg-white py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-14 text-center md:mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Program catalogue</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Programs communities invite on repeat</h2>
          </AnimatedSection>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {programs.map((program, i) => (
              <AnimatedSection
                key={program.title}
                delay={0.06 * i}
                className="rounded-3xl border border-black/5 bg-cream p-8 shadow-lg transition hover:border-gold/30"
              >
                <h3 className="font-serif text-2xl font-bold">{program.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-deep-navy/70">{program.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/5 bg-cream py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-14 text-center md:mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Gallery</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Discourses &amp; event moments</h2>
            <p className="mx-auto mt-6 max-w-3xl text-deep-navy/70">
              Ram Katha, pravachan, youth sessions, family workshops, and community gatherings.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SeminarGalleryScroll />
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-14 text-center md:mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">FAQ</p>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Frequently Asked Questions</h2>
            <p className="mx-auto mt-6 max-w-3xl text-deep-navy/70">
              Common questions before inviting Vivek Sharma for Ram Katha, pravachan, or community programs.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="mx-auto max-w-4xl">
            <SeminarFaqAccordion />
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-deep-navy py-24 text-cream">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h3 className="font-serif text-4xl font-bold">Invite {siteConfig.name} for your community</h3>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-cream/75">
            Ram Katha, pravachan, spiritual seminars, youth programs, or family workshops—submit your request and our team will respond.
          </p>
          <Button href="/contact#speaking" variant="gold" size="lg" className="mt-10 px-12 py-6 text-lg">
            Request a Program
          </Button>
          <Link href="/testimonials" className="mt-10 block text-sm font-semibold uppercase tracking-widest text-gold hover:underline">
            What people say <ChevronRight className="inline h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
