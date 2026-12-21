export type StoryMilestone = {
  id: string;
  year: string;
  date: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  title: string;
  description: string;
  details: string[];
};

export const storyMilestones: StoryMilestone[] = [
  {
    id: "college",
    year: "2021 – 2025",
    date: "JUNE 2021 — JUNE 2025",
    role: "Bachelor of Technology · ENTC",
    organization: "JSPM's Rajarshi Shahu College of Engineering (RSCOE)",
    location: "Tathawade, Pune, Maharashtra · Savitribai Phule Pune University (SPPU)",
    duration: "JUNE 2021 — JUNE 2025",
    title: "The foundation years.",
    description:
      "Four years of Electronics and Telecommunication Engineering: where it all started, with code in the classroom and design on the side. I graduated in June 2025, with internship experience and real projects already underway.",
    details: [
      "Completed a Bachelor of Technology in Electronics and Telecommunication Engineering (ENTC).",
      "Built a foundation in engineering while exploring programming and software development.",
    ],
  },
  {
    id: "internship",
    year: "2024 — 2025",
    date: "DEC 09, 2024 — JUN 09, 2025",
    role: "Software Development Intern",
    organization: "Six month internship",
    location: "Hinjawadi, Pune, Maharashtra",
    duration: "6 MONTHS",
    title: "Learning in a real team.",
    description:
      "During my six-month software development internship in Hinjawadi, Pune, I moved from academic learning into practical product work. I contributed to development tasks, worked with a professional team, and learned how software moves from requirements through implementation and review.",
    details: [
      "Contributed to real-world software development tasks and project work.",
      "Built familiarity with team workflows, code reviews, and iterative delivery.",
      "Strengthened my backend and application development skills through hands-on work.",
    ],
  },
  {
    id: "full-time",
    year: "2025",
    date: "JUNE 2025 — DECEMBER 2025",
    role: "Software Developer · Full-Time",
    organization: "Continued with the same organization after the internship",
    location: "Hinjawadi, Pune, Maharashtra",
    duration: "JUNE — DECEMBER 2025",
    title: "Stepping into full-time work.",
    description:
      "After completing my internship, I continued with the same organization as a full-time software developer. I took on greater ownership of backend applications and CRM development, contributing to product features and working closely with the team through implementation and delivery.",
    details: [
      "Developed backend application features and supported ongoing product improvements.",
      "Built and improved CRM tools for business workflows and information management.",
      "Worked with the team to plan, implement, and deliver development tasks.",
    ],
  },
  {
    id: "full-stack-2026",
    year: "2026 — NOW",
    date: "JANUARY 2026 — PRESENT",
    role: "Full Stack Developer",
    organization: "Continuing full-time with the same organization",
    location: "Hinjawadi, Pune, Maharashtra",
    duration: "JANUARY 2026 — PRESENT",
    title: "Building across the stack.",
    description:
      "In 2026, I continue full-time as a Full Stack Developer, contributing across the frontend and backend of web applications. I build and maintain product features, connect interfaces to backend services, develop CRM workflows, and coordinate with the team to move work from requirements to release.",
    details: [
      "Develop frontend and backend features for web applications.",
      "Build and maintain APIs and CRM workflows that support day-to-day product use.",
      "Coordinate with the team on requirements, implementation, and feature delivery.",
      "Improve existing applications through maintenance, debugging, and iterative updates.",
    ],
  },
];

export const storyIntroduction = {
  label: "MY STORY",
  title: "Every journey has a story.",
  subtitle: "From engineering student to software developer.",
  description:
    "A journey of learning, building, experimenting and growing through real-world experiences.",
  location: "Pune, Maharashtra, India",
};
