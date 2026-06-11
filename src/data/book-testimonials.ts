import { siteConfig } from "@/lib/site-config";

export type BookTestimonial = {
  id: string;
  image: string;
  alt: string;
  href: string;
  label: string;
};

export const bookTestimonials: BookTestimonial[] = [
  {
    id: "t1",
    image: "/images/testimonials/t1.png",
    alt: "Amazon Hot New Releases — Study Without Stress ranked #1 in Stress Management eBooks",
    href: siteConfig.bookUrl,
    label: "Amazon Hot New Release",
  },
  {
    id: "t2",
    image: "/images/testimonials/t2.png",
    alt: "Amazon Bestsellers — Study Without Stress ranked #2 in Memory Improvement eBooks",
    href: siteConfig.bookUrl,
    label: "Amazon Bestseller",
  },
  {
    id: "t3",
    image: "/images/testimonials/t3.png",
    alt: "Amazon customer review — I love to study without stress, by Dinesh Kumar Gupta",
    href: siteConfig.bookUrl,
    label: "Amazon Reader Review",
  },
  {
    id: "t4",
    image: "/images/testimonials/t4.png",
    alt: "Deified Publications book review — Study Without Stress focuses on the student behind the marks",
    href: "https://deifiedpublications.com/study-without-stress-review-a-book-students-needed/",
    label: "Deified Publications",
  },
  {
    id: "t5",
    image: "/images/testimonials/t5.png",
    alt: "Medium book review — I Thought Students Needed More Discipline, by Varun Singh",
    href: "https://medium.com/@saaheb/i-thought-students-needed-more-discipline-this-book-changed-my-mind-d138e77002a5",
    label: "Medium Review",
  },
  {
    id: "t6",
    image: "/images/testimonials/t6.png",
    alt: "Goodreads review spotlight — Study Without Stress, by Bhanu Srivastav",
    href: "https://www.goodreads.com/review/show/8613968930",
    label: "Goodreads Review",
  },
];
