"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { mediaShowcaseSlides } from "@/data/media-showcase-slides";

export function MediaShowcaseScroll() {
  const ref = useRef<HTMLDivElement>(null);

  function scrollBy(delta: number) {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-deep-navy to-transparent md:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-deep-navy to-transparent md:w-16" />

      <div className="absolute -top-14 right-0 z-20 hidden gap-2 md:flex">
        <button
          type="button"
          aria-label="Scroll photos left"
          className="rounded-full border border-white/15 bg-white/10 p-3 text-cream shadow-lg backdrop-blur-sm transition hover:border-gold hover:bg-white/15"
          onClick={() => scrollBy(-320)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll photos right"
          className="rounded-full border border-white/15 bg-white/10 p-3 text-cream shadow-lg backdrop-blur-sm transition hover:border-gold hover:bg-white/15"
          onClick={() => scrollBy(320)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
      >
        {mediaShowcaseSlides.map((slide) => (
          <figure
            key={slide.id}
            className="min-w-[72vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl sm:min-w-[280px] md:min-w-[300px]"
          >
            <div className="relative aspect-[9/16] w-full bg-deep-navy/50">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 72vw, 300px"
                className="object-contain"
              />
            </div>
            <figcaption className="border-t border-white/10 px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">{slide.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
