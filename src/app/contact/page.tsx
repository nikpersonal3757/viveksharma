import { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { ContactForm } from "@/components/contact-form";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Invite Vivek Sharma — Contact & Program Request",
  description:
    "Invite Vivek Sharma for Ram Katha, pravachan, spiritual seminars, youth programs, or community events. Phone, email, and program request form.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      email: siteConfig.email,
      telephone: siteConfig.phoneE164,
      url: siteConfig.url,
    },
  };

  return (
    <main className="min-h-screen bg-cream text-deep-navy selection:bg-gold selection:text-deep-navy">
      <StructuredData data={jsonLd} />
      <Navbar />

      <section className="relative bg-deep-navy pb-20 pt-36 text-cream">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold/15 via-deep-navy to-deep-navy" />
        <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
          <AnimatedSection direction="down" className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-gold backdrop-blur-md shadow-lg">
            Invite &amp; contact
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="mx-auto max-w-4xl">
            <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Invite Vivek Sharma
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-lg font-light text-cream/80 md:text-2xl">
              For Ram Katha, pravachan, spiritual seminars, youth programs, educational sessions, or community events—submit your details and our team will connect with you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative z-20 -mt-10 py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-16 grid max-w-6xl gap-8 lg:grid-cols-3">
            <section id="session" className="scroll-mt-28 rounded-[2rem] border border-black/5 bg-white p-10 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">01 · Ram Katha</p>
              <h2 className="mt-4 font-serif text-2xl font-bold">Discourses &amp; pravachan</h2>
              <p className="mt-4 text-deep-navy/70">
                Multi-day Ram Katha, Ramcharitmanas pravachan, or single-session spiritual talks for your community or temple.
              </p>
              <Link href={`mailto:${siteConfig.email}?subject=Ram%20Katha%20inquiry`} className="mt-6 inline-flex text-sm font-semibold text-gold hover:underline">
                Email for Ram Katha →
              </Link>
            </section>
            <section id="speaking" className="scroll-mt-28 rounded-[2rem] border border-black/5 bg-white p-10 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">02 · Programs</p>
              <h2 className="mt-4 font-serif text-2xl font-bold">Seminars &amp; events</h2>
              <p className="mt-4 text-deep-navy/70">
                Youth inspiration, family workshops, leadership sessions, and community spiritual seminars.
              </p>
              <p className="mt-6 text-sm text-deep-navy/55">
                Prefer the quick form? Use Invite Program in the navigation anytime.
              </p>
            </section>
            <section id="consulting" className="scroll-mt-28 rounded-[2rem] border border-black/5 bg-white p-10 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">03 · Community</p>
              <h2 className="mt-4 font-serif text-2xl font-bold">Retreats &amp; institutions</h2>
              <p className="mt-4 text-deep-navy/70">
                Spiritual retreats, educational institutions, and organizations seeking values-based programs on Shri Ram.
              </p>
              <Link href={siteConfig.youtubeChannelUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex text-sm font-semibold text-gold hover:underline">
                Watch recorded discourses →
              </Link>
            </section>
          </div>

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-5">
            <AnimatedSection direction="up" className="flex h-full flex-col justify-between rounded-[2rem] border border-black/5 bg-white p-10 shadow-2xl lg:col-span-2">
              <div>
                <h3 className="font-serif text-3xl font-bold text-deep-navy">Contact details</h3>
                <ul className="mt-10 space-y-8">
                  <li className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Phone</p>
                      <a href={`tel:${siteConfig.phoneE164}`} className="mt-2 block font-semibold hover:text-gold">
                        {siteConfig.phoneDisplay}
                      </a>
                      <a
                        href={`https://wa.me/${siteConfig.whatsappE164}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex text-sm font-semibold text-[#25D366] hover:underline"
                      >
                        WhatsApp →
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Email</p>
                      <a href={`mailto:${siteConfig.email}`} className="mt-2 block hover:text-gold">
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="mt-12 rounded-2xl border border-black/5 bg-cream p-6 text-sm font-medium text-deep-navy/75">
                Include your city and organization when you write—our team responds regarding scheduling and arrangements.
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.15} className="relative overflow-hidden rounded-[2rem] bg-deep-navy p-10 text-cream shadow-2xl lg:col-span-3">
              <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
              <h3 className="font-serif text-3xl font-bold text-gold">Request a Program</h3>
              <p className="mt-4 text-cream/70">
                Submit your details—phone, email, city, organization, and program type—and we will connect with you shortly.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
