"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { BookCoverArt } from "@/components/book-cover-art";
import { siteConfig } from "@/lib/site-config";

const slides = [
  {
    title: "Study Without Stress",
    subtitle: "Paperback · Kindle · India & global readers",
    copy: "A warm, rigorous companion for learners who want calm focus—not hype.",
    href: "/mini-bus",
    showCover: true,
  },
  {
    title: "Institutional keynotes",
    subtitle: "Exam stress · wellness · motivation · digital distraction",
    copy: "Designed for auditoriums yet intimate enough for parent evenings.",
    href: "/tour-packages",
  },
  {
    title: "Educator → author lane",
    subtitle: "Books · speeches · curriculum storytelling",
    copy: "Turn classroom wisdom into manuscripts audiences trust.",
    href: "/big-bus",
  },
];

export function BookShowcaseCarousel() {
  const ref = useRef<HTMLDivElement>(null);

  function scrollBy(delta: number) {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent md:w-24" />

      <div className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 md:block">
        <button
          type="button"
          aria-label="Previous"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg hover:border-gold"
          onClick={() => scrollBy(-340)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
      <div className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 md:block">
        <button
          type="button"
          aria-label="Next"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg hover:border-gold"
          onClick={() => scrollBy(340)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s) => (
          <article
            key={s.title}
            className="min-w-[85vw] snap-center rounded-[2rem] border border-black/5 bg-white p-10 shadow-xl md:min-w-[420px]"
          >
            <div
              className={`relative mb-6 w-full overflow-hidden rounded-2xl shadow-inner ${"showCover" in s && s.showCover ? "aspect-[2/3] max-h-[320px]" : "aspect-[16/10] bg-gradient-to-br from-gold/40 via-deep-navy to-deep-navy"}`}
            >
              {"showCover" in s && s.showCover ? (
                <BookCoverArt fill className="rounded-2xl" priority />
              ) : null}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold">{s.subtitle}</p>
            <h3 className="mt-2 font-serif text-3xl font-bold text-deep-navy">{s.title}</h3>
            <p className="mt-4 text-deep-navy/70">{s.copy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={s.href} variant="gold" size="lg" className="px-8 py-6">
                View details
              </Button>
              <Button href={siteConfig.bookUrl} target="_blank" variant="outline" size="lg" className="border-deep-navy/20 px-8 py-6 text-deep-navy">
                Amazon storefront
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
