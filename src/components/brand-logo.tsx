import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: 48,
  md: 56,
  lg: 64,
} as const;

type BrandLogoProps = {
  size?: keyof typeof SIZES;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ size = "sm", className, priority }: BrandLogoProps) {
  const px = SIZES[size];
  return (
    <Image
      src={siteConfig.logoImage}
      alt={siteConfig.logoAlt}
      width={px}
      height={px}
      className={cn("shrink-0 rounded-full object-cover shadow-lg ring-2 ring-gold/40", className)}
      priority={priority}
    />
  );
}
