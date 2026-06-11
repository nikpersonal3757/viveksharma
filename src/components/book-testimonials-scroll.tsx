"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useRef } from "react";
import { bookTestimonials } from "@/data/book-testimonials";

export function BookTestimonialsScroll() {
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
          aria-label="Scroll testimonials left"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(-360)}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll testimonials right"
          className="rounded-full border border-black/10 bg-white p-3 shadow-lg transition hover:border-gold"
          onClick={() => scrollBy(360)}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {bookTestimonials.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-w-[85vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-black/5 bg-cream shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl sm:min-w-[320px] md:min-w-[380px]"
          >
            <div className="relative h-[400px] w-full bg-white sm:h-[440px] md:h-[480px]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 85vw, 380px"
                className="object-contain p-2 transition duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-black/5 px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">{item.label}</span>
              <ExternalLink className="h-4 w-4 shrink-0 text-deep-navy/40 transition group-hover:text-gold" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
