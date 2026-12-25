import { Metadata } from "next";

import { getAllStories } from "@/lib/stories";
import { getCoverThumb } from "@/lib/home";
import { readAloudMinutes } from "@/lib/reading-time";
import LibraryClient from "./LibraryClient";
import { STORY_COUNT } from "@/lib/story-count";

export const metadata: Metadata = {
  title: "Islamic Bedtime Stories for Kids — Free Story Library",
  description:
    `Browse ${STORY_COUNT} Islamic bedtime stories for Muslim children aged 3-12. Filter by age group: Little Stars (3-5), Rising Moons (6-8), Young Explorers (9-12).`,
  alternates: { canonical: "https://noorbedtime.com/library" },
};

export default function LibraryPage() {
  const stories = getAllStories();
  const pickerStories = stories.map((s) => ({
    slug: s.slug,
    title: s.title,
    tier: s.age_tier,
    minutes: readAloudMinutes(s.pages.map((p) => p.text)),
    cover: getCoverThumb(s.slug),
  }));
  return <LibraryClient stories={stories} pickerStories={pickerStories} />;
}
