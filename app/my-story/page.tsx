import type { Metadata } from "next";
import StoryTimeline from "./story-timeline";

export const metadata: Metadata = {
  title: "My Story | Aditya Sonvane",
  description: "Follow Aditya Sonvane's journey from engineering student to full-time software developer in Pune.",
};

export default function MyStoryPage() {
  return <StoryTimeline />;
}
