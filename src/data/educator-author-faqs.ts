export type EducatorAuthorFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const educatorAuthorFaqs: EducatorAuthorFaqItem[] = [
  {
    id: "time-invest",
    question: "How much time do I need to invest?",
    answer:
      "You'll spend just a few hours upfront outlining your ideas. We handle the rest—writing framework, editing, and design.",
  },
  {
    id: "not-writer",
    question: "I'm not a professional writer. Will this still work?",
    answer:
      "Absolutely. Our expert coaches guide you through each step and polish your draft to publish-ready quality.",
  },
  {
    id: "strategy-call",
    question: "What happens in the free strategy call?",
    answer:
      "We'll review your current content, define your book's unique angle, and build a customized lead-gen roadmap.",
  },
  {
    id: "high-ticket-leads",
    question: "How soon can I expect high-ticket leads?",
    answer:
      "Many clients see inquiries within 4–6 weeks post-publishing when they follow our launch strategy.",
  },
  {
    id: "not-enough-material",
    question: "What if I don't have enough material for a full book?",
    answer:
      "We help you expand your knowledge into a cohesive structure, filling gaps with targeted exercises and case studies.",
  },
];
