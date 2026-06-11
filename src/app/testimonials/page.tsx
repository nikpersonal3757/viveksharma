import { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Testimonials — What People Say",
  description:
    "Testimonials from participants in Vivek Sharma's Ramayana discourses—families, youth, and communities inspired by Shri Ram's teachings.",
  alternates: { canonical: `${siteConfig.url}/testimonials` },
};

const testimonials = [
  {
    title: "Inspiring and Transformative",
    quote:
      "Vivek Sharma Ji explains Ramayana in a way that connects directly with modern life. Every session leaves us with practical lessons.",
    attribution: "Community participant",
  },
  {
    title: "A Guide for Families",
    quote:
      "His teachings have helped our family better understand values, relationships, and responsibility.",
    attribution: "Family attendee",
  },
  {
    title: "Meaningful for Youth",
    quote:
      "The sessions are engaging, inspiring, and highly relevant for today's generation.",
    attribution: "Youth program participant",
  },
];

export default function TestimonialsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Testimonials — Vivek Sharma",
    url: `${siteConfig.url}/testimonials`,
    description: "What people say about Vivek Sharma's Ramayana and Ramcharitmanas discourses.",
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="bg-deep-navy pb-24 pt-40 text-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection direction="left">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-2 ring-white/10">
                <Image
                  src={siteConfig.portraitImage}
                  alt={siteConfig.portraitAlt}
                  width={800}
                  height={1000}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <p className="text-sm font-bold uppercase tracking-widest text-gold">Testimonials</p>
              <h1 className="mt-6 font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                What People Say
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-cream/85 md:text-xl">
                Hear from families, youth, and communities whose lives have been touched by discourses on Shri Ram—practical,
                inspiring, and rooted in timeless scripture.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="border-t border-black/5 bg-white py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-1">
            {testimonials.map((item, i) => (
              <AnimatedSection
                key={item.title}
                delay={0.08 * i}
                className="rounded-[2rem] border border-black/5 bg-cream p-10 shadow-xl"
              >
                <div className="mb-4 flex gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <h2 className="font-serif text-2xl font-bold text-deep-navy">{item.title}</h2>
                <p className="mt-6 text-xl leading-relaxed text-deep-navy/80">&quot;{item.quote}&quot;</p>
                <p className="mt-6 text-sm font-bold uppercase tracking-widest text-gold">— {item.attribution}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
