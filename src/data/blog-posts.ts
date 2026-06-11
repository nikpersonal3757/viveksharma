import { siteConfig } from "@/lib/site-config";

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  keywords: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ramayana-lessons-for-modern-life",
    title: "Ramayana Lessons for Modern Life: Why Shri Ram Still Guides Us",
    description:
      "Ramayana is not merely history—it is a guidebook for ethical leadership, family harmony, and spiritual awakening in today's world.",
    category: "Ramayana wisdom",
    date: "June 2026",
    keywords: ["Ramayana modern life", "Shri Ram teachings", "dharma today", "Vivek Sharma"],
    sections: [
      {
        paragraphs: [
          "The life of Maryada Purushottam Shri Ram offers timeless answers to questions we still face: how to lead with integrity, how to honour family, how to choose dharma when the path is difficult, and how to serve society without losing inner peace.",
          "Through Ramcharitmanas, Valmiki Ramayana, and Adhyatma Ramayana, we see that every character and every trial carries a lesson—not for another age, but for this moment in our homes, workplaces, and communities.",
        ],
      },
      {
        heading: "From scripture to daily practice",
        paragraphs: [
          "Practical interpretation means asking: What would Ram's patience teach me in conflict? What would Sita's strength teach me in adversity? What would Bharat's renunciation teach me about duty versus desire?",
          "When discourses connect these questions to real life, Ramayana stops feeling distant and becomes a living compass—for youth building character, parents strengthening values, and leaders making ethical decisions.",
        ],
      },
    ],
  },
  {
    slug: "leadership-lessons-from-shri-ram",
    title: "Leadership Lessons from Shri Ram: Maryada, Duty, and Compassion",
    description:
      "Explore how Shri Ram's example shapes ethical leadership, decision-making, and responsibility for professionals and institutions.",
    category: "Leadership & dharma",
    date: "May 2026",
    keywords: ["leadership Ramayana", "Shri Ram leadership", "ethical leadership India"],
    sections: [
      {
        paragraphs: [
          "True leadership in the Ramayana is never about dominance—it is about responsibility. Shri Ram accepts exile without bitterness, honours his father's word, and places the welfare of people above personal comfort.",
          "For professionals and organizations, these ideals translate into transparency, accountability, and compassion under pressure—the marks of leadership that endures.",
        ],
      },
      {
        heading: "Dharma in difficult decisions",
        paragraphs: [
          "Every leader faces moments when the easy path conflicts with the right path. Ram's life shows that dharma is not abstract philosophy; it is the disciplined choice to act with truth even when the cost is high.",
          "Sessions on Leadership Through Ramayana help teams discuss these principles in relatable language—grounded in scripture, applied to modern institutions.",
        ],
      },
    ],
  },
  {
    slug: "family-values-from-ramayana",
    title: "Family Values from Ramayana: Relationships, Responsibility, and Harmony",
    description:
      "How teachings from Shri Ram's life help families strengthen bonds, understand roles, and live with shared purpose.",
    category: "Family values",
    date: "April 2026",
    keywords: ["family values Ramayana", "parenting dharma", "family harmony"],
    sections: [
      {
        paragraphs: [
          "The Ramayana is ultimately a story of relationships—parent and child, husband and wife, brother and brother, ruler and subject. Each bond illustrates responsibility, sacrifice, forgiveness, and love in action.",
          "Family value workshops draw on these narratives to help households discuss respect, communication, and shared ideals without preachy abstraction.",
        ],
      },
      {
        heading: "A guide for every generation",
        paragraphs: [
          "Grandparents, parents, and children can sit in the same discourse and each take home a lesson suited to their stage of life. That intergenerational reach is one reason Ram Katha and pravachan remain vital for communities across India.",
        ],
      },
    ],
  },
  {
    slug: "youth-character-building-through-ram",
    title: "Youth Character Building Through Shri Ram: Purpose, Discipline, and Confidence",
    description:
      "Helping young minds build character, confidence, and purpose through engaging, relevant teachings from Ramayana.",
    category: "Youth inspiration",
    date: "March 2026",
    keywords: ["youth Ramayana", "character building youth", "spiritual inspiration teens"],
    sections: [
      {
        paragraphs: [
          "Today's youth face distraction, comparison, and uncertainty about purpose. The Ramayana speaks directly to these challenges through ideals of discipline, courage, humility, and service exemplified by Shri Ram, Lakshman, Hanuman, and Bharat.",
          "Youth programs led by " + siteConfig.name + " use simple language, real-life examples, and inspirational storytelling so sessions feel engaging—not dated sermons disconnected from student life.",
        ],
      },
      {
        heading: "Building inner strength",
        paragraphs: [
          "Character is built in small daily choices: keeping one's word, respecting elders, standing up for truth, and serving others. When youth see these ideals lived out in Ram's journey, they gain a model stronger than fleeting social media trends.",
        ],
      },
    ],
  },
];

export function getBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
