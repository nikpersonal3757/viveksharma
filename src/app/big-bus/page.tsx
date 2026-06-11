import { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Users, Heart, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Learning Sessions — Youth, Family & Spiritual Retreats",
  description:
    "Youth inspiration programs, family value workshops, and spiritual retreats—immersive learning with Vivek Sharma through Ramayana teachings.",
  alternates: { canonical: `${siteConfig.url}/big-bus` },
};

const uniquePoints = [
  "Practical interpretation of scriptures",
  "Simple and relatable language",
  "Research-backed references",
  "Real-life examples",
  "Inspirational storytelling",
  "Youth-focused learning",
  "Family-oriented values",
];

const sessions = [
  {
    icon: Users,
    title: "Youth Inspiration Programs",
    description: "Helping young minds build character, confidence, and purpose through the ideals of Shri Ram.",
  },
  {
    icon: Heart,
    title: "Family Value Workshops",
    description: "Strengthening relationships, responsibility, and harmony at home through Ramayana teachings.",
  },
  {
    icon: Mountain,
    title: "Spiritual Retreats",
    description: "Immersive experiences focused on devotion, reflection, and self-transformation away from daily noise.",
  },
];

export default function LearningSessionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.name} — Learning Sessions`,
    url: `${siteConfig.url}/big-bus`,
    provider: { "@type": "Person", name: siteConfig.name },
    areaServed: "IN",
    description:
      "Youth inspiration, family value workshops, and spiritual retreats grounded in Ramayana and Ramcharitmanas teachings.",
  };

  return (
    <main className="min-h-screen bg-deep-navy text-cream selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,154,90,0.25),transparent_45%)]" />
        <div className="container relative mx-auto px-4 md:px-6">
          <AnimatedSection className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Learning sessions</p>
            <h1 className="mt-6 font-serif text-5xl font-bold md:text-6xl">
              Youth, Family &amp; Retreat Experiences
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-cream/75">
              Focused sessions that go beyond large discourses—designed for young minds, families seeking shared values, and
              seekers ready for deeper reflection and transformation.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="mt-12 flex flex-wrap gap-4">
            <Button href="/contact#consulting" variant="gold" size="lg" className="px-10 py-6 text-lg">
              Request a session
            </Button>
            <Button href="/medium-bus" variant="outline" size="lg" className="border-white/25 px-10 py-6 text-lg text-cream hover:bg-white/10 hover:text-gold">
              All discourses
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black/40 py-24">
        <div className="container mx-auto grid gap-14 px-4 md:px-6 lg:grid-cols-3">
          {sessions.map((session, i) => (
            <AnimatedSection key={session.title} delay={0.08 * i} direction="up">
              <session.icon className="mb-6 h-12 w-12 text-gold" />
              <h2 className="font-serif text-2xl font-bold">{session.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/75">{session.description}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="max-w-3xl">
            <Sparkles className="mb-6 h-12 w-12 text-gold" />
            <h2 className="font-serif text-4xl font-bold">What makes these sessions unique</h2>
            <ul className="mt-10 space-y-4">
              {uniquePoints.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-cream/85">
                  <span className="text-gold">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-t border-white/10 bg-cream py-24 text-deep-navy">
        <div className="container mx-auto px-4 text-center md:px-6">
          <h3 className="font-serif text-4xl font-bold">Serve society through learning</h3>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-deep-navy/75">
            Vivek Sharma&apos;s agenda is to serve society with learnings, inspirations, and practical wisdom from Shri Ram—for a stronger character, stronger families, and a stronger nation.
          </p>
          <Button href="/contact#speaking" variant="gold" size="lg" className="mt-10 px-12 py-6 text-lg">
            Invite for a Program
          </Button>
          <Link href="/mini-bus" className="mt-10 block text-sm font-semibold uppercase tracking-widest text-gold hover:underline">
            Explore scriptures &amp; sources →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
