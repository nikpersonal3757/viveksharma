import { Clock, Users, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AnimatedSection } from "./animated-section";

interface SpeakingTopicCardProps {
  title: string;
  duration: string;
  audience: string;
  description: string;
  category: string;
  delay?: number;
}

export function SpeakingTopicCard({
  title,
  duration,
  audience,
  description,
  category,
  delay = 0,
}: SpeakingTopicCardProps) {
  return (
    <AnimatedSection
      delay={delay}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-deep-navy transition-all duration-500 hover:-translate-y-2 hover:border-gold/30 hover:shadow-[0_20px_40px_-15px_rgba(255,122,51,0.25)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-gold/30 via-deep-navy to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,154,90,0.35),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/40 to-black/20" />
        <div className="absolute left-4 top-4 z-10">
          <Badge variant="secondary" className="bg-saffron/90 text-deep-navy shadow-lg backdrop-blur-md">
            {category}
          </Badge>
        </div>
      </div>
      <div className="relative z-10 -mt-8 flex flex-1 flex-col justify-between bg-gradient-to-b from-transparent to-deep-navy px-6 pb-8 pt-2 md:px-8">
        <div>
          <div className="mb-4 flex flex-wrap gap-4 text-xs font-semibold tracking-wide text-cream/90">
            <div className="flex items-center gap-1.5 rounded-full border border-white/5 bg-white/10 px-3 py-1.5 backdrop-blur-md">
              <Clock className="h-3.5 w-3.5 text-gold" /> {duration}
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-white/5 bg-white/10 px-3 py-1.5 backdrop-blur-md">
              <Users className="h-3.5 w-3.5 text-gold" /> {audience}
            </div>
          </div>
          <h3 className="mb-4 font-serif text-2xl font-bold text-cream transition-colors group-hover:text-gold">{title}</h3>
          <p className="mb-8 line-clamp-3 text-sm leading-relaxed text-cream/70">{description}</p>
        </div>
        <Button href="/contact#speaking" variant="gold" className="w-full justify-between text-sm">
          Request this topic <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </AnimatedSection>
  );
}

/** @deprecated Use SpeakingTopicCard */
export const TourCard = SpeakingTopicCard;
