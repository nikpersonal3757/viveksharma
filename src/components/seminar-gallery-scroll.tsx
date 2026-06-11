"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { seminarSlides } from "@/data/seminar-slides";

export function SeminarGalleryScroll() {
  const ref = useRef<HTMLDivElement>(null);

  function scrollBy(delta: number) {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent md:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent md:w-16" />

      <div className="absolute -top-14 right-0 z-20 hidden gap-2 md:flex">
        <button
          type="button"
          aria-label="Scroll seminar gallery left"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(-420)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll seminar gallery right"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(420)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {seminarSlides.map((slide) => (
          <figure
            key={slide.id}
            className="min-w-[88vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-black/5 bg-white shadow-lg sm:min-w-[480px] md:min-w-[620px] lg:min-w-[720px]"
          >
            <div className="relative aspect-[16/10] w-full bg-white">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 88vw, 720px"
                className="object-contain"
              />
            </div>
            <figcaption className="border-t border-black/5 px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">{slide.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
