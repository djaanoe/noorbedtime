import { Metadata } from "next";

import { getAllStories } from "@/lib/stories";
import { getPickerStories } from "@/lib/home";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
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
  return (
    <>
      <Navbar />
      <LibraryClient stories={stories} pickerStories={getPickerStories()} />
      <Footer />
    </>
  );
}
