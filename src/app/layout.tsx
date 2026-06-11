import type { Metadata } from "next";
import { Outfit, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { StickyCta } from "@/components/sticky-cta";
import { siteConfig } from "@/lib/site-config";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const notoSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const notoSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-serif",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.nameEn}`,
  },
  description: siteConfig.description,
  keywords: [
    "राम से सीखें",
    "Ram Se Seekhen",
    "श्री राम",
    "रामायण",
    "रामचरितमानस",
    "नेतृत्व",
    "जीवन प्रबंधन",
    "धर्म",
    "मर्यादा पुरुषोत्तम",
  ],
  authors: [{ name: siteConfig.nameEn }],
  creator: siteConfig.nameEn,
  publisher: siteConfig.nameEn,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.nameEn,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/ram-se-seekhen-theme.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/ram-se-seekhen-theme.png"],
    creator: siteConfig.twitterHandle,
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.nameEn,
      alternateName: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: "hi-IN",
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.nameEn,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/ram-se-seekhen-theme.png`,
      sameAs: [
        siteConfig.youtubeChannelUrl,
        siteConfig.facebookUrl,
        siteConfig.instagramUrl,
        siteConfig.telegramUrl,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi-IN" className="scroll-smooth">
      <body className={`${outfit.variable} ${notoSans.variable} ${notoSerif.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }} />
        <Providers>{children}</Providers>
        <StickyCta />
      </body>
    </html>
  );
}
