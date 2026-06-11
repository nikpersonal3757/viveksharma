import Image from "next/image";
import { Download, ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { educatorAuthorDownloads, educatorAuthorPlans } from "@/data/educator-author-plans";

export function EducatorAuthorPlansSection() {
  return (
    <section className="border-y border-white/10 bg-black/40 py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="mb-14 text-center md:mb-16">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Programs</p>
          <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">Educator To Author Plans</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-cream/70">
            Choose the publishing pathway that matches your stage—from first-time author to authority icon. Click a plan
            to view the full program brochure.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {educatorAuthorPlans.map((plan, index) => (
            <AnimatedSection key={plan.id} delay={index * 0.08}>
              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_40px_rgba(255,122,51,0.15)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-deep-navy">
                  <Image
                    src={plan.image}
                    alt={`${plan.label}: ${plan.title}`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-transparent to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/40 bg-deep-navy/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold backdrop-blur-sm">
                    {plan.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-serif text-2xl font-bold leading-snug text-cream transition-colors group-hover:text-gold">
                    {plan.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/70">{plan.tagline}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold">
                    View program details
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} className="mt-20 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Free Downloads</p>
          <h3 className="mt-4 font-serif text-3xl font-bold md:text-4xl">Start with these free resources</h3>
          <p className="mx-auto mt-4 max-w-2xl text-cream/70">
            Practical worksheets and title inspiration to shape your book before you choose a plan.
          </p>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
            {educatorAuthorDownloads.map((item) => (
              <Button
                key={item.id}
                href={item.href}
                target="_blank"
                variant="outline"
                size="lg"
                className="w-full border-gold/50 px-8 py-6 text-cream hover:border-gold hover:bg-gold hover:text-deep-navy sm:w-auto"
              >
                <Download className="h-5 w-5" />
                {item.label}
              </Button>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
