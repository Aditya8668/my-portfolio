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
    date: "JUNE 2021 — 2025",
    role: "Bachelor of Technology · ENTC",
    organization: "JSPM's Rajarshi Shahu College of Engineering (RSCOE)",
    location: "Tathawade, Pune, Maharashtra · Savitribai Phule Pune University (SPPU)",
    duration: "JUNE 2021 — 2025",
    title: "The foundation years.",
    description:
      "My professional journey started with my engineering education in Electronics and Telecommunication Engineering. During these years, I developed my technical foundation, explored programming, and started building my interest in software development.",
    details: [
      "Bachelor of Technology in Electronics and Telecommunication Engineering.",
      "Built a technical foundation and explored programming.",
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
      "I started my professional journey through a six-month internship in Hinjawadi, Pune. This was an important step in moving from academic learning to practical industry experience. I gained experience working on real-world projects, understanding development workflows, improving technical skills, and learning how professional teams work.",
    details: [
      "Applied development skills to real-world projects.",
      "Learned development workflows and how professional teams work.",
    ],
  },
  {
    id: "full-time",
    year: "2025 — NOW",
    date: "JUN 09, 2025 — PRESENT",
    role: "Full-Time Software Developer",
    organization: "Continued with the same organization after the internship",
    location: "Hinjawadi, Pune, Maharashtra",
    duration: "JUNE 2025 — PRESENT",
    title: "Growing into the role.",
    description:
      "After successfully completing my six-month internship, I continued my journey with the same organization as a full-time professional. This phase represents my transition from an intern to a professional developer, taking on more responsibilities, contributing to projects, and continuously improving my development skills.",
    details: [
      "Transitioned from intern to full-time software developer.",
      "Contributing to projects and taking on more responsibility.",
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
