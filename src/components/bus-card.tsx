import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AnimatedSection } from "./animated-section";
import { siteConfig } from "@/lib/site-config";

interface OfferingCardProps {
  name: string;
  badge: string;
  description: string;
  href: string;
  delay?: number;
  highlights?: { icon: LucideIcon; label: string }[];
  coverImage?: string;
  coverAlt?: string;
}

export function OfferingCard({
  name,
  badge,
  description,
  href,
  delay = 0,
  highlights = [],
  coverImage,
  coverAlt,
}: OfferingCardProps) {
  return (
    <AnimatedSection
      delay={delay}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-500 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(255,122,51,0.12)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-gold/25 via-deep-navy to-deep-navy">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={coverAlt ?? siteConfig.bookCoverAlt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 360px"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_20%,rgba(255,154,90,0.5),transparent_55%)]" />
          </>
        )}
        <div className="absolute top-4 right-4 z-10">
          <Badge variant="gold" className="shadow-lg">
            {badge}
          </Badge>
        </div>
      </div>
      <div className="relative z-10 -mt-6 flex flex-1 flex-col justify-between bg-gradient-to-b from-transparent to-deep-navy px-6 pb-8 pt-2 md:px-8">
        <div>
          <h3 className="mb-3 font-serif text-2xl font-bold text-cream transition-colors group-hover:text-gold">{name}</h3>
          <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-cream/70">{description}</p>
          {highlights.length > 0 ? (
            <div className="mb-8 grid grid-cols-3 gap-2 border-y border-white/10 py-5 text-xs font-medium tracking-wide text-cream/80">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center justify-center gap-2 text-center ${i === 1 ? "border-x border-white/10 px-1" : ""}`}
                >
                  <h.icon className="h-5 w-5 text-saffron" />
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <Link href={href} className="mt-auto block w-full">
          <Button
            variant="outline"
            className="w-full justify-between transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-deep-navy"
          >
            Explore <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </AnimatedSection>
  );
}

/** @deprecated Use OfferingCard — alias kept so imports stay minimal during migration */
export const BusCard = OfferingCard;
