"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useRef } from "react";
import { studentVideoTestimonials, youtubeThumbnail } from "@/data/student-video-testimonials";

export function StudentVideoTestimonialsScroll() {
  const ref = useRef<HTMLDivElement>(null);

  function scrollBy(delta: number) {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream to-transparent md:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream to-transparent md:w-16" />

      <div className="absolute -top-14 right-0 z-20 hidden gap-2 md:flex">
        <button
          type="button"
          aria-label="Scroll student testimonials left"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(-300)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll student testimonials right"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(300)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {studentVideoTestimonials.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-[240px] shrink-0 snap-center overflow-hidden rounded-2xl border border-black/5 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl sm:min-w-[260px] md:min-w-[280px]"
          >
            <div className="relative aspect-[9/16] w-full bg-deep-navy/10">
              <Image
                src={youtubeThumbnail(item.videoId)}
                alt={`${item.name} — ${item.achievement} — video testimonial`}
                fill
                sizes="(max-width: 640px) 240px, 280px"
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/95 text-deep-navy shadow-xl transition group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </div>
            </div>
            <div className="border-t border-black/5 px-4 py-4">
              <p className="font-serif text-lg font-bold leading-snug text-deep-navy group-hover:text-gold">{item.name}</p>
              <p className="mt-2 text-xs font-bold uppercase leading-relaxed tracking-wide text-gold">{item.achievement}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
