export type SeminarFaqItem = {
  id: string;
  question: string;
  paragraphs?: string[];
  listIntro?: string;
  listItems?: string[];
  listOutro?: string;
};

export const seminarFaqs: SeminarFaqItem[] = [
  {
    id: "about",
    question: "What are these discourses about?",
    paragraphs: [
      "These sessions explore the life, values, and teachings of Shri Ram through Ramayana, Ramcharitmanas, and related scriptures—with practical lessons for character, family, dharma, leadership, and spiritual growth.",
    ],
  },
  {
    id: "format",
    question: "Are these only religious sermons?",
    paragraphs: [
      "No. While rooted in devotion and scripture, the discourses focus on practical interpretation—simple language, real-life examples, and lessons youth, families, and professionals can apply in daily life.",
    ],
  },
  {
    id: "audience",
    question: "Who are these programs designed for?",
    listIntro: "Ideal for:",
    listItems: [
      "Individuals seeking inspiration and spiritual growth",
      "Families strengthening values and relationships",
      "Youth building character and purpose",
      "Professionals and institutions exploring ethical leadership",
      "Communities, temples, and cultural organizations",
      "Schools and educational institutions (values-based sessions)",
    ],
  },
  {
    id: "programs",
    question: "What types of programs are available?",
    listIntro: "Vivek Sharma regularly conducts:",
    listItems: [
      "Ram Katha — deep exploration of Shri Ram's life and teachings",
      "Ramcharitmanas Pravachan — verse-by-verse with practical lessons",
      "Leadership Through Ramayana — for professionals and organizations",
      "Youth Inspiration Programs",
      "Family Value Workshops",
      "Spiritual Retreats — immersive devotion and reflection",
    ],
  },
  {
    id: "invite",
    question: "How do I invite Vivek Sharma for a program?",
    paragraphs: [
      "Submit your details on the Contact page or use the Invite Program option in the navigation. Include your city, organization, expected audience, and preferred program type. Our team will connect regarding scheduling and arrangements.",
    ],
  },
  {
    id: "language",
    question: "In which languages are sessions conducted?",
    paragraphs: [
      "Sessions are conducted primarily in Hindi with clarity accessible to diverse audiences. English explanations can be incorporated for institutional or professional programs upon request.",
    ],
  },
];
