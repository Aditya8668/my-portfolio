import type { Metadata } from "next";
import "./globals.css";
import "./experience.css";

import "./studio.css";

export const metadata: Metadata = {
  title: "Aditya Sonvane | Full Stack Developer",
  description:
    "Aditya Sonvane is a full stack developer building thoughtful web products with PHP, Laravel, React, Next.js, and Node.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
