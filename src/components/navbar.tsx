"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Home,
  User,
  Crown,
  Heart,
  Baby,
  GraduationCap,
  BookOpen,
  Play,
  Info,
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const NAV_LINKS = [
  { name: "होम", path: "/", icon: Home },
  { name: "राम का स्वभाव", path: "/about", icon: User },
  { name: "नेतृत्व", path: "/medium-bus", icon: Crown },
  { name: "जीवन प्रबंधन", path: "/big-bus", icon: Heart },
  { name: "बच्चों के लिए", path: "/mini-bus", icon: Baby },
  { name: "छात्रों के लिए", path: "/tour-packages", icon: GraduationCap },
  { name: "रामायण ज्ञान", path: "/blog", icon: BookOpen },
  { name: "मल्टीमीडिया", path: "/media", icon: Play },
  { name: "हमारे बारे में", path: "/contact", icon: Info },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          isScrolled
            ? "border-b border-gold/20 bg-parchment/95 py-2 shadow-lg shadow-saffron/5 backdrop-blur-md"
            : "border-transparent bg-gradient-to-b from-deep-navy/60 to-transparent py-3",
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="group flex shrink-0 items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-gold/50 transition-all group-hover:ring-saffron">
                <Image
                  src={siteConfig.logoImage}
                  alt={siteConfig.logoAlt}
                  fill
                  className="object-cover object-left-top scale-[2.5] origin-top-left"
                  priority
                />
              </div>
              <div className="hidden flex-col sm:flex">
                <span
                  className={cn(
                    "font-hindi text-lg font-bold leading-tight transition-colors",
                    isScrolled ? "text-deep-navy" : "text-cream",
                  )}
                >
                  {siteConfig.name}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-medium tracking-wide transition-colors",
                    isScrolled ? "text-saffron" : "text-gold-light/90",
                  )}
                >
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-0.5 xl:flex">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.path;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="group relative flex items-center gap-1 px-2 py-2 text-xs font-medium transition-colors lg:px-2.5"
                  >
                    <Icon
                      className={cn(
                        "h-3 w-3 shrink-0 transition-colors",
                        isActive ? "text-saffron" : isScrolled ? "text-saffron/60 group-hover:text-saffron" : "text-gold/70 group-hover:text-gold",
                      )}
                    />
                    <span
                      className={cn(
                        "relative z-10 whitespace-nowrap font-hindi transition-colors duration-200",
                        isActive
                          ? "text-saffron"
                          : isScrolled
                            ? "text-deep-navy/80 group-hover:text-saffron"
                            : "text-cream/90 group-hover:text-gold",
                      )}
                    >
                      {link.name}
                    </span>
                    {isActive ? (
                      <motion.div
                        layoutId="navbar-indicator"
                        className={cn("absolute inset-0 rounded-full", isScrolled ? "bg-saffron/10" : "bg-white/10")}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className={cn(
                  "hidden rounded-full p-2 transition-colors md:flex",
                  isScrolled ? "text-deep-navy/70 hover:text-saffron" : "text-cream/80 hover:text-gold",
                )}
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>
              <Button
                href="/contact"
                variant="gold"
                size="sm"
                className={cn(
                  "hidden font-hindi text-xs sm:inline-flex",
                  !isScrolled && "bg-saffron text-cream shadow-saffron hover:brightness-110",
                )}
              >
                लॉगिन / सदस्यता
              </Button>

              <button
                className={cn("p-2 xl:hidden", isScrolled ? "text-deep-navy" : "text-cream")}
                onClick={() => setIsMobileMenuOpen(true)}
                type="button"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-deep-navy/98 backdrop-blur-xl xl:hidden"
          >
            <div className="flex h-full flex-col p-6">
              <div className="mb-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold">
                    <Image src={siteConfig.logoImage} alt={siteConfig.logoAlt} fill className="object-cover object-left-top scale-[2.5] origin-top-left" />
                  </div>
                  <span className="font-hindi text-xl font-bold text-gold">{siteConfig.name}</span>
                </Link>
                <button
                  type="button"
                  className="rounded-full bg-white/5 p-2 text-cream hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-3 overflow-y-auto">
                {NAV_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={link.path}
                        className={cn(
                          "flex items-center gap-3 font-hindi text-xl",
                          pathname === link.path ? "text-gold" : "text-cream",
                        )}
                      >
                        <Icon className="h-5 w-5 text-saffron" />
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-3">
                <Button href="/contact" variant="gold" className="w-full justify-center font-hindi text-lg">
                  लॉगिन / सदस्यता
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
