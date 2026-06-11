import { Metadata } from "next";
import Link from "next/link";
import { Mic2, Newspaper, Video } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { StructuredData } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Media & Recorded Discourses",
  description:
    "Video discourses, Ram Katha sessions, spiritual talks, interviews, special lectures, and event highlights by Vivek Sharma.",
  alternates: { canonical: `${siteConfig.url}/media` },
};

const mediaTypes = [
  "Video Discourses",
  "Ram Katha Sessions",
  "Spiritual Talks",
  "Interviews",
  "Special Lectures",
  "Event Highlights",
];

export default function MediaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} — Media & discourses`,
    url: `${siteConfig.url}/media`,
    description:
      "Collection of video discourses, Ram Katha sessions, spiritual talks, interviews, and event highlights.",
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="relative overflow-hidden bg-deep-navy pb-24 pt-40 text-cream">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,122,51,0.25),transparent_55%)]" />
        <div className="container relative mx-auto px-4 md:px-6">
          <AnimatedSection className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Media</p>
            <h1 className="mt-6 font-serif text-5xl font-bold md:text-6xl">Media &amp; Recorded Discourses</h1>
            <p className="mt-8 text-xl text-cream/75">
              Explore a collection of teachings on Shri Ram—learn and revisit the wisdom of Ramayana and Ramcharitmanas anytime.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="mt-12 flex flex-wrap gap-4">
            <Button href={siteConfig.youtubeChannelUrl} target="_blank" variant="gold" size="lg" className="px-10 py-6">
              Watch on YouTube
            </Button>
            <Button href="/contact#speaking" variant="outline" size="lg" className="border-white/25 px-10 py-6 text-cream hover:bg-white/10 hover:text-gold">
              Invite for live program
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-24 md:px-6">
        <AnimatedSection className="mb-16">
          <div className="flex items-center gap-4">
            <Video className="h-10 w-10 text-gold" />
            <h2 className="font-serif text-3xl font-bold">Explore the collection</h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mediaTypes.map((type) => (
              <li
                key={type}
                className="rounded-2xl border border-black/5 bg-white px-6 py-5 font-medium text-deep-navy/85 shadow-sm"
              >
                {type}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-lg text-deep-navy/75">
            Learn and revisit the teachings of Shri Ram anytime—new recordings and event highlights are added as programs continue across communities.
          </p>
        </AnimatedSection>

        <div className="grid gap-12 lg:grid-cols-2">
          <AnimatedSection direction="left">
            <div className="flex items-center gap-4">
              <Mic2 className="h-10 w-10 text-gold" />
              <h2 className="font-serif text-3xl font-bold">Discourse gallery</h2>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[1, 2, 3, 4].map((tile) => (
                <div key={tile} className="aspect-video rounded-[2rem] bg-gradient-to-br from-white via-cream to-deep-navy/40 shadow-xl">
                  <div className="flex h-full flex-col justify-between p-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-deep-navy/45">Highlight {tile}</span>
                    <p className="text-sm text-deep-navy/65">Ram Katha · pravachan · community events</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="flex items-center gap-4">
              <Newspaper className="h-10 w-10 text-gold" />
              <h2 className="font-serif text-3xl font-bold">Talks &amp; interviews</h2>
            </div>
            <p className="mt-6 text-lg text-deep-navy/75">
              Spiritual talks, interviews, and special lectures sharing insights from Ramayana, Manas, and sant literature for modern life.
            </p>
            <div className="mt-10 aspect-video w-full rounded-[2rem] bg-deep-navy">
              <div className="flex h-full flex-col items-center justify-center gap-4 text-cream">
                <p className="text-sm uppercase tracking-[0.35em] text-gold">YouTube playlist</p>
                <Link href={siteConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer" className="text-lg underline hover:text-gold">
                  Open channel
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.12} className="mt-24 rounded-[2rem] border border-black/5 bg-white p-12 shadow-xl text-center">
          <h3 className="font-serif text-3xl font-bold">Request media or invite for live discourse</h3>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-deep-navy/75">
            For press, recordings, or to host Vivek Sharma at your venue—reach out via email or the program request form.
          </p>
          <Button href={`mailto:${siteConfig.email}?subject=Media%20inquiry`} variant="gold" size="lg" className="mt-10 px-10 py-6">
            Contact media desk
          </Button>
        </AnimatedSection>
      </section>

      <Footer />
    </main>
  );
}
