export type StudentVideoTestimonial = {
  id: string;
  name: string;
  achievement: string;
  href: string;
  videoId: string;
};

export const studentVideoTestimonials: StudentVideoTestimonial[] = [
  {
    id: "vash-virani",
    name: "Vash Virani",
    achievement: "M.P. State Topper — IIT JEE Advanced 2021",
    href: "https://youtube.com/shorts/lqEMzDRekX0",
    videoId: "lqEMzDRekX0",
  },
  {
    id: "pilla-venkata",
    name: "Pilla Venkata",
    achievement: "M.P. State Topper — JEE Main 2021",
    href: "https://youtube.com/shorts/3j9t_IPAIo0",
    videoId: "3j9t_IPAIo0",
  },
  {
    id: "keshav-garg",
    name: "Keshav Garg",
    achievement: "City Topper — IIT JEE Advanced 2024",
    href: "https://youtube.com/shorts/LgMCcknxop0",
    videoId: "LgMCcknxop0",
  },
  {
    id: "soham-sahasrabuddhe",
    name: "Soham Sahasrabuddhe",
    achievement: "City Topper — IIT JEE Advanced 2023",
    href: "https://youtube.com/shorts/LPP6sHNHf4s",
    videoId: "LPP6sHNHf4s",
  },
  {
    id: "ojas-varshney",
    name: "Ojas Varshney",
    achievement: "City Topper — JEE Main 2023",
    href: "https://youtube.com/shorts/TJ4Muk8Y7dY",
    videoId: "TJ4Muk8Y7dY",
  },
];

export function youtubeThumbnail(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}
