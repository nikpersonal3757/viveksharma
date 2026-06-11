import { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { SpeakingTopicCard } from "@/components/tour-card";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Invite for a Program — Ram Katha & Spiritual Events",
  description:
    "Invite Vivek Sharma for Ram Katha, Ramcharitmanas pravachan, youth programs, family workshops, spiritual seminars, and community events.",
  alternates: { canonical: `${siteConfig.url}/tour-packages` },
};

export default function InviteProgramPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What programs can I invite Vivek Sharma for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ram Katha, Ramcharitmanas pravachan, spiritual seminars, youth programs, educational sessions, family value workshops, leadership sessions, and community events.",
        },
      },
      {
        "@type": "Question",
        name: "How do I request scheduling?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Submit your details on the Contact page with phone, email, city, and organization. Our team will connect regarding scheduling and arrangements.",
        },
      },
      {
        "@type": "Question",
        name: "Are programs suitable for mixed audiences?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes—programs can be tailored for families, youth cohorts, professionals, or full community gatherings with language and depth adjusted to the audience.",
        },
      },
    ],
  };

  const topics = [
    {
      title: "Ram Katha",
      duration: "Multi-day / single day",
      audience: "Communities & temples",
      description: "Deep narrative exploration of Shri Ram's life, values, and divine teachings.",
      category: "Ram Katha",
    },
    {
      title: "Ramcharitmanas Pravachan",
      duration: "Session series",
      audience: "Devotees & learners",
      description: "Verse-by-verse explanation with practical lessons for daily living.",
      category: "Pravachan",
    },
    {
      title: "Leadership Through Ramayana",
      duration: "Half-day / full day",
      audience: "Professionals & institutions",
      description: "Ethical leadership, dharma, and decision-making drawn from Shri Ram's example.",
      category: "Leadership",
    },
    {
      title: "Youth Inspiration",
      duration: "90 mins – half day",
      audience: "Students & youth groups",
      description: "Character, confidence, and purpose for today's generation through Ramayana ideals.",
      category: "Youth",
    },
    {
      title: "Family Value Workshop",
      duration: "2–3 hours",
      audience: "Families & parent groups",
      description: "Relationships, responsibility, and values strengthened through shared learning.",
      category: "Family",
    },
    {
      title: "Spiritual Retreat",
      duration: "1–3 days",
      audience: "Seekers & communities",
      description: "Immersive devotion, reflection, and self-transformation in a retreat setting.",
      category: "Retreat",
    },
  ];

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={faqJsonLd} />
      <Navbar />

      <section className="relative flex min-h-[65svh] items-center justify-center overflow-hidden pt-28">
        <div className="absolute inset-0 bg-deep-navy">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,122,51,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-deep-navy/25 to-deep-navy/95" />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center md:px-6">
          <AnimatedSection playOnLoad className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md">
            <Compass className="h-4 w-4" /> Invite for a program
          </AnimatedSection>
          <AnimatedSection playOnLoad delay={0.15}>
            <h1 className="mt-8 font-serif text-5xl font-bold leading-tight text-cream md:text-7xl">
              Invite Vivek Sharma
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-xl text-cream/85">
              For Ram Katha, pravachan, spiritual seminars, youth programs, educational sessions, or community events—share your
              city and organization and our team will connect with you.
            </p>
          </AnimatedSection>
          <AnimatedSection playOnLoad delay={0.3} className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href="/contact#speaking" variant="gold" size="lg" className="px-10 py-6 text-lg">
              Request a Program
            </Button>
            <Button href="/media" variant="outline" size="lg" className="border-white/25 px-10 py-6 text-lg text-cream hover:bg-white/10 hover:text-gold">
              Watch discourses
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 md:px-6">
        <AnimatedSection className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Program formats</p>
          <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Choose the experience for your audience</h2>
        </AnimatedSection>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, i) => (
            <SpeakingTopicCard key={topic.title} {...topic} delay={0.06 * i} />
          ))}
        </div>
      </section>

      <section className="border-y border-black/5 bg-white py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-12 max-w-3xl text-center mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Contact details</p>
            <h3 className="mt-4 font-serif text-4xl font-bold">Phone · email · city · organization</h3>
            <p className="mt-6 text-lg text-deep-navy/75">
              Submit your details and our team will connect with you regarding scheduling and arrangements.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href={`tel:${siteConfig.phoneE164}`} variant="outline" size="lg" className="border-deep-navy/15 text-deep-navy hover:border-gold">
                {siteConfig.phoneDisplay}
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="gold" size="lg">
                {siteConfig.email}
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-deep-navy py-24 text-center text-cream">
        <div className="container mx-auto px-4 md:px-6">
          <h3 className="font-serif text-4xl font-bold">Ready to host a program?</h3>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-cream/75">
            Serve your community with the timeless wisdom of Shri Ram—through discourses that inspire, guide, and transform.
          </p>
          <Button href="/contact#speaking" variant="gold" size="lg" className="mt-10 px-12 py-6 text-lg">
            Submit program request
          </Button>
          <Link href="/" className="mt-10 block text-sm font-semibold uppercase tracking-widest text-gold hover:underline">
            ← Back home
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
