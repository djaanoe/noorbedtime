import { notFound } from "next/navigation";
import { getAllStories, getStoryBySlug } from "@/lib/stories";
import { getGuide } from "@/lib/parent-guide";
import { getStoryAudio } from "@/lib/story-audio";
import ReadClient from "./ReadClient";

export function generateStaticParams() {
  return getAllStories().map((s) => ({ slug: s.slug }));
}

export default async function ReadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) notFound();
  return <ReadClient story={story} guide={getGuide(slug)} audio={getStoryAudio(story)} />;
}
