import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type BookCoverArtProps = {
  className?: string;
  priority?: boolean;
  /** When true, image fills the parent (parent must be `relative` and sized). */
  fill?: boolean;
};

export function BookCoverArt({ className, priority, fill }: BookCoverArtProps) {
  if (fill) {
    return (
      <Image
        src={siteConfig.bookCoverImage}
        alt={siteConfig.bookCoverAlt}
        fill
        sizes="(max-width: 768px) 100vw, min(420px, 40vw)"
        className={cn("object-cover", className)}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={siteConfig.bookCoverImage}
      alt={siteConfig.bookCoverAlt}
      width={640}
      height={960}
      sizes="(max-width: 768px) 100vw, 320px"
      className={cn("h-auto w-full object-cover", className)}
      priority={priority}
    />
  );
}
