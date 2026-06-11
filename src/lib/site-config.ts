/** Client handover: update domain, contacts, and socials in one place. */
export const siteConfig = {
  name: "राम से सीखें",
  nameEn: "Ram Se Seekhen",
  title: "राम से सीखें | नेतृत्व, चरित्र और जीवन प्रबंधन",
  tagline: "नेतृत्व, चरित्र और जीवन प्रबंधन",
  roleLine: "नेतृत्व, चरित्र और जीवन प्रबंधन",
  heroDescription:
    "श्री राम केवल एक देवता नहीं, बल्कि जीवन जीने की कला हैं। उनके आदर्शों से सीखें — धर्म, कर्तव्य, सेवा और मर्यादा।",
  heroQuote: "राम केवल इतिहास नहीं, जीवन जीने की कला हैं।",
  footerQuote: "राम का मार्ग ही जीवन का सार है।",
  jaiShreeRam: "जय श्री राम",
  description:
    "श्री राम के जीवन और शिक्षाओं से नेतृत्व, चरित्र निर्माण और जीवन प्रबंधन सीखें — रामायण, रामचरितमानस और पवित्र ग्रंथों के माध्यम से।",
  logoImage: "/images/ram-se-seekhen-theme.png",
  logoAlt: "राम से सीखें — श्री राम के जीवन से सीख",
  heroRamImage: "/images/ram-se-seekhen-theme.png",
  heroRamAlt: "श्री राम — मर्यादा पुरुषोत्तम",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.viveksharma.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "connect@viveksharma.com",
  phoneDisplay: "+91 73891 08467",
  phoneE164: "+917389108467",
  whatsappE164: "917389108467",
  whatsappMessage:
    "नमस्ते, मैं राम से सीखें प्लेटफ़ॉर्म से जुड़ना चाहता/चाहती हूँ। कृपया मार्गदर्शन करें।",
  bookUrl: "/media",
  bookAboutVideoUrl: "/media",
  bookCoverImage: "/images/study-without-stress-cover.png",
  bookCoverAlt: "पवित्र ग्रंथ — रामचरितमानस और रामायण",
  bookPromoImage: "/images/study-without-stress-promo.png",
  bookPromoAlt: "श्री राम और रामायण पर प्रवचन",
  portraitImage: "/images/iit-educator.png",
  portraitAlt: "विवेक शर्मा — श्री राम की शिक्षाओं के व्याख्याता",
  youtubeChannelUrl: "https://www.youtube.com",
  facebookUrl: "https://www.facebook.com",
  instagramUrl: "https://www.instagram.com",
  telegramUrl: "https://t.me",
  linkedinUrl: "https://www.linkedin.com",
  twitterUrl: "https://twitter.com",
  twitterHandle: "@RamSeSeekhen",
  locale: "hi_IN",
} as const;

export function waLink(text?: string) {
  const msg = encodeURIComponent(text ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappE164}?text=${msg}`;
}
