import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Quote,
  BookOpen,
  Crown,
  Heart,
  Baby,
  GraduationCap,
  Library,
  Play,
  Users,
  FileText,
  Video,
  ScrollText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animated-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: {
    images: [
      {
        url: "/images/ram-se-seekhen-theme.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — श्री राम के जीवन से सीख`,
      },
    ],
  },
};

const categories = [
  { name: "नेतृत्व", desc: "राम के नेतृत्व सिद्धांत", color: "bg-saffron", icon: Crown, href: "/medium-bus" },
  { name: "जीवन प्रबंधन", desc: "दैनिक जीवन में धर्म", color: "bg-blue-600", icon: Heart, href: "/big-bus" },
  { name: "बच्चों के लिए", desc: "बाल मन को राम से जोड़ें", color: "bg-emerald-600", icon: Baby, href: "/mini-bus" },
  { name: "छात्रों के लिए", desc: "युवाओं के लिए प्रेरणा", color: "bg-pink-500", icon: GraduationCap, href: "/tour-packages" },
  { name: "रामायण ज्ञान", desc: "ग्रंथों का भंडार", color: "bg-purple-600", icon: Library, href: "/blog" },
  { name: "मल्टीमीडिया", desc: "वीडियो और ऑडियो", color: "bg-amber-700", icon: Play, href: "/media" },
  { name: "समुदाय", desc: "10,000+ सदस्य", color: "bg-teal-600", icon: Users, href: "/contact" },
];

const latestArticles = [
  {
    title: "राम का नेतृत्व मॉडल",
    date: "१५ मई २०२६",
    excerpt: "मर्यादा, कर्तव्य और सेवा — आधुनिक नेताओं के लिए श्री राम के सिद्धांत।",
    image: "/images/mantralayam.jpg",
  },
  {
    title: "भावनात्मक संतुलन",
    date: "१० मई २०२६",
    excerpt: "कठिन परिस्थितियों में भी धैर्य — राम के जीवन से सीख।",
    image: "/images/shirdi.jpg",
  },
  {
    title: "परिवार में मूल्य",
    date: "५ मई २०२६",
    excerpt: "पिता, पुत्र, पति और भाई — राम के संबंधों से प्रेरणा।",
    image: "/images/tirupati.jpg",
  },
];

const stats = [
  { value: "500+", label: "लेख", icon: FileText },
  { value: "100+", label: "वीडियो प्रवचन", icon: Video },
  { value: "50+", label: "रामायण प्रसंग", icon: ScrollText },
  { value: "10,000+", label: "सदस्य", icon: Users },
];

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "राम से सीखें क्या है?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "राम से सीखें एक शैक्षिक और भक्तिमय मंच है जो श्री राम के जीवन और शिक्षाओं के माध्यम से नेतृत्व, चरित्र निर्माण और जीवन प्रबंधन सिखाता है।",
        },
      },
      {
        "@type": "Question",
        name: "कौन इस प्लेटफ़ॉर्म से लाभ उठा सकता है?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "व्यक्ति, परिवार, युवा, छात्र, पेशेवर और समुदाय — सभी के लिए रामायण और रामचरितमानस से प्रेरणा और व्यावहारिक ज्ञान उपलब्ध है।",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-cream selection:bg-saffron selection:text-cream">
      <StructuredData data={faqJsonLd} />
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative min-h-[100svh] overflow-hidden">
        {/* Temple atmosphere background */}
        <div className="absolute inset-0 bg-deep-navy">
          <Image
            src={siteConfig.heroRamImage}
            alt=""
            fill
            className="object-cover object-[center_20%] opacity-40"
            priority
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-deep-navy/70 to-deep-navy/40" />
          <div className="absolute inset-0 bg-hero-glow" />
          <div className="god-rays absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-transparent to-deep-navy/30" />
        </div>

        <div className="relative z-10 container mx-auto flex min-h-[100svh] items-center px-4 pb-16 pt-24 md:px-6 md:pt-28">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Shri Ram — left */}
            <AnimatedSection playOnLoad direction="left" delay={0.1} className="relative lg:col-span-5">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-md lg:mx-0 lg:max-w-none">
                <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-saffron/20 via-gold/10 to-transparent blur-2xl" />
                <div className="absolute -bottom-2 -right-2 h-full w-full rounded-[2rem] border border-gold/20" />
                <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] shadow-2xl shadow-saffron/20 ring-1 ring-gold/30 sm:min-h-[500px] lg:min-h-[580px]">
                  <Image
                    src={siteConfig.heroRamImage}
                    alt={siteConfig.heroRamAlt}
                    fill
                    className="object-cover object-[8%_18%] scale-[1.8]"
                    priority
                    sizes="(max-width: 1024px) 90vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-deep-navy/60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/50 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-deep-navy/80 px-6 py-2 backdrop-blur-sm">
                  <span className="font-hindi text-sm font-semibold text-gold">मर्यादा पुरुषोत्तम श्री राम</span>
                </div>
              </div>
            </AnimatedSection>

            {/* Hero text — right */}
            <AnimatedSection playOnLoad delay={0.25} className="text-center lg:col-span-7 lg:text-left">
              <p className="mb-3 font-hindi text-sm font-medium tracking-[0.3em] text-gold/90 md:text-base">
                ॐ श्री रामाय नमः
              </p>
              <h1 className="font-hindi text-5xl font-bold leading-[1.1] text-cream hero-text-shadow sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                <span className="gold-gradient-text">{siteConfig.name}</span>
              </h1>
              <p className="mt-4 font-hindi text-xl font-semibold text-gold-light md:text-2xl">{siteConfig.tagline}</p>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg lg:mx-0">
                {siteConfig.heroDescription}
              </p>
              <blockquote className="mx-auto mt-6 max-w-lg border-l-2 border-saffron pl-4 font-hindi text-lg italic text-gold/90 lg:mx-0">
                &ldquo;{siteConfig.heroQuote}&rdquo;
              </blockquote>

              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button
                  href="/blog"
                  size="lg"
                  className="h-auto bg-saffron px-10 py-5 font-hindi text-lg text-cream shadow-saffron hover:brightness-110"
                >
                  आज ही सीखें
                  <ChevronRight className="ml-1 h-5 w-5" />
                </Button>
                <Button
                  href="/media"
                  size="lg"
                  variant="outline"
                  className="h-auto border-gold/50 bg-transparent px-8 py-5 font-hindi text-lg text-cream hover:border-gold hover:bg-gold/10 hover:text-gold"
                >
                  प्रवचन देखें
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Bottom wave into cream section */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
            <path d="M0 60V30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z" fill="#FDF5E6" />
          </svg>
        </div>
      </section>

      {/* ─── THREE CONTENT CARDS ─── */}
      <section className="relative bg-cream bg-parchment py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-12 text-center">
            <p className="font-hindi text-sm font-semibold uppercase tracking-widest text-saffron">आज का संदेश</p>
            <h2 className="mt-2 font-hindi text-3xl font-bold text-deep-navy md:text-4xl">प्रेरणा और ज्ञान</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Thought of the day */}
            <AnimatedSection delay={0.05} direction="up">
              <div className="devotional-border flex h-full flex-col rounded-2xl bg-parchment p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-gold">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron/10">
                    <Quote className="h-5 w-5 text-saffron" />
                  </div>
                  <h3 className="font-hindi text-xl font-bold text-deep-navy">आज का विचार</h3>
                </div>
                <blockquote className="flex-1 font-hindi text-lg leading-relaxed text-deep-navy/80">
                  &ldquo;धर्म वह मार्ग है जो हमें सत्य की ओर ले जाता है। श्री राम ने हर क्षण धर्म का पालन किया — यही
                  उनकी महानता है।&rdquo;
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-saffron">— श्री राम</p>
                <div className="mt-6 flex justify-center opacity-30">
                  <svg viewBox="0 0 80 40" className="h-10 w-20 text-saffron" fill="none" aria-hidden>
                    <path d="M5 20 C5 5, 35 2, 45 20 C35 38, 5 35, 5 20Z" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="45" y1="20" x2="75" y2="20" stroke="currentColor" strokeWidth="1.5" />
                    <polygon points="75,20 68,16 68,24" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </AnimatedSection>

            {/* Inspiring story */}
            <AnimatedSection delay={0.1} direction="up">
              <div className="devotional-border flex h-full flex-col overflow-hidden rounded-2xl bg-parchment transition-all duration-500 hover:-translate-y-1 hover:shadow-gold">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/varanasi.jpg"
                    alt="राम, सीता और लक्ष्मण वनवास में"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full bg-saffron/90 px-3 py-1 font-hindi text-xs font-semibold text-cream">
                    प्रेरक प्रसंग
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-hindi text-xl font-bold text-deep-navy">राम का वचन पालन</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-deep-navy/75">
                    जब राम को वनवास का आदेश मिला, उन्होंने बिना किसी शिकायत के अपने वचन को पाला। यह घटना हमें सिखाती
                    है कि कठिन परिस्थितियों में भी धर्म का मार्ग न छोड़ें।
                  </p>
                  <Link
                    href="/blog"
                    className="mt-4 inline-flex items-center gap-1 font-hindi text-sm font-semibold text-saffron transition-colors hover:text-saffron-deep"
                  >
                    और पढ़ें <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            {/* Latest articles */}
            <AnimatedSection delay={0.15} direction="up">
              <div className="devotional-border flex h-full flex-col rounded-2xl bg-parchment p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-gold">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">
                    <BookOpen className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-hindi text-xl font-bold text-deep-navy">नवीनतम लेख</h3>
                </div>
                <ul className="flex-1 space-y-4">
                  {latestArticles.map((article) => (
                    <li key={article.title}>
                      <Link href="/blog" className="group flex gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-gold/20">
                          <Image src={article.image} alt="" fill className="object-cover" sizes="56px" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-hindi text-sm font-semibold text-deep-navy group-hover:text-saffron">
                            {article.title}
                          </p>
                          <p className="text-xs text-deep-navy/50">{article.date}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/blog"
                  className="mt-4 inline-flex items-center justify-center gap-1 rounded-full border border-saffron/30 py-2.5 font-hindi text-sm font-semibold text-saffron transition-all hover:bg-saffron hover:text-cream"
                >
                  सभी लेख देखें <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── CATEGORY GRID ─── */}
      <section className="border-y border-gold/15 bg-cream py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="mb-12 text-center">
            <h2 className="font-hindi text-2xl font-bold text-deep-navy md:text-3xl">अन्वेषण करें</h2>
            <p className="mt-2 text-deep-navy/60">श्री राम के ज्ञान के विभिन्न मार्ग</p>
          </AnimatedSection>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-7">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <AnimatedSection key={cat.name} delay={0.05 * i} direction="up">
                  <Link href={cat.href} className="group flex flex-col items-center text-center">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full ${cat.color} text-cream shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-3 font-hindi text-sm font-bold text-deep-navy group-hover:text-saffron">{cat.name}</h3>
                    <p className="mt-1 text-[11px] leading-snug text-deep-navy/55">{cat.desc}</p>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="relative overflow-hidden bg-deep-navy py-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_70%)]" />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
            <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4 lg:w-auto lg:gap-10">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                    <Icon className="mb-2 h-6 w-6 text-gold" />
                    <span className="font-hindi text-2xl font-bold text-gold md:text-3xl">{stat.value}</span>
                    <span className="font-hindi text-sm text-cream/70">{stat.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="hidden overflow-hidden lg:block lg:max-w-xs xl:max-w-md">
              <div className="flex animate-marquee whitespace-nowrap">
                {[0, 1].map((n) => (
                  <span key={n} className="mx-8 font-hindi text-lg italic text-gold/80">
                    &ldquo;{siteConfig.footerQuote}&rdquo; &nbsp;•&nbsp;
                  </span>
                ))}
              </div>
            </div>
            <p className="font-hindi text-center text-lg italic text-gold/80 lg:hidden">
              &ldquo;{siteConfig.footerQuote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ─── CALL TO DEVOTION ─── */}
      <section className="relative overflow-hidden bg-parchment bg-parchment py-20 md:py-28">
        <div className="absolute inset-0 bg-hero-glow opacity-50" />
        <div className="container relative mx-auto px-4 text-center md:px-6">
          <AnimatedSection>
            <p className="font-hindi text-sm font-semibold uppercase tracking-[0.25em] text-saffron">भक्ति और ज्ञान</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-hindi text-3xl font-bold leading-tight text-deep-navy md:text-5xl">
              श्री राम के चरणों में झुकें,
              <br />
              <span className="gold-gradient-text">जीवन को धर्म से सजाएं</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-deep-navy/70">
              रामायण, रामचरितमानस और पवित्र ग्रंथों के माध्यम से — नेतृत्व, चरित्र और जीवन प्रबंधन की शिक्षा पाएं।
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg" className="h-auto bg-saffron px-10 py-5 font-hindi text-lg text-cream shadow-saffron">
                सदस्यता लें
              </Button>
              <Button
                href="/about"
                size="lg"
                variant="outline"
                className="h-auto border-deep-navy/20 px-10 py-5 font-hindi text-lg text-deep-navy hover:border-saffron hover:text-saffron"
              >
                और जानें
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
