"use client";

import Link from "next/link";
import { Facebook, Youtube, Instagram, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function BowArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 60" fill="none" aria-hidden>
      <path
        d="M10 30 C10 10, 50 5, 70 30 C50 55, 10 50, 10 30Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <line x1="70" y1="30" x2="110" y2="30" stroke="currentColor" strokeWidth="2" />
      <polygon points="110,30 100,25 100,35" fill="currentColor" />
      <line x1="70" y1="15" x2="70" y2="45" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t-2 border-gold/40 bg-parchment bg-parchment py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-3">
          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-hindi text-lg font-bold text-deep-navy">दैनिक विचार सदस्यता</h4>
            <p className="text-sm text-deep-navy/70">प्रतिदिन श्री राम का संदेश अपने ईमेल पर पाएं</p>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="email"
                placeholder="आपका ईमेल"
                className="flex-1 rounded-full border border-gold/30 bg-cream px-4 py-2.5 text-sm text-deep-navy placeholder:text-deep-navy/40 focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/20"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-cream shadow-saffron transition-all hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span className="font-hindi">सदस्यता</span>
              </button>
            </form>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center gap-4 text-center">
            <h4 className="font-hindi text-lg font-bold text-deep-navy">हमसे जुड़ें</h4>
            <div className="flex gap-3">
              {[
                { href: siteConfig.facebookUrl, icon: Facebook, label: "Facebook" },
                { href: siteConfig.youtubeChannelUrl, icon: Youtube, label: "YouTube" },
                { href: siteConfig.instagramUrl, icon: Instagram, label: "Instagram" },
                { href: siteConfig.telegramUrl, icon: TelegramIcon, label: "Telegram" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-cream text-saffron shadow-sm transition-all hover:border-saffron hover:bg-saffron hover:text-cream hover:shadow-saffron"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Jai Shree Ram */}
          <div className="flex flex-col items-center gap-2 md:items-end">
            <BowArrow className="h-12 w-24 text-saffron" />
            <p className="font-hindi text-3xl font-bold gold-gradient-text">{siteConfig.jaiShreeRam}</p>
            <p className="text-sm text-deep-navy/50">{siteConfig.nameEn}</p>
          </div>
        </div>

        <div className="om-divider mt-10 text-gold/60">
          <span className="text-lg">ॐ</span>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-sm text-deep-navy/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. सर्वाधिकार सुरक्षित।
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/about" className="font-hindi hover:text-saffron">
              हमारे बारे में
            </Link>
            <Link href="/blog" className="font-hindi hover:text-saffron">
              लेख
            </Link>
            <Link href="/contact" className="font-hindi hover:text-saffron">
              संपर्क
            </Link>
            <Link href="/media" className="font-hindi hover:text-saffron">
              मल्टीमीडिया
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
