"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronRight, X } from "lucide-react";

export function StickyCta() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!isDismissed) setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    const isMobile = window.innerWidth < 768;
    if (isMobile) setIsVisible(true);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] md:bottom-6 md:left-auto md:right-6 md:w-auto">
      <div className="flex items-center justify-between bg-saffron px-4 py-3 text-cream shadow-2xl shadow-saffron/30 md:hidden">
        <div className="flex flex-col">
          <span className="font-hindi text-xs font-bold uppercase tracking-wider opacity-90">श्री राम का ज्ञान</span>
          <span className="font-hindi text-sm font-bold">आज ही सीखना शुरू करें</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/blog"
            className="flex items-center gap-1 rounded-full bg-deep-navy px-4 py-2 font-hindi text-sm font-bold text-gold shadow-lg transition-colors hover:bg-deep-navy/90"
            aria-label="आज ही सीखें"
          >
            सीखें <ChevronRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setIsDismissed(true);
              setIsVisible(false);
            }}
            className="rounded-full bg-deep-navy/20 p-1 transition-colors hover:bg-deep-navy/40"
            aria-label="Dismiss banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="hidden items-center gap-3 rounded-2xl border-2 border-gold/50 bg-saffron px-5 py-3 text-cream shadow-2xl shadow-saffron/30 md:flex">
        <div className="flex flex-col">
          <span className="font-hindi text-xs font-bold uppercase tracking-wider opacity-90">राम से सीखें</span>
          <span className="font-hindi text-sm font-bold leading-tight">नेतृत्व, चरित्र और जीवन प्रबंधन</span>
        </div>
        <Link
          href="/blog"
          className="flex items-center gap-1 rounded-xl bg-deep-navy px-4 py-2 font-hindi text-sm font-bold text-gold shadow-lg transition-colors hover:bg-deep-navy/90 whitespace-nowrap"
          aria-label="आज ही सीखें"
        >
          आज ही सीखें <ChevronRight className="h-4 w-4" />
        </Link>
        <button
          type="button"
          onClick={() => {
            setIsDismissed(true);
            setIsVisible(false);
          }}
          className="rounded-full p-1 transition-colors hover:bg-deep-navy/10"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4 opacity-70" />
        </button>
      </div>
    </div>
  );
}
