export type EducatorAuthorPlan = {
  id: string;
  label: string;
  title: string;
  tagline: string;
  image: string;
  href: string;
};

export const educatorAuthorPlans: EducatorAuthorPlan[] = [
  {
    id: "plan-1",
    label: "Plan 1",
    title: "Author Ignition Program",
    tagline: "Write your book. Share your wisdom. Create impact.",
    image: "/images/educator-author/plan-1.png",
    href: "https://drive.google.com/file/d/1sNTehWlk6fibAT0GeJLWhXRUv9AdJUma/view?usp=drive_link",
  },
  {
    id: "plan-2",
    label: "Plan 2",
    title: "Educator To Author Signature Program",
    tagline: "Turn your knowledge into a book. Build your authority. Leave a legacy.",
    image: "/images/educator-author/plan-2.png",
    href: "https://drive.google.com/file/d/1-pyvah1qJeSsZD5uBo4t7v6ao7hz1cSm/view?usp=drive_link",
  },
  {
    id: "plan-3",
    label: "Plan 3",
    title: "Authority Icon Program",
    tagline: "Turn your expertise into influence. Build your legacy.",
    image: "/images/educator-author/plan-3.png",
    href: "https://drive.google.com/file/d/16qcTwJyS03bCZfJqBsh5C0FU9ecMFHgU/view?usp=drive_link",
  },
];

export type EducatorAuthorDownload = {
  id: string;
  label: string;
  href: string;
};

export const educatorAuthorDownloads: EducatorAuthorDownload[] = [
  {
    id: "top-100-titles",
    label: "Top 100 Book Titles",
    href: "https://docs.google.com/document/d/1py_CPo6g1gmLJ7YFwaII2KRA4Y5ERGoz/edit?usp=sharing&ouid=101663259860224684439&rtpof=true&sd=true",
  },
  {
    id: "book-discovery-worksheet",
    label: "Book Discovery Worksheet",
    href: "https://docs.google.com/document/d/150tUzTmRsFSQZviIVu7fbTkeZa9yWLhK/edit?usp=drive_link&ouid=101663259860224684439&rtpof=true&sd=true",
  },
  {
    id: "educator-author-roadmap",
    label: "Educator To Author Roadmap",
    href: "https://docs.google.com/document/d/1i_Z6v3tryBCKJ9uXUwx9rSpLqDz_RFFj/edit?usp=drive_link&ouid=101663259860224684439&rtpof=true&sd=true",
  },
];
